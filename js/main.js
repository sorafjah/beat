import * as T from '../lib/three.js';
import {U} from './shader.js';
import {World} from './world.js';
import {Fox,Whales,Dragon} from './creatures.js';
import {Post} from './post.js';
import {A} from './audio.js';
import {SONGS,LOOKS} from './looks.js';
const $=s=>document.querySelector(s),B=document.body,Q=new URLSearchParams(location.search),TEST=Q.has('test');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(x,a=0,b=1)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('beat.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('beat.'+k,JSON.stringify(v))}catch{}}};
/* ---------- 準備 ---------- */
const R=new T.WebGLRenderer({canvas:$('#c'),antialias:false,powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.autoClear=true;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.3,900),post=new Post(R);
const world=new World(scene),fox=new Fox(),whales=new Whales(),dragon=new Dragon(scene);
let W=1,H=1,scale=Math.min(devicePixelRatio||1,1.75),port=true;
function size(){W=innerWidth;H=innerHeight;port=H>W;const pr=Math.min(scale,Math.sqrt(2.6e6/(W*H)));R.setPixelRatio(pr);R.setSize(W,H,false);post.size(W*pr,H*pr);cam.aspect=W/H;U.uPx.value=H*pr/900}
addEventListener('resize',size);size();
/* ---------- 状態 ---------- */
const G={mode:'load',song:0,easy:mem.get('easy',true),b:0,rich:.25,combo:0,notes:[],i:0,hold:-1,auto:false,errs:[],adj:0,data:[],shake:0,flash:0};
const V=new T.Vector3(),V2=new T.Vector3(),V3=new T.Vector3(),o1={},o2={},o3={},col=new T.Color();
const getData=async i=>G.data[i]??=await(await fetch(`music/s${SONGS[i].id}.json`)).json();
const spb=()=>60/G.D.bpm;
function chart(D){const a=D.notes.filter(n=>!G.easy||n[3]).map(n=>({b:n[0],m:n[1],d:n[2],c:n[4]}));
 a.forEach((n,i)=>{n.i=i;n.s=0;if(n.c)n.d=4;const q=a[i+1];if(n.d&&q&&!n.c)n.d=Math.min(n.d,q.b-n.b-.6);if(n.d<1)n.d=0;if(q&&n.c&&Math.abs(q.b-n.b-n.d)<.01)q.land=n});return a}
async function setSong(i,force){const D=await getData(i);if(G.D===D&&!force)return;G.song=i;G.D=D;G.notes=chart(D);world.build(SONGS[i],D,G.notes);G.path=world.path;reset()}
function reset(){G.i=0;G.hold=-1;G.combo=0;G.max=0;G.rich=.24;G.perf=G.good=G.missN=0;G.pts=0;G.errs=[];G.ev=0;G.sn=0;G.tick=0;G.lead=1;G.notes.forEach(n=>{n.s=0});world.resetHits();world.th.length=0;U.uHits.value.forEach(h=>h.z=-99);world.sk.P.forEach(p=>p.w=-99);const N=G.notes.length;G.gain=.8/(.34*N);G.cy=undefined}
/* ---------- 判定 ---------- */
const win=()=>G.easy?[.075,.17]:[.055,.13];
const sec=()=>TEST&&G.fake!==undefined?G.fake:A.now();
function press(ts){if(G.mode!=='play')return;const t=TEST&&G.fake!==undefined?G.fake:A.at(Math.abs(performance.now()-ts)<250?ts:performance.now());G.down=true;const S=spb(),[,g]=win();
 if(G.hold<0){let best=null,bd=9;for(let i=Math.max(0,G.i-1);i<G.notes.length;i++){const n=G.notes[i],e=t-n.b*S-G.adj;if(e<-g)break;if(!n.s&&Math.abs(e)<bd&&(Math.abs(e)<=g||n.d&&e>0&&t<(n.b+n.d)*S-.3)){bd=Math.abs(e);best=n}}
  if(best)hit(best,t-best.b*S-G.adj,t/S);else{G.puff=t/S}}}
function release(){G.down=false;if(G.hold>=0&&!G.auto){const n=G.notes[G.hold];if(n.b+n.d-G.b>.45)endHold(false)}}
function hit(n,e,b){const[p]=win(),P=Math.abs(e)<=p||n.held;n.s=P?2:1;n.hb=G.b;G.last=n;if(P)G.perf++;else G.good++;G.pts+=P?1:.6;G.combo++;G.max=Math.max(G.max,G.combo);G.rich=cl(G.rich+G.gain*(P?1:.55));
 if(!n.held&&Math.abs(e)<.12){G.errs.push(e+G.adj);if(G.errs.length>7){const a=[...G.errs.slice(-15)].sort((x,y)=>x-y);G.adj+=(cl(a[a.length>>1],-.05,.05)-G.adj)*.15}}
 world.hitPad(n.i,G.b,n.s);const o=G.path.p(n.b,o1);const h=U.uHits.value[G.hi=((G.hi??0)+1)%6];h.set(o.x,o.z,G.b,P?.95:.45);
 col.copy(U.uB.value[P?10:12]).lerp(new T.Color('#fff'),.25);world.spark(o.x,o.y+.5,o.z,G.b,col,(P?2.7:1.6)*(n.land?2.4:1));if(P&&G.combo%8===0)world.spark(o.x,o.y+1,o.z,G.b,U.uB.value[12],4.4);
 if(A.on){A.hit(n.m,P);if(!G.lead){A.gain('lead',1,.008);G.lead=1}}
 if(!G.auto)navigator.vibrate?.(P?12:6);
 if(n.d){G.hold=n.i;world.holdU.uHold.value=n.i;G.tick=Math.ceil(G.b*2)/2}
 hud(P);if(G.tut>0)G.tut--;
 if(n.land)burst(b,1)}
function miss(n){n.s=-1;G.missN++;G.combo=0;G.rich=cl(G.rich-G.gain*2.6,.05);world.hitPad(n.i,1e6,0);G.lead=0;if(A.on)A.gain('lead',.07,.03);G.stum=G.b;hud(false,true);if(G.first)G.tut=Math.max(G.tut||0,2)}
function endHold(full){const n=G.notes[G.hold];G.hold=-1;world.holdU.uHold.value=-1;n.full=full;if(full){const o=G.path.p(n.b+n.d,o1);if(!n.c){world.spark(o.x,o.y+1.4,o.z,G.b,U.uB.value[10],3.4);G.pts+=.0}
  G.rich=cl(G.rich+G.gain*2)}}
function burst(b,k){if(!calm)G.flash=Math.max(G.flash,.62*k);G.shake=k;const c=U.uB.value;for(let i=0;i<5;i++)G.fw.push([G.b+.12+i*.22,(i%2?1:-1)*(6+i*3.2),9+i%3*3,12+i*5,c[[12,10,7,6,8][i]],10+i%3*2])}
G.fw=[];
/* ---------- 音に合わせて動くもの ---------- */
function events(b){const D=G.D;const S=spb();
 while(G.sn<D.acc.length&&D.acc[G.sn][0]<=b){const[a,k]=D.acc[G.sn++];if(b-a>1)continue;if(k>=1&&!(G.last?.land&&G.b-G.last.hb<1))burst(b,.75);else if(k<1&&G.rich>.45)for(let i=0;i<2+G.rich*2;i++)G.fw.push([b+i*.25,(i%2?1:-1)*(7+Math.random()*12),7+Math.random()*7,16+Math.random()*16,U.uB.value[[10,12,7,6][i%4]],8+Math.random()*4])}
 const sc=G.path.at(Math.max(0,b)).st;if(sc.big&&G.rich>.55){const q=Math.floor(b/2);if(q!==G.fq){G.fq=q;if((q*7)%3<1+G.rich)G.fw.push([b,(q%2?1:-1)*(8+(q*13)%11),8+(q*5)%8,20+(q*11)%16,U.uB.value[[10,12,7,8,6][q%5]],8+(q*3)%5])}}
 G.fw=G.fw.filter(f=>{if(f[0]>G.b)return true;const o=G.path.p(G.b+f[3]/7,o1),h=o.a;world.fire(o.x+Math.cos(h)*f[1],o.y+f[2],o.z-Math.sin(h)*f[1],G.b,f[4],f[5]);return false})}
const pulse=(arr,b,k,key)=>{let i=G[key]||0;if(i>0&&arr[i-1]>b)i=0;while(i<arr.length&&arr[i]<=b)i++;G[key]=i;return i?Math.exp(-(b-arr[i-1])*k):0};
/* ---------- キツネの動き: 着地がかならず音符とそろう ---------- */
const st={};
function foxAt(b){const N=G.notes;let i=G.fi||0;if(i>=N.length||N[i]&&N[i].b>b&&i>0)i=0;while(i<N.length&&N[i].b<=b)i++;G.fi=Math.max(0,i-1);const p=N[i-1],n=N[i];
 st.air=-1;st.fly=0;st.spin=0;st.roll=0;st.gather=0;st.squash=0;st.h=0;st.gait=1.5;st.vy=0;let from=p?p.b+p.d:-99;
 if(p&&b<from){const on=G.hold===p.i||p.full&&0,x=b-p.b,l=p.d;
  if(p.c){const u=b-(from-1);if(u<0){st.gather=ss(x/3);st.gait=mix(1.5,3,ss(x/3));st.h=.05}else{const k=on?1:.6;st.air=u;st.h=(1-Math.pow(Math.abs(2*u-1),2.2))*5*k;st.spin=on?-ss(u,.12,.9)*Math.PI*2:0;st.vy=(1-2*u)}return st}
  if(on){st.fly=1;st.h=1.7*ss(x/.5)*(1-.25*ss((x-l+.4)/.4))+Math.sin(b*Math.PI)*.12;const k=Math.floor(x/2);st.roll=ss((x-k*2-1)/.9)*Math.PI*2*(k%2?1:-1)*(x-k*2>1&&l-k*2>1.95?1:0);return st}return st}
 const dt=n?n.b-Math.max(from,-8):99,good=!p||p.s>0;let a=-1,l=1;const x=b-from;
 if(dt<=2.01){a=x/dt;l=dt}else if(x<1&&p){a=x;l=1}else if(n&&n.b-b<1){a=1-(n.b-b);l=1}
 const fresh=n&&b>=(n.b-1)&&dt>2.01;if(a>=0){const k=(good||fresh?1:.42);let hh=(.55+1.05*l)*k;if(p?.d&&!p.c&&x<l)st.h0=1.2*(1-a);st.air=cl(a);st.h=4*a*(1-a)*hh+(p?.d&&!p.c&&p.full&&dt<=2.01?1.27*Math.pow(1-a,2):0);st.vy=(1-2*a)*hh*4/l;
   if(p?.s===2&&l>=.99&&(p.i*5+3)%7<(G.combo>12?3:1.5)&&a<1){const e=ss(a,.1,.88);(p.i%2)?st.spin=-e*Math.PI*2:st.roll=e*Math.PI*2*(p.i%4<2?1:-1)}}
 if(p&&x<.22&&x>=0&&!p.d)st.squash=.16*Math.sin(x/.22*Math.PI);return st}
/* ---------- カメラ ---------- */
const smY=b=>{let y=0;for(let i=-3;i<=3;i++)y+=G.path.p(b+i*.7,o3).y;return y/7};
function camera(b,dt){const P=G.path,S=world.cur,L=S.i?P.sec[S.i-1]:S,k=ss((b-S.b0)/(S.st.big?1.2:4)),c=S.st.cam.map((v,i)=>mix(L.st.cam[i],v,k));let[bk,up,sd,fv,la]=c;
 const u=P.p(b,o1).u;const sway=S.st.whale||S.st.dragon?Math.sin((b-S.b0)*.16)*1.6:0;sd+=sway*k;
 const ch=G.notes[G.fi];if(ch?.c&&b<ch.b+4&&b>=ch.b){const x=b-ch.b;const q=ss(x/3);bk-=2.2*q*(1-ss(x-3));up-=1.5*q-1.6*ss(x-3,0,1);fv-=7*q-6*ss(x-3)}
 if(S.st.big){const x=b-S.b0;fv+=11*Math.exp(-x*.8);up+=1.3*Math.exp(-x*.5)}
 if(!port){bk*=.92;up*=.86;la+=.4}
 const q=P.p(b-bk/u,o2),y0=smY(b-bk/u*.6);V.set(q.x+Math.cos(q.a)*sd,y0+up,q.z-Math.sin(q.a)*sd);
 const w=P.p(b+la,o3),lx=w.x,lz=w.z;const y1=smY(b+la);V2.set(lx,y1+(port?.7:1.0),lz);
 if(G.shake>0&&!calm){V.y-=G.shake*.35*Math.sin(b*22);V.x+=G.shake*.14*Math.sin(b*31);G.shake*=Math.exp(-dt*5)}
 V.y+=U.uK.value*.05;if(st.h>1.6)V2.y+=(st.h-1.6)*.75;cam.position.copy(V);cam.up.set(Math.sin(P.p(b+1,o3).a-P.p(b-1,o1).a)*-.22,1,0);
 const f=(port?mix(66,58,cl((W/H-.46)/.3)):50)+fv*(port?1:.7)-U.uK.value*(calm?0:.55);if(Math.abs(cam.fov-f)>.001){cam.fov=f;cam.updateProjectionMatrix()}
 cam.lookAt(V2);// キツネがいつも画面のまんなか近くにいるように
 const lim=port?.2:.3,F=P.p(b,o1),th=Math.tan(cam.fov*Math.PI/360)*cam.aspect,dd=V2.distanceTo(cam.position);for(let i=0;i<3;i++){cam.updateMatrixWorld();V3.set(F.x,F.y+1,F.z).project(cam);const e=V3.x-lim*Math.tanh(V3.x/lim);if(Math.abs(e)<.004)break;V3.setFromMatrixColumn(cam.matrixWorld,0);V2.addScaledVector(V3,e*th*dd);cam.lookAt(V2)}}
/* ---------- 1コマ ---------- */
let last=0;
function frame(b,dt,opt={}){G.b=b;const D=G.D;U.uT.value=b;const S=world.setBeat(b);U.uK.value=pulse(D.kicks,b,3.6,'pk');U.uS.value=pulse(D.snares,b,3.2,'ps');
 const tr=S.st.big?Math.max(G.rich,.34):G.rich;U.uRich.value+=(tr-U.uRich.value)*(opt.snap?1:1-Math.exp(-dt*2.6));
 const o=G.path.p(b,o1),s=foxAt(b);s.x=o.x;s.z=o.z;s.a=o.a;s.ground=o.y;s.y=o.y+.2+Math.max(0,s.h);s.b=b;s.pitch=s.air>=0?cl(s.vy*.13,-.5,.5):Math.atan(o.s)*.8;s.glow=(G.hold>=0?.9:0)+cl(G.combo/40)*.25+(G.last&&b-G.last.hb<1&&b>=G.last.hb?Math.exp(-(b-G.last.hb)*4)*.7:0);s.happy=false;s.look=Math.sin(b*.3)*.08;
 if(G.stum&&b-G.stum<1&&b>=G.stum)s.yaw=Math.sin((b-G.stum)*20)*.18*(1-(b-G.stum));else s.yaw=0;
 U.uFox.value.set(o.x,o.y,o.z);if(opt.cam)opt.cam(o,s);else camera(b,dt);U.uCam.value.copy(cam.position);
 fox.pose(s);world.trailPush(b,o.x-Math.sin(o.a)*.95,s.y+1.0,o.z-Math.cos(o.a)*.95,cam.position,(.10+.34*U.uRich.value+(G.hold>=0?.25:0))*(1-ss(s.h,2,3.6)));
 whales.update(b,G.path);dragon.update(b,G.path);
 G.flash*=Math.exp(-dt*3.4);post.render(scene,cam,{flash:G.flash,ab:G.shake*.012,bloom:.05*U.uK.value*U.uRich.value})}
function play(b){const S=spb(),t=b*S,[,g]=win(),N=G.notes;
 if(G.auto)for(let i=G.i;i<N.length&&N[i].b*S<=t+.001;i++)if(!N[i].s&&!(N[i].land&&G.hold>=0))hit(N[i],G.sloppy?(Math.random()-.5)*.16:0,b);
 if(G.hold>=0){const n=N[G.hold];while(G.tick<=b&&G.tick<n.b+n.d){G.tick+=.5;G.rich=cl(G.rich+G.gain*.22);const o=G.path.p(b,o1);world.spark(o.x,o.y+1.4,o.z,b,U.uB.value[n.c?12:10],n.c?1.6+(b-n.b)*.7:1.5)}
  if(b>=n.b+n.d){endHold(true);const q=N[n.i+1];if(n.c&&q&&!q.s&&q.land===n){q.held=1;hit(q,0,b)}}}
 while(G.i<N.length&&(N[G.i].s||t-N[G.i].b*S-G.adj>g)){const n=N[G.i];if(!n.s){if(n.d&&t<(n.b+n.d)*S-.35)break;miss(n)}G.i++}
 events(b)}
function loop(now){requestAnimationFrame(loop);if(G.stop)return;const dt=Math.min(.1,(now-last)/1000||.016);last=now;if(!G.D||G.mode==='load')return;
 if(G.mode==='play'){const b=sec()/spb();G.b=b;play(b);frame(b,dt);prog(b);if(b>=G.D.bars*4-1.5)finish()}
 else if(G.mode==='pause'||G.mode==='cal'){}
 else if(G.mode==='result')resultFrame(now/1000,dt);
 else attract(now/1000,dt);quality(dt)}
let qa=0,qn=0,qw=0;function quality(dt){if(TEST||document.hidden)return;if(qw++<60)return;qa+=dt;if(++qn>=70){const a=qa/qn;qa=qn=0;if(a>.0215){if(scale>.8){scale=Math.max(.8,scale*.82);size();qw=0}else if(post.bloom){post.bloom=false;qw=0}else if(scale>.55){scale=.55;size();qw=0}}}}
/* ---------- タイトルのうしろで走らせる ---------- */
function attract(t,dt){const s=G.path.sec.find(s=>s.name===SONGS[G.song].show);if(G.at0===undefined){G.at0=t;reset();G.rich=1;U.uRich.value=1;G.notes.forEach(n=>{if(n.b<s.b0)n.s=2});G.i=0}const L=s.b1-s.b0-1;const e=(t-G.at0)/spb();const b=s.b0+1+e%L;if(b<G.b-1){G.fw=[];G.notes.forEach(n=>{if(n.b>=s.b0)n.s=0});G.i=0;G.hold=-1;G.sn=0;world.resetHits();world.sk.P.forEach(p=>p.w=-99)}
 const a=G.auto,on=A.on;G.auto=true;A.on=false;G.b=b;play(b);G.auto=a;A.on=on;G.rich=1;G.combo=9;G.shake=0;frame(b,dt)}
/* ---------- 画面 ---------- */
function mode(m){G.mode=m;B.dataset.mode=m}
function cards(){SONGS.forEach((s,i)=>{const e=$('#s'+i),r=mem.get('r'+s.id+(G.easy?'e':'n'),null);e.classList.toggle('on',i===G.song);e.setAttribute('aria-pressed',i===G.song);e.querySelector('.st').innerHTML=[1,2,3].map(k=>`<svg viewBox="0 0 24 24" class="${r&&r.st>=k?'y':''}"><use href="#star"/></svg>`).join('')});$('#ez').classList.toggle('on',G.easy);$('#nm').classList.toggle('on',!G.easy);$('#ez').setAttribute('aria-pressed',G.easy);$('#nm').setAttribute('aria-pressed',!G.easy)}
async function pick(i){if(G.busy)return;await setSong(i);G.at0=undefined;G.b=0;cards()}
async function level(e){if(G.easy===e||G.busy)return;G.easy=e;mem.set('easy',e);await setSong(G.song,true);G.at0=undefined;G.b=0;cards()}
async function start(){if(G.busy)return;G.busy=true;try{await A.init();A.fade(1,.01);const btn=$('#go');btn.classList.add('ld');await A.load(SONGS[G.song].id,G.D,p=>btn.style.setProperty('--p',p));btn.classList.remove('ld');btn.style.removeProperty('--p');begin()}catch(e){console.error(e);$('#go').classList.remove('ld');$('#err').textContent='曲を よみこめませんでした。もういちど おしてください';}finally{G.busy=false}}
function begin(){reset();hb=0;G.adj=0;G.first=!mem.get('played',false);G.tut=G.first?5:0;G.fw=[];G.flash=0;U.uRich.value=.2;G.fi=G.pk=G.ps=0;G.b=-9;$('#err').textContent='';for(const k of['base','lead'])A.gain(k,1,.001);A.gain('rich',.0,.001);A.fade(1,.01);A.play(-2.6,G.D.lead);hud(false,true);mode('play')}
function hud(P,off){const c=$('#cb');if(G.combo>=5&&!off){c.textContent=G.combo;c.className='on '+(P?'p':'');void c.offsetWidth;c.classList.add('pop')}else if(off)c.className=''}
let hb=0;function prog(b){$('#bar').style.transform=`scaleX(${cl(b/(G.D.bars*4))})`;if(A.on){const r=ss(U.uRich.value,.24,.8);if(Math.abs(r-hb)>.02){hb=r;A.gain('rich',r*1.05,.12)}}
 // はじめての人に、指のタイミングを見せる
 const n=G.notes[G.i],h=$('#hint');if(G.tut>0&&n&&n.b-b<3&&n.b-b>-1){h.className='on'+(n.d?' h':'');const d=n.b-b;h.style.setProperty('--k',d>0?cl(1-d/1.2):1);h.classList.toggle('now',d<.12);$('#hT').textContent=n.d?'おしっぱなし':'タップ'}else h.className=''}
function pause(){if(G.mode!=='play')return;G.pt=A.now();A.stop();G.hold>=0&&endHold(false);mode('pause')}
async function resume(){await A.init();const t=Math.max(-2,G.pt-1.6);A.play(t,G.D.lead);G.b=t/spb();mode('play')}
function finish(){mem.set('played',true);G.first=false;const N=G.notes.length,p=Math.round(G.pts/N*100),s=p>=92?3:p>=72?2:p>=35?1:0,k='r'+SONGS[G.song].id+(G.easy?'e':'n'),old=mem.get(k,{p:-1,st:0});if(p>old.p)mem.set(k,{p,st:Math.max(s,old.st)});G.rs=performance.now()/1000;G.rich=Math.max(.35,p/100);
 $('#rt').textContent=SONGS[G.song].name;$('#rp').textContent=p;$('#rn').textContent=p>old.p&&old.p>=0?'さいこう記録！':'';$('#rm').textContent=G.max;$('#msg').textContent=p===100?'かんぺき！ ぜんぶの音が ひかりました':s===3?'せかいが まるごと かがやきました':s===2?'すてきな せかいに なりました':s===1?'せかいが そだちました':'もういちど はしってみよう';
 $('#rs').innerHTML=[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<s?'y':''}" style="--d:${.5+i*.35}s"><use href="#star"/></svg>`).join('');for(let i=0;i<s;i++)setTimeout(()=>G.mode==='result'&&A.ctx&&A.star(i),500+i*350);mode('result')}
// 結果: できあがった世界を空から見る
function resultFrame(t,dt){const e=t-G.rs,D=G.D;const S=G.path.sec.at(-2),b0=S.b0+(S.b1-S.b0)*.5;const b=b0+(e*.55)%((S.b1-S.b0)*.42);
 if(!G.rset){G.rset=1;G.fw=[]}U.uAct.value=1;const pb=b;G.sn=1e9;const f=Math.floor(e/.9);if(f!==G.rf){G.rf=f;const c=U.uB.value;G.fw.push([b,(f%2?1:-1)*(5+f*7%12),9+f*5%8,24+f*3%14,c[[10,12,7,6,8][f%5]],10])}events(b);
 frame(b,dt,{cam:o=>{const a=o.a+.25*Math.sin(e*.14);const r=16;cam.position.set(o.x-Math.sin(a)*r+3*Math.sin(e*.2),smY(b)+11.5,o.z-Math.cos(a)*r);const q=G.path.p(b+4,o3);V2.set(q.x,q.y+(port?2.5:1),q.z);cam.up.set(0,1,0);cam.lookAt(V2);cam.fov=port?66:52;cam.updateProjectionMatrix()}});
 U.uHits.value}
function toTitle(){A.stop();G.rset=0;G.at0=undefined;G.b=0;cards();mode('title')}
/* ---------- 説明・おとあわせ ---------- */
let hp=0;function how(i){hp=i;document.querySelectorAll('#how .pg').forEach((e,k)=>e.classList.toggle('on',k===i));document.querySelectorAll('#dots i').forEach((e,k)=>e.classList.toggle('on',k===i));$('#hn').textContent=i<2?'つぎへ':G.seen?'とじる':'音を あわせる';$('#hb').style.display=i?'':'none'}
const C={};function cal(){A.init().then(()=>{A.fade(1,.01);mode('cal');C.t=[];C.p=.6;C.s=A.ctx.currentTime+.9;C.n=12;$('#ct').textContent='音に あわせて タップ';$('#cs').textContent='目をとじて やると うまくいきます';$('#cr').className='';for(let i=0;i<C.n;i++)A.tick(C.s+i*C.p,i%4===0);clearTimeout(C.h);C.h=setTimeout(calEnd,(.9+C.n*C.p+.4)*1000)})}
function calTap(ts){if(!C.s)return;const t=(Math.abs(performance.now()-ts)<250?ts:performance.now())/1000+A.o,k=Math.round((t-C.s-.05)/C.p);const r=$('#cr');r.className='';void r.offsetWidth;r.className='hit';if(k>=2&&k<C.n)C.t.push(t-C.s-k*C.p);const n=C.t.length;$('#cd').style.setProperty('--n',Math.min(1,n/8))}
function calEnd(){const a=C.t.sort((x,y)=>x-y);C.s=0;const m=a[a.length>>1],sp=a.length>3?a[Math.floor(a.length*.8)]-a[Math.floor(a.length*.2)]:9;if(a.length>=4&&sp<.16){A.off=cl(m-A.lat,-.06,.4);mem.set('off',+A.off.toFixed(3));$('#ct').textContent='ぴったり！';$('#cs').textContent='これで じゅんび できました';A.star(1);C.h=setTimeout(()=>G.mode==='cal'&&toTitle(),1300)}else{$('#ct').textContent='もういちど';$('#cs').textContent='「ポッ」という音に あわせて タップ';$('#cd').style.setProperty('--n',0);C.h=setTimeout(()=>G.mode==='cal'&&cal(),1300)}}
/* ---------- 操作 ---------- */
const stage=$('#touch');stage.addEventListener('pointerdown',e=>{e.preventDefault();press(e.timeStamp)},{passive:false});for(const k of['pointerup','pointercancel'])addEventListener(k,()=>release());
$('#cal').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();calTap(e.timeStamp)});
addEventListener('keydown',e=>{if(e.repeat)return;if([' ','Enter','j','f'].includes(e.key)&&G.mode==='play'){e.preventDefault();press(e.timeStamp)}else if(e.key===' '&&G.mode==='cal'){e.preventDefault();calTap(e.timeStamp)}else if(e.key==='Escape')G.mode==='play'?pause():G.mode==='pause'&&resume()});addEventListener('keyup',()=>release());
for(const k of['contextmenu','selectstart','gesturestart','dblclick'])addEventListener(k,e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(!e.target.closest('.scr'))e.preventDefault()},{passive:false});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.mode==='play')pause();else if(G.mode==='cal'){clearTimeout(C.h);C.s=0;toTitle()}}});
const on=(s,f)=>$(s).addEventListener('click',async e=>{if(A.ctx)A.ui();f(e)});
SONGS.forEach((s,i)=>on('#s'+i,()=>pick(i)));on('#ez',()=>level(true));on('#nm',()=>level(false));on('#go',start);on('#pz',pause);on('#re',resume);on('#rr',()=>{begin()});on('#qt',toTitle);
on('#ag',()=>{G.rset=0;begin()});on('#nx',async()=>{G.rset=0;const n=(G.song+1)%3;await setSong(n);toTitle();start()});on('#bk',toTitle);
on('#hw',()=>{G.seen=true;how(0);mode('how')});on('#hb',()=>how(hp-1));on('#hn',()=>{if(hp<2)return how(hp+1);mem.set('seen',1);if(G.seen)toTitle();else{G.seen=true;cal()}});on('#cl',cal);on('#cx',()=>{clearTimeout(C.h);C.s=0;A.stop();A.fade(0,.01);toTitle()});
/* ---------- はじまり ---------- */
(async()=>{try{await Promise.all([fox.load(scene),whales.load(scene),setSong(+(Q.get('s')||1)-1),document.fonts?.load('900 40px "Zen Maru Gothic"','オトハネ').catch(()=>{})])}catch(e){console.error(e);$('#load p').textContent='よみこめませんでした。ページを ひらきなおしてください';return}
 G.seen=!!mem.get('seen',0);cards();if(TEST){Object.assign(window,{__G:{G,A,U,world,cam,frame,play,press,release,setSong,reset,begin,mode,finish,resultFrame,attract,whales,dragon,fox,post,spb,size,level,cards,how,toTitle,camera,T,R,events}})}
 if(!Q.has('stop')){mode(G.seen?'title':'how');how(0)}else{G.stop=true;mode('title')}
 last=performance.now();requestAnimationFrame(loop);fetch('music/s1_base.mp3').catch(()=>{});navigator.serviceWorker&&0})();
