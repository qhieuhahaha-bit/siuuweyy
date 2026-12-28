// nghe từng cửa sổ ≤28 giây, cắt ở chỗ lặng; ghi a/<id>.json {gaps, win:[[từ,đến,chữ]], dur}
import { createRequire } from 'node:module';import fs from 'node:fs';import {spawnSync} from 'node:child_process';
const {pipeline,env}=createRequire(process.cwd()+'/x.js')('@huggingface/transformers');env.allowRemoteModels=false;env.localModelPath=process.env.WHISPER; // thư mục chứa model/ (Whisper base, ONNX int8)

const asr=await pipeline('automatic-speech-recognition','model',{dtype:{encoder_model:'int8',decoder_model_merged:'int8'},session_options:{intraOpNumThreads:1}});
const [k,n]=process.argv[3].split('/').map(Number);const L=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').filter((_,i)=>i%n===k);
for(const line of L){const [id,url]=line.split(' ');if(fs.existsSync(`a/${id}.json`))continue;try{
if(!fs.existsSync(`m/${id}.mp3`)&&spawnSync('curl',['-sL','-m','90','--retry','2','-r','0-5200000','-o',`m/${id}.mp3`,url]).status)continue;
const p=spawnSync('ffmpeg',['-v','error','-i',`m/${id}.mp3`,'-t','200','-ar','16000','-ac','1','-f','f32le','-'],{maxBuffer:1e8});const b=p.stdout;if(b.length<16000*4*110){fs.writeFileSync(`a/${id}.json`,'{"dur":0}');continue}
const a=new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+(b.length&~3)));const H=160;const e=[];for(let i=0;i+H<=a.length;i+=H){let s=0;for(let j=i;j<i+H;j++)s+=a[j]*a[j];e.push(Math.sqrt(s/H))}
const q=[...e].sort((x,y)=>x-y);const th=Math.max(q[Math.floor(q.length*.06)]*2.2,q[Math.floor(q.length*.9)]*.055);
const gaps=[];let st=-1;e.push(1);e.forEach((v,i)=>{if(v<=th){if(st<0)st=i}else{if(st>=0&&i-st>=11)gaps.push([st/100,i/100]);st=-1}});
const win=[];let s=0;const D=a.length/16000;while(s<D-1){let t=Math.min(D,s+28);if(t<D){const c=gaps.filter(g=>g[0]>s+15&&g[0]<s+28);if(c.length)t=c.reduce((x,g)=>(g[1]-g[0]+(g[0]-s)*.012>x[1]-x[0]+(x[0]-s)*.012?g:x));t=Array.isArray(t)?(t[0]+t[1])/2:t}
const h=(await asr(a.slice(Math.round(s*16000),Math.round(t*16000)),{language:'en',task:'transcribe'})).text.trim();win.push([+s.toFixed(2),+t.toFixed(2),h]);s=t}
fs.writeFileSync(`a/${id}.json`,JSON.stringify({dur:D,gaps,win}));}catch(x){console.log(id,String(x).slice(0,80))}}
console.log('xong',k)
