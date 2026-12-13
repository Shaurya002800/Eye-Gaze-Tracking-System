import {getDocument, GlobalWorkerOptions, type PDFDocumentProxy} from "pdfjs-dist";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import {Reader} from "./controller.mjs";
import {Vision} from "./vision";
GlobalWorkerOptions.workerSrc=worker;
const el=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T;
const reader=new Reader();
type Book={title:string,pages?:string[],pdf?:PDFDocumentProxy};
const books:Book[]=[
  {title:"Lecture notes",pages:["Observation begins with a question. In this exercise, look at the page and decide when you want to continue.","A measurement is useful when it can be repeated. Reread this line before advancing.","Review the observation and return to the preceding page using Back one page."]},
  {title:"Lab notes",pages:["The first trial checks whether a single input produces a single action.","In the second trial, pause the reader. An advance is accepted only while the reader is armed."]}
];
let active=-1, target=-1, renderId=0, gazeActive=false, fileId=0, keyHeld=false;
function note(message:string){
  el("status").textContent=message;
  const item=document.createElement("li");item.textContent=message;el("events").prepend(item);
  if(el("events").children.length>60)el("events").lastElementChild?.remove();
}
function controls(){
  el("mode").textContent="Reader "+reader.mode;
  el<HTMLButtonElement>("advance").disabled=reader.mode!=="armed";
  el<HTMLButtonElement>("back").disabled=!reader.history.length;
  el<HTMLButtonElement>("pause").disabled=!reader.total;
  el("pause").textContent=reader.mode==="paused"?"Resume":"Pause";
}
async function showPage(){
  const rev=++renderId,book=books[active];if(!book)return;
  el("position").textContent="Page "+reader.page+" of "+reader.total;
  el("title").textContent=book.title;
  const area=el("content");area.replaceChildren();controls();
  if(book.pages){area.textContent=book.pages[reader.page-1];return;}
  try{
    const page=await book.pdf!.getPage(reader.page);if(renderId!==rev)return;
    const canvas=document.createElement("canvas"),view=page.getViewport({scale:1.3});
    canvas.width=view.width;canvas.height=view.height;
    const ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas unavailable");
    await page.render({canvasContext:ctx,viewport:view}).promise;
    const text=await page.getTextContent();if(renderId!==rev)return;
    const plain=text.items.map(v=>"str" in v?v.str:"").join(" ").trim();
    canvas.setAttribute("aria-label","Rendered page "+reader.page);area.append(canvas);
    if(plain){const details=document.createElement("details"),summary=document.createElement("summary"),p=document.createElement("p");summary.textContent="Page text";p.textContent=plain;details.append(summary,p);area.append(details);}
  }catch{if(renderId===rev){reader.pause();controls();note("This page could not be displayed. Reader paused.");}}
}
function select(i:number,wait=false){
  if(vision.calibrating)return;
  active=i;const book=books[i];reader.open(book.pages?.length??book.pdf!.numPages);
  if(!wait)reader.release();
  note("Document "+(i+1)+" opened using a practice switch.");void showPage();
}
function addButton(i:number){
  const b=document.createElement("button");b.textContent=books[i].title;b.onclick=()=>select(i);el("choices").append(b);
}
function highlight(i:number){target=i;Array.from(el("choices").children).forEach((b,k)=>b.classList.toggle("gazed",k===i));}
function pause(reason:string){reader.pause();keyHeld=false;controls();note(reason);}
const vision=new Vision(el<HTMLVideoElement>("video"),el("dot"),s=>{el("visionStatus").textContent=s;},
 (x,y)=>{
   gazeActive=true;const px=x*innerWidth,py=y*innerHeight;
   const cursor=el("cursor");cursor.hidden=false;cursor.style.left=px+"px";cursor.style.top=py+"px";
   highlight(Array.from(el("choices").children).findIndex(b=>{const r=b.getBoundingClientRect();return px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom;}));
 },()=>{
   highlight(-1);el("cursor").hidden=true;
   if(gazeActive && reader.mode!=="closed" && reader.mode!=="paused")pause("Tracking interrupted. Resume deliberately.");
   gazeActive=false;
 });
books.forEach((_,i)=>addButton(i));
el("camera").onclick=async()=>{
  if(reader.total)pause("Calibration started. Reader paused.");
  el("visionStatus").textContent="Starting the local webcam model…";
  try{await vision.start();}catch{el("visionStatus").textContent="Camera unavailable. Check camera permission and run npm run setup:assets. Keyboard and PDF reading remain available.";}
};
el("stopCamera").onclick=()=>{vision.stop();el("visionStatus").textContent="Camera off.";};
el("advance").onclick=()=>{
  const gen=reader.generation,result=reader.advance(gen,crypto.randomUUID());
  reader.neutral(gen);note("Simulated EEG event: "+result+".");void showPage();
};
el("back").onclick=()=>{reader.back();note("Returned to previous page. Reader paused.");void showPage();};
el("pause").onclick=()=>{if(reader.mode==="paused"){reader.resume();reader.release();controls();note("Resumed by practice switch.");}else pause("Paused by user.");};
window.addEventListener("keydown",e=>{
  if(e.key==="Escape"){vision.stop();el("visionStatus").textContent="Camera off.";pause("Stopped by Escape.");return;}
  if(e.code!=="Space")return;
  if(vision.calibrating){e.preventDefault();if(!e.repeat)vision.capture();return;}
  if(target>=0 && gazeActive){e.preventDefault();if(!keyHeld && !e.repeat){select(target,true);keyHeld=true;}}
});
window.addEventListener("keyup",e=>{if(e.code==="Space"&&keyHeld){e.preventDefault();keyHeld=false;reader.release();controls();}});
document.addEventListener("visibilitychange",()=>{if(document.hidden){vision.stop();el("visionStatus").textContent="Camera off after tab change.";pause("Paused after tab change.");}});
window.addEventListener("blur",()=>{if(reader.total)pause("Paused after focus changed.");});
window.addEventListener("resize",()=>{if(gazeActive||vision.calibrating){vision.stop();el("visionStatus").textContent="Display changed. Calibrate again."; }});
el<HTMLInputElement>("file").onchange=async(e)=>{
  const input=e.currentTarget as HTMLInputElement,file=input.files?.[0];if(!file)return;
  const id=++fileId;input.value="";reader.pause();controls();
  try{
    const pdf=await getDocument({data:await file.arrayBuffer(),isEvalSupported:false,useSystemFonts:true}).promise;
    if(fileId!==id){await pdf.destroy();return;}
    books.push({title:file.name,pdf});addButton(books.length-1);note("Local PDF added. Select its document button to open it.");
  }catch{if(fileId===id)note("Could not open this PDF. Try an unencrypted local document.");}
};
