// Optional offline engine smoke test. Uses the embedded sources in the delivered app.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/src/Rabbit-Hole.html','utf8');
const [core,worker,processor,emb,ui]=Array.from(html.matchAll(/<script[^>]*>([^]*?)<\/script>/g),m=>m[1]);
for(let block of [core,worker,processor,emb,ui])new vm.Script(block);
const get=new Function(core+'\n'+emb+';return {point,liveMap,Rack,score,describe,train,fresh,measure,project,grow,blend,AUDIO}')();
const {point,liveMap,Rack,score,describe,train,fresh,measure,project,grow,blend,AUDIO}=get;
const f=Buffer.from(AUDIO.bed,'base64'),a=[new Int16Array(f.buffer,f.byteOffset+44,(f.length-44)/2)],n=a[0].length/2;
const q=new Rack(),l=new Float32Array(128),r=l.slice(),u=l.slice(),v=l.slice();
let now=performance.now(),err=0,max=0;
q.set({arm:true,map:liveMap(1681,n),frames:n,live:true,play:true});

for(let i=0;i<n*5;i+=128){
 for(let t=0;t<128;t++){let k=(t+i)%n;l[t]=a[0][k*2]/32768;r[t]=a[0][k*2+1]/32768}
 const t=i/n;
 if(i%512===0)q.set({xy:point(t<.6||t>4.6?0:Math.min(6,(t-.6)*6,(4.6-t)*6),Math.max(0,Math.min(4,t<1.6?2:t<2.25?(2.25-t)*2/.65:t<3.1?0:(t-3.1)*4.5)))});
 q.block([l,r],u,v);
 for(let k=0;k<128;k++){
  if(t>.1&&t<.59||t>4.75)err=Math.max(err,Math.abs(u[k]-l[k]),Math.abs(v[k]-r[k]));
  max=Math.max(max,Math.abs(u[k]),Math.abs(v[k]));
 }
}
console.log('live test took',performance.now()-now,'ms for',n*5/48000,'s. peak',max,'dry diff',err);
assert(max<=1&&err<1e-7);
assert(q.take().length===n*2&&q.take(true).length===n*2);
const snapshot=q.take(true);let shift=(Math.ceil(5*n/128)*128)%n;
for(let i=0;i<n*2;i++)assert.strictEqual(snapshot[i],a[0][(i+2*shift)%(n*2)]);
q.set({play:false});for(let i=0;i<9;i++)q.block([l,r],u,v);assert(u.every(v=>!v));
grow(a[0],1681,(i,b)=>a[i]=b);measure(a);
let base=describe(a[0],a[0]),f1=describe(project(a,7.25,.3),a[0]);
let m=train(fresh(),f1,base,1);
assert(score(m,f1)>score(m,base));console.log('ML',m);
let changed=0;let b=[a[0]],start=performance.now();
grow(a[0],1681,(i,v)=>{b[i]=v;if(Buffer.compare(Buffer.from(v.buffer),Buffer.from(a[i].buffer)))changed++},m);
console.log('learned takes',performance.now()-start,'changed',changed);assert(changed>0);measure(b);
let state=[.82,.1];let pcm=project(b,...state);
for(let j=0;j<b.length;j++)q.set({key:1,id:j,data:b[j]});
q.set({live:false,key:1,w:blend(b,...state),play:true});q.set({align:q.time});
for(let i=0;i<50;i++){q.block([l,r],u,v);if(i>=10)for(let k=0;k<u.length;k++){assert(Math.abs(u[k]-pcm[2*(i*128+k)]/32768)<.00004)}}
console.log('phase matched, input capture, dry/wet, loop, pause & learning passed');
for(let i=0;i<b.length;i++)assert.deepEqual(project(b,Math.ceil(i/5),i===0?2:(i-1)%5),b[i]);
console.log('All 41 positions reproduced. OK.');
const lib=new Function(core+';return {analyzeTrack,fitReferences,validModel}')();
let trained=[];
for(const name of ['bed','bloom']){
 const pcm=Buffer.from(AUDIO[name],'base64'),source=new Int16Array(pcm.buffer,pcm.byteOffset+44,(pcm.length-44)/2);
 const L=new Float32Array(source.length*1.5),R=L.slice();
 for(let k=0;k<L.length;k++){L[k]=source[(k*2)%source.length]/32768;R[k]=source[(k*2+1)%source.length]/32768}
 const track=lib.analyzeTrack(L,R);
 assert.equal(track.bpm,name==='bed'?132:null);
 const learned={...fresh(),ref:lib.fitReferences([track])};
 assert(lib.validModel(learned));
 let seq=[];grow(a[0],1681,(i,u)=>seq.push(u),learned);
 trained.push(seq);
}
let distinct=0;
for(let i=0;i<40;i++)if(Buffer.compare(Buffer.from(trained[0][i].buffer),Buffer.from(trained[1][i].buffer)))distinct++;
assert(distinct>0);
console.log('Reference profiles differ at',distinct,'of 40 locations. OK.');
const {learnedAmount,envelopeTraits}=new Function(core+';return {learnedAmount,envelopeTraits}')();
const atmospheric=Buffer.from(AUDIO.bloom,'base64'), clip=new Int16Array(atmospheric.buffer,atmospheric.byteOffset+44,(atmospheric.length-44)/2);
let Ls=Float32Array.from({length:clip.length/2},(_,k)=>clip[2*k]/32768),Rs=Float32Array.from({length:clip.length/2},(_,k)=>clip[2*k+1]/32768);
let model3={...fresh(),ref:lib.fitReferences([lib.analyzeTrack(Ls,Rs)])};
let versions=[a[0]];grow(a[0],1681,(i,x)=>versions[i]=x,model3,(i,x)=>versions[i]=x);measure(versions);
assert.equal(versions.length,57);
assert.equal(learnedAmount(model3.ref),1);
assert.deepEqual(trained[1][11],versions[12]);
assert.deepEqual(blend(versions,3,1,0),{12:1});
assert.deepEqual(blend(versions,3,1,1),{46:1});
const dt=envelopeTraits(versions[12])[1][0],Ht=envelopeTraits(versions[46])[1][0];
assert(Ht<dt/2);
for(let y=0;y<=4;y+=.125)for(let x=0;x<=8;x+=.25){
 const weights=blend(versions,x,y,.82);
 for(let i in weights)assert(versions[i]&&Number.isFinite(weights[i])&&weights[i]>=0);
 if(y>=2||x===0)assert.deepEqual(weights,blend(versions,x,y,0));
}
console.log('Sustain continuity controls passed. Relative midrange change over 40 ms',dt,Ht);
const {articulate,travelWeights,trajectory}=new Function(core+';return {articulate,travelWeights,trajectory}')();
const flowAt=x=>travelWeights(versions,{0:1},{x:0,y:2,travel:x});
assert.deepEqual(flowAt(0),{0:1});
assert.deepEqual(flowAt(1),{46:1});
assert.deepEqual(flowAt(2),flowAt(1));
assert.deepEqual([0,2,6,8,12,16].map(trajectory),[0,0,1,1,2,2]);
const outputs=[];
for(let pattern=0;pattern<4;pattern++){
 const clip=articulate(versions[46],{travel:2,pattern});
 assert(clip.some(v=>v!==0));assert(!outputs.some(v=>Buffer.from(v.buffer).equals(Buffer.from(clip.buffer))));
 outputs.push(clip);
}
const liveRack=new Rack();
liveRack.set({arm:true,play:true,live:true,frames:n,map:liveMap(1681,n),xy:point(0,2)});
let power=0;
for(let i=0;i<n;i+=128){
 for(let j=0;j<128;j++){let t=(i+j)%n;l[j]=a[0][t*2]/32768;r[j]=a[0][t*2+1]/32768}
 liveRack.set({travel:trajectory(16*i/n),pattern:0});
 liveRack.block([l,r],u,v);
 for(let j=0;j<128;j++){assert(Math.abs(u[j])<1&&Math.abs(v[j])<1);if(i>n*.8)power+=u[j]**2}
}
assert(power>1);console.log('Live continuity, four return scores and 16-bar sweep passed.');
const {scoreTable,validGrid}=new Function(core+';return {scoreTable,validGrid}')();
const example=lib.fitReferences([lib.analyzeTrack(Float32Array.from({length:n},(_,i)=>a[0][i*2]/32768),Float32Array.from({length:n},(_,i)=>a[0][i*2+1]/32768))]);
assert(validGrid(example.grid));
assert(!model3.ref.grid);
const learnedAudio=articulate(versions[46],{travel:2,pattern:4,grid:example.grid});
assert(!outputs.some(v=>Buffer.from(v.buffer).equals(Buffer.from(learnedAudio.buffer))));
liveRack.set({learned:scoreTable(example.grid),pattern:4,travel:2});
for(let k=0;k<200;k++){liveRack.block([l,r],u,v);assert(u.every(Number.isFinite)&&v.every(Number.isFinite))}
console.log('Learned score, beatless fallback, live input and learned rendering passed.');
