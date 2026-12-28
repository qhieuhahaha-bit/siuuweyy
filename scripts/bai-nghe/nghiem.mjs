// nghe lại các đoạn có ranh giới chưa chắc: v/<id>.json {số đoạn: tỉ lệ sai}
import { createRequire } from 'node:module';import fs from 'node:fs';import {spawnSync} from 'node:child_process';
const {pipeline,env}=createRequire(process.cwd()+'/x.js')('@huggingface/transformers');env.allowRemoteModels=false;env.localModelPath=process.env.WHISPER; // thư mục chứa model/ (Whisper base, ONNX int8)

const asr=await pipeline('automatic-speech-recognition','model',{dtype:{encoder_model:'int8',decoder_model_merged:'int8'},session_options:{intraOpNumThreads:1}});
const n=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const d=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]};
const [k,m]=process.argv[2].split('/').map(Number);
for(const id of fs.readFileSync('chot.txt','utf8').trim().split('\n').filter((_,i)=>i%m===k)){
 const L=JSON.parse(fs.readFileSync(`k/${id}.json`));const key=JSON.stringify(L.map(x=>x.slice(0,3)));const o=`v/${id}.json`;if(fs.existsSync(o)&&JSON.parse(fs.readFileSync(o)).key===key)continue;const e={};
 const r=spawnSync('ffmpeg',['-v','error','-i',`m/${id}.mp3`,'-t','200','-ar','16000','-ac','1','-f','f32le','-'],{maxBuffer:1e8}).stdout;const y=new Float32Array(r.buffer.slice(r.byteOffset,r.byteOffset+(r.length&~3)));
 for(let i=0;i<L.length;i++){const [a,b,x,,s]=L[i];if(s>=3.2&&i)continue;const h=(await asr(y.slice(Math.max(0,Math.round((a-.05)*16000)),Math.round((b+.05)*16000)),{language:'en',task:'transcribe'})).text.trim();e[i]=[+(d(n(x),n(h))/n(x).length).toFixed(2),h]}
 fs.writeFileSync(o,JSON.stringify({key,e}))}
console.log('xong',k)
