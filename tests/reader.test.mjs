import test from "node:test";
import assert from "node:assert/strict";
import {Reader} from "../app/controller.mjs";
import {fit} from "../app/calibration.mjs";
test("release, event latch, duplicate rejection and end of document",()=>{
  const r=new Reader();r.open(2);const g=r.generation;
  assert.equal(r.advance(g,"1"),"inhibited");r.release();
  assert.equal(r.advance(g,"1"),"advanced");assert.equal(r.advance(g,"2"),"inhibited");
  r.neutral(g);assert.equal(r.advance(g,"1"),"duplicate");assert.equal(r.advance(g,"2"),"end");
  assert.equal(r.page,2);r.back();assert.equal(r.page,1);assert.equal(r.mode,"paused");
});
test("pause and reopen invalidate queued candidates",()=>{
  const r=new Reader();r.open(5);r.release();const old=r.generation;
  r.pause();r.resume();r.release();assert.equal(r.advance(old,"late"),"stale");
  const g=r.generation;r.open(3);r.release();assert.equal(r.advance(g,"old-file"),"stale");assert.equal(r.page,1);
});
test("calibration learns held-out coordinates with a constant feature",()=>{
  const v=[];for(const x of [0,.5,1])for(const y of [0,.5,1])v.push({features:[x,y,1],target:[x,y]});
  const [x,y]=fit(v)([.25,.7,1]);assert.ok(Math.abs(x-.25)<.02 && Math.abs(y-.7)<.02);
});
