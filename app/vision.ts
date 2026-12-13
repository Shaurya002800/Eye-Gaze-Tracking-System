import {FaceLandmarker, FilesetResolver, type NormalizedLandmark} from "@mediapipe/tasks-vision";
import {fit} from "./calibration.mjs";

const train = [[.5,.5],[.14,.16],[.86,.84],[.5,.16],[.14,.84],[.86,.5],[.14,.5],[.5,.84],[.86,.16]];
const validate = [[.27,.29],[.72,.68],[.70,.31],[.30,.69]];
type Visit = {features:number[],target:number[]};
function eyeFeatures(p:NormalizedLandmark[],iris:number,a:number,b:number,u:number,l:number) {
  const width = Math.hypot(p[b].x-p[a].x,p[b].y-p[a].y);
  if(width < .008 || Math.abs(p[u].y-p[l].y)/width < .08) return null;
  return [(p[iris].x-(p[a].x+p[b].x)/2)/width,(p[iris].y-(p[a].y+p[b].y)/2)/width];
}

export class Vision {
  private model?:FaceLandmarker;
  private stream?:MediaStream;
  private request=0;
  private frame=0;
  private lastVideo=-1;
  private lastFresh=0;
  private samples:{time:number, x:number[]}[]=[];
  private visits:Visit[]=[];
  private errors:number[]=[];
  private map?: (features:number[])=>number[];
  private step=-1;
  get calibrating(){return this.step>=0;}
  constructor(private video:HTMLVideoElement,private dot:HTMLElement,private notify:(s:string)=>void,
    private point:(x:number,y:number)=>void, private lost:()=>void) {}
  async start() {
    this.stop();
    const epoch=this.request;
    try {
      const stream=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480},audio:false});
      if(epoch!==this.request){stream.getTracks().forEach(t=>t.stop());return;}
      this.stream=stream;this.video.srcObject=stream;await this.video.play();
      const files=await FilesetResolver.forVisionTasks("/vendor/mediapipe");
      if(epoch!==this.request)return;
      const model=await FaceLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:"/models/face_landmarker.task"},runningMode:"VIDEO",numFaces:1});
      if(epoch!==this.request){model.close();return;}
      this.model=model;this.step=0;this.showTarget();this.tick();
    } catch(e){if(epoch===this.request){this.stop();throw e;}}
  }
  stop(){
    this.request++;cancelAnimationFrame(this.frame);this.model?.close();this.model=undefined;
    this.stream?.getTracks().forEach(t=>t.stop());this.stream=undefined;this.video.srcObject=null;
    this.step=-1;this.dot.hidden=true;this.visits=[];this.errors=[];this.samples=[];this.map=undefined;
    this.lastVideo=-1;this.lastFresh=0;this.lost();
  }
  private showTarget(){
    const target=[...train,...validate][this.step];this.dot.hidden=false;
    this.dot.style.left=target[0]*100+"vw";this.dot.style.top=target[1]*100+"vh";
    this.samples=[];
    this.notify((this.step<train.length?"Calibration":"Independent check")+" "+(this.step+1)+"/13 — look at the dot, hold still, then press Space.");
  }
  capture(){
    if(!this.calibrating)return;
    const now=performance.now();
    const xs=this.samples.filter(v=>now-v.time<650);
    if(xs.length<5 || now-this.lastFresh>180){this.notify("Hold a steady gaze on the dot until your eyes are visible, then press Space.");return;}
    const features=xs[0].x.map((_,j)=>xs.reduce((sum,v)=>sum+v.x[j],0)/xs.length);
    if(this.step<train.length) {
      this.visits.push({features,target:train[this.step]});
      if(this.visits.length===train.length)this.map=fit(this.visits);
    } else {
      const [x,y]=this.map!(features),[a,b]=validate[this.step-train.length];
      this.errors.push(Math.hypot((x-a)*innerWidth,(y-b)*innerHeight));
    }
    this.step++;
    if(this.step<train.length+validate.length){this.showTarget();return;}
    this.step=-1;this.dot.hidden=true;
    this.notify("Independent check: mean error "+Math.round(this.errors.reduce((a,b)=>a+b,0)/this.errors.length)+" viewport pixels across four dots. Look at a document button to highlight it; confirm with Space.");
  }
  private tick=()=>{
    if(!this.model)return;
    const now=performance.now();
    if(this.video.readyState>=2 && this.video.currentTime!==this.lastVideo){
      this.lastVideo=this.video.currentTime;
      const p=this.model.detectForVideo(this.video,now).faceLandmarks[0];
      const left=p && eyeFeatures(p,468,33,133,159,145),right=p && eyeFeatures(p,473,362,263,386,374);
      if(left && right){
        this.lastFresh=now;const x=[...left,...right,p[1].x,p[1].y];
        if(this.calibrating){this.samples.push({time:now,x});this.samples=this.samples.filter(v=>now-v.time<650);}
        else if(this.map){const [gx,gy]=this.map(x);this.point(gx,gy);}
      }else{this.samples=[];this.lost();}
    }
    if(this.lastFresh && now-this.lastFresh>350){this.lastFresh=0;this.samples=[];this.lost();}
    this.frame=requestAnimationFrame(this.tick);
  }
}
