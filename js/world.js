// 世界: 空・地面・道・建物・花火など。すべて「曲の拍」uT だけで動くので音とずれない
import * as T from '../lib/three.js';
import {U,mat} from './shader.js';
import {GEO} from './geo.js';
import {LOOKS,RECIPES} from './looks.js';
import {Path} from './path.js';
const rnd=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const EL=`float el(float x){return x<=0.?0.:1.-exp(-5.2*x)*cos(8.5*x);}`;
/* ---------- 建物 ---------- */
const bMat=()=>mat(EL+`
uniform float uGA,uGB;attribute vec2 part;attribute vec4 iP,iS,iB;varying vec3 vN,vW,vC,vL;varying vec4 vX;varying float vH;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
void main(){float age=uT-iB.x,typ=iS.w,sd=iB.w;float vis=step(0.,age)*smoothstep(iB.y-.05,iB.y+.02,uRich);
 if(vis<=.001||iP.z<uCam.z-1e5){gl_Position=vec4(2.,2.,2.,1.);return;}
 float g=el(age*1.25)*vis;vec3 p=position,n=normal;int pt=int(part.x+.5);
 if(pt==5||pt==7&&part.y>0.){float a=uT*.196+sd*6.;mat2 r=rot(a);p.y-=part.y;p.xy=r*p.xy;p.y+=part.y;n.xy=r*n.xy;}
 if(typ>1.5&&typ<2.5&&pt==6){float f=sin(uT*6.283*.5+sd*20.);p.y+=abs(p.x)*f*.55;p.z-=abs(p.x)*.25;}
 if(typ>2.5&&typ<3.5){float q=.5+.5*sin(uT*3.1416+sd*6.);p.xz*=mix(.86,1.1,q);p.y*=mix(1.08,.92,q);if(pt==6)p.x+=sin(uT*1.6+p.y*5.+sd*9.)*.08;}
 if(typ>3.5)p.x+=sin(uT*6.283*.5+p.z*4.+sd*20.)*.16*(.5-p.z);
 vec3 s=iS.xyz*(typ<.5?vec3(mix(.55,1.,min(g,1.2)),g,mix(.55,1.,min(g,1.2))):vec3(g));
 if(typ<.5){if(iB.y<.99&&iS.y>1.7&&iS.x<11.)s.y*=mix(iS.y>7.?.84:.6,1.12,smoothstep(.05,.95,uRich));float k=uK*(.035+.05*fract(sd*7.));s.y*=1.+k;s.xz*=1.-k*.35;}else s*=1.+uK*.07;
 vL=position*iS.xyz;p*=s;float c=cos(iP.w),q=sin(iP.w);p=vec3(c*p.x+q*p.z,p.y,-q*p.x+c*p.z);n=vec3(c*n.x+q*n.z,n.y,-q*n.x+c*n.z);
 vec3 w=iP.xyz+p;if(typ>.5&&typ<1.5||typ>2.5&&typ<3.5)w.y+=sin(uT*.785+sd*6.28)*.35;
 if(typ>1.5&&typ<2.5||typ>3.5){float t=max(age,0.)*(typ>3.5?1.2:2.2);w+=vec3(q,0.,c)*t;w.y+=sin(uT*.785+sd*9.)*.6;}
 float m=wv(w.xz);int ti=6+int(iB.z+.5);
 vec3 t0=PAL(6,m),t1=PAL(7,m),t2=PAL(8,m),t3=PAL(9,m);int k0=int(iB.z+.5);float gmo=mix(uGA,uGB,m);float gFol=gmo>.5?.86:.42;
 vec3 A=k0==0?t0:k0==1?t1:k0==2?t2:t3,B=k0==0?t1:k0==1?t3:k0==2?t0:t1,C=k0==0?t3:k0==1?t0:k0==2?t3:t2;
 vec3 col=A;float em=0.;
 if(pt==1)col=B;else if(pt==2){col=PAL(10,m);em=1.;}else if(pt==3||pt==5)col=pt==5?B:C;else if(pt==4)col=mix(mix(PAL(13,m),PAL(4,m),.35),B,.22);
 else if(pt==6){col=mix(A,PAL(10,m),.45);em=.12;}else if(pt==7){col=part.y>0.?PAL(10,m):mix(B,PAL(12,m),.5);em=part.y>0.?.8:.62;}
 else if(pt==8)col=mix(PAL(5,m),fract(sd*5.)<.5?t1:t2,gFol);else if(pt==9){col=mix(PAL(2,m),vec3(1.),.75);em=.5;}else if(pt==10)col=mix(vec3(1.,.42,.56),PAL(9,m),.32);
 float gl=glow(w.xz);vH=gl*.5+wedge(w.xz)*1.0+exp(-max(age,0.)*2.6)*.4;
 vC=col*(.93+.14*fract(sd*13.));vX=vec4(part.x,em,sd,m);vN=n;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,`
varying vec3 vN,vW,vC,vL;varying vec4 vX;varying float vH;
void main(){vec3 n=normalize(vN);float m=vX.w;vec3 s=normalize(mix(uSA,uSB,m));vec3 V=normalize(uCam-vW);
 vec3 c=sat(vC);float d=dot(n,s)*.5+.5;d=d*d;vec3 sky=PAL(1,m),shd=PAL(13,m);
 vec3 lit=c*(PAL(3,m)*d*.84+mix(vec3(dot(mix(shd,sky,n.y*.5+.5),vec3(.33))),mix(shd,sky,n.y*.5+.5),.35)*.36+.05+PAL(3,m)*.56*max(dot(n,normalize(vec3(-s.x*.7,.75,-s.z))),0.));
 float lu=dot(lit,vec3(.33))/max(dot(c,vec3(.33)),.01);lit*=mix(vec3(1.22,.86,.92),vec3(1.),smoothstep(.15,.85,lu));lit*=mix(.62,1.,smoothstep(0.,1.8,vL.y));
 float rim=pow(1.-max(dot(n,V),0.),3.);lit+=mix(PAL(2,m),PAL(3,m),.4)*rim*.28;
 if(vX.x<.5&&abs(n.y)<.5){ // まど
  float u=abs(vN.x)>abs(vN.z)?vL.z:vL.x;vec2 q=vec2(u,vL.y-.35)/vec2(.62,.86);vec2 id=floor(q),f=fract(q)-.5;
  float w=smoothstep(.03,.0,abs(f.x)-.24)*smoothstep(.03,.0,abs(f.y)-.27)*step(.0,q.y);
  float r=h2(id+vX.z*91.);float on=step(r,.22+.55*uRich);float tw=step(.86,h2(id*1.7+floor(uT*2.)+vX.z*7.))*uRich;
  vec3 wc=mix(shd*.8,PAL(10,m)*(1.05+.9*uK*step(.5,fract(r*9.))+tw*.9),on);lit=mix(lit,wc,w*smoothstep(70.,34.,distance(uCam,vW)));lit+=PAL(10,m)*.12*on*smoothstep(34.,70.,distance(uCam,vW));}
 {float q=dot(vC,vec3(.25,.6,.15));vec3 ec=mix(vec3(q),vC,min(1.04,.4+uRich));if(vX.x>8.5)lit=mix(lit,ec*(.62+.42*(n.y*.5+.5)),.72);else lit=mix(lit,ec*(1.02+.5*uK)+PAL(10,m)*.12,vX.y);}
 lit+=mix(PAL(10,m),vec3(1.),.25)*vH*.62;
 gl_FragColor=vec4(fogit(lit,vW,m),1.);}`,{side:T.DoubleSide});
function inst(geo,arr,m){const g=new T.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);
 g.setAttribute('iP',new T.InstancedBufferAttribute(new Float32Array(arr.flatMap(a=>a.p)),4));g.setAttribute('iS',new T.InstancedBufferAttribute(new Float32Array(arr.flatMap(a=>a.s)),4));g.setAttribute('iB',new T.InstancedBufferAttribute(new Float32Array(arr.flatMap(a=>a.b)),4));
 g.instanceCount=arr.length;const o=new T.Mesh(g,m);o.frustumCulled=false;return o}
const FLOATY={lantern:1,chochin:1,balloon:1,jelly:3,bird:2,fish:4,planet:1,cloud:1,fan:1};
const LEAD=8,T1=new T.Vector3(),T2=new T.Vector3(),T3=new T.Vector3(1,0,0);
export class World{
 constructor(scene){this.scene=scene;this.g=new T.Group();scene.add(this.g);this.bm=bMat();this.geo={};this.sky();this.ground();this.motes();this.sparks();this.trailInit()}
 sky(){const m=mat(`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,`varying vec3 vD;
 float star(vec3 d){vec3 q=floor(d*70.);float r=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);vec3 f=fract(d*70.)-.5;return step(.982,r)*smoothstep(.32,.0,length(f))*(.55+.45*sin(uT*1.57+r*90.));}
 void main(){vec3 d=normalize(vD);float w=skw(d);vec4 E=mix(uEA,uEB,w);vec3 c=skyc(d,w);{float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l)*.82,c,mix(.5,1.12,smoothstep(.05,.7,uRich)));}vec3 s=normalize(mix(uSA,uSB,w));float a=acos(clamp(dot(d,s),-1.,1.));
  if(E.w>.001){float k=smoothstep(E.w,E.w*.965,a);c=mix(c,PAL(3,w)*(1.0+.12*uK),k);c+=PAL(3,w)*exp(-a*a/(.004+E.w*E.w*2.6))*(.13+.12*uK)*(1.-k);}
  if(d.y>0.){c+=vec3(1.,.96,.88)*star(d)*E.x*smoothstep(.02,.25,d.y)*1.3;
   if(E.y>0.){float x=atan(d.x,d.z)*2.4;float v=0.;for(int i=0;i<3;i++){float fi=float(i);float b=.26+.13*fi+.07*sin(x*1.3+fi*2.+uT*.1)+.05*sin(x*3.1-uT*.13+fi);float h=d.y-b;v+=exp(-max(h,0.)*7.)*smoothstep(-.025,.02,h)*(.5+.5*ns(vec2(x*9.+fi*7.,uT*.25)));}
    c+=mix(PAL(2,w)*PAL(2,w),PAL(12,w),clamp(d.y*1.5-.1,0.,1.))*v*v*E.y*.32*smoothstep(.2,.8,uRich)*(.8+.6*uS);}
   if(E.z>0.){float ra=acos(clamp(dot(d,normalize(vec3(.12,-.28,1.))),-1.,1.));float t=(ra-.80)/.13;if(t>0.&&t<1.){vec3 rb=clamp(abs(fract(vec3(.0,.667,.333)+(1.-t)*.78+.0)*6.-3.)-1.,0.,1.);c+=rb*rb*sin(t*3.1416)*E.z*smoothstep(.62,.95,uRich)*(.42+.22*uK);}}
  }
  float gm=mix(uGA,uGB,w);if(gm>3.5){float r=atan(d.x,max(d.y,.05));float b=ns(vec2(r*7.,uT*.12))*ns(vec2(r*15.+4.,uT*.2));c+=PAL(3,w)*b*smoothstep(-.1,.7,d.y)*.75;}
  float e=(uR-30.-max(d.y,0.)*130.)/36.;c+=vec3(1.,.97,.9)*exp(-pow((e-.4)/.35,2.))*step(uR,320.)*.8;
  gl_FragColor=vec4(c,1.);}`.replace(/uGA/g,'uGA').replace('varying vec3 vD;','varying vec3 vD;uniform float uGA,uGB;'),{side:T.BackSide,depthWrite:false,depthTest:true});
  const o=new T.Mesh(new T.SphereGeometry(400,32,24),m);o.frustumCulled=false;o.renderOrder=-10;this.scene.add(o)}
 ground(){const g=new T.PlaneGeometry(1,1,72,72);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*2,z=p.getZ(i)*2;p.setX(i,Math.sign(x)*Math.pow(Math.abs(x),1.7)*330);p.setZ(i,Math.sign(z)*Math.pow(Math.abs(z),1.7)*330)}
  const m=mat(`uniform float uYA,uYB,uGA,uGB;varying vec3 vW;varying float vM;void main(){vec3 w=position;w.xz+=floor(uFox.xz/2.)*2.;float m=wv(w.xz);w.y=mix(uYA,uYB,m);float gm=mix(uGA,uGB,m);
   if(gm>1.5&&gm<2.5)w.y+=(ns(w.xz*.06+uT*.02)-.5)*5.;w.y+=wedge(w.xz)*1.5+glow(w.xz)*.5;vW=w;vM=m;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,`uniform float uGA,uGB;varying vec3 vW;varying float vM;
   vec3 gr(float gm,vec3 A,vec3 B,vec2 p,float w,vec3 V,float dist){
    float ring=0.;float dr=distance(p,uFox.xz);float ph=fract(uT);float r=ph*26.;ring=exp(-pow((dr-r)/1.6,2.))*(1.-ph)*uAct;
    if(gm<.5){float n=ns(p*.05)*.65+ns(p*.17)*.35;float k=fract(n*7.);vec3 c=mix(A,B,smoothstep(.25,.75,n));c*=1.+.10*smoothstep(.08,.0,abs(k-.5)*smoothstep(90.,20.,dist)+(1.-smoothstep(90.,20.,dist)));
      float dot_=step(.93,h2(floor(p*.8)))*smoothstep(.3,.1,length(fract(p*.8)-.5))*smoothstep(45.,15.,dist);c+=PAL(10,w)*dot_*uRich*(.35+.6*uK);return c+PAL(10,w)*ring*.24;}
    if(gm<1.5||gm>2.5&&gm<3.5){float mir=step(2.5,gm);vec2 q=p*mix(.35,.16,mir);float t=uT*.35;float amp=mix(.16,.035,mir);vec3 n=normalize(vec3((ns(q+t)-ns(q+vec2(.6,0.)+t))*amp*5.,1.,(ns(q*1.1-t)-ns(q*1.1+vec2(0.,.6)-t))*amp*5.));
      vec3 R=reflect(-V,n);R.y=abs(R.y)+.01;vec3 s=normalize(mix(uSA,uSB,w));vec3 sk=skyc(R,w);float f=.12+.88*pow(1.-max(dot(n,V),0.),3.);
      vec3 c=mix(mix(A,B,.35+.4*ns(p*.03)),sk,mix(f*.85,max(f,.62),mir));float sp=pow(max(dot(R,s),0.),mix(160.,420.,mir));c+=PAL(3,w)*sp*1.6;
      vec2 tp=p*.9;float tr=h2(floor(tp)+floor(uT*2.));float tw=step(.95,tr)*smoothstep(.42,.0,length(fract(tp)-.5))*smoothstep(70.,20.,dist)*smoothstep(4.,14.,dist);c+=PAL(3,w)*tw*(.4+.5*uRich)*(1.-mir*.4);
      return c+mix(PAL(10,w),vec3(1.),.3)*ring*.42;}
    if(gm<2.5){float n=ns(p*.045+uT*.02)*.55+ns(p*.11-uT*.02)*.3+ns(p*.31)*.15;float n2=ns((p+vec2(4.,-9.))*.045+uT*.02)*.55+ns((p+vec2(4.,-9.))*.11-uT*.02)*.3+n*.15;float l=clamp(.55+(n-n2)*2.6+(n-.5)*.9,0.,1.);return mix(B,A,l)*(1.+.12*uK*l)+PAL(3,w)*ring*.16;}
    float ca=0.;vec2 q=p*.28;for(int i=0;i<2;i++){float a=ns(q+uT*.12)-ns(q*1.3-uT*.1+3.);ca+=smoothstep(.09,.0,abs(a));q*=1.9;}
    return mix(A,B,ns(p*.07))+PAL(3,w)*ca*.16*(1.+uK)+PAL(10,w)*ring*.3;}
   void main(){vec3 d=uCam-vW;float l=length(d);vec3 V=d/l;float gm=vM<.5?uGA:uGB;vec3 c=sat(gr(gm,PAL(4,vM),PAL(5,vM),vW.xz,vM,V,l));
    c+=mix(PAL(10,vM),vec3(1.),.3)*(glow(vW.xz)*.2+wedge(vW.xz)*1.0);gl_FragColor=vec4(fogit(c,vW,vM),1.);}`);
  const o=new T.Mesh(g,m);o.frustumCulled=false;this.scene.add(o)}
 motes(){const n=300,g=new T.BufferGeometry(),r=rnd(5),a=new Float32Array(n*3),s=new Float32Array(n);for(let i=0;i<n;i++){a[i*3]=r();a[i*3+1]=r();a[i*3+2]=r();s[i]=r()}g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('sd',new T.BufferAttribute(s,1));
  this.moteU={uM:{value:1},uMC:{value:new T.Color('#fff')}};
  const m=mat(`attribute float sd;uniform float uM,uPx;varying float vA,vS;void main(){vec3 B=vec3(34.,20.,46.);vec3 v=uM>3.5?vec3(.5,-1.1,-.3):uM>2.5?vec3(.1,1.1,0.):uM>1.5?vec3(.2,.5,-.8):vec3(.15,.12,.1);
   vec3 q=position*B+v*uT*.7+vec3(sin(uT*.5+sd*30.),0.,cos(uT*.4+sd*20.))*.7;vec3 c=uFox+vec3(0.,4.,10.);q=mod(q-c+B*.5,B)-B*.5+c;vS=sd;
   vec4 e=viewMatrix*vec4(q,1.);float z=-e.z;vA=smoothstep(1.5,4.,z)*smoothstep(34.,16.,z)*step(sd,.25+.75*uRich);gl_Position=projectionMatrix*e;gl_PointSize=uPx*(uM>3.5?170.:uM>2.5?110.:75.)*(.5+sd)/max(z,1.);}`,`uniform float uM;uniform vec3 uMC;varying float vA,vS;void main(){vec2 p=gl_PointCoord-.5;float a;if(uM>3.5){float t=uT*1.2+vS*40.;float c=cos(t),s=sin(t);p=mat2(c,-s,s,c)*p;p.y/=.35+.3*abs(sin(t*.7));a=smoothstep(.5,.42,length(p)*1.05+p.x*.3);}
   else if(uM>2.5){float l=length(p);a=smoothstep(.5,.44,l)*(.18+smoothstep(.3,.46,l)*.75);}else a=pow(max(0.,1.-length(p)*2.),2.);
   gl_FragColor=vec4(uMC*(1.+.5*uK),a*vA*.85);}`,{transparent:true,depthWrite:false,uniforms:this.moteU});
  const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=6;this.scene.add(o)}
 // 火花と花火
 sparks(){const NS=14,NP=46,NF=16,PF=130,n=NS*NP+NF*PF,g=new T.BufferGeometry(),d=new Float32Array(n*3),sl=new Float32Array(n*2),r=rnd(9);
  for(let i=0;i<n;i++){const f=i>=NS*NP;let x,y,z,l;do{x=r()*2-1;y=r()*2-1;z=r()*2-1;l=Math.hypot(x,y,z)}while(l>1||l<.1);const k=f?(.82+.18*r())/l*(i%3==0?.55:1):(.35+.65*r())/l;d[i*3]=x*k;d[i*3+1]=y*k;d[i*3+2]=z*k;sl[i*2]=f?NS+Math.floor((i-NS*NP)/PF):Math.floor(i/NP);sl[i*2+1]=r()}
  g.setAttribute('position',new T.BufferAttribute(d,3));g.setAttribute('sl',new T.BufferAttribute(sl,2));
  this.sk={NS,NF,i:0,f:0,P:Array.from({length:NS+NF},()=>new T.Vector4(0,0,0,-99)),C:Array.from({length:NS+NF},()=>new T.Vector4(1,1,1,1))};
  const m=mat(`attribute vec2 sl;uniform float uPx;uniform vec4 uSP[${NS+NF}],uSC[${NS+NF}];varying vec3 vC;varying float vA;void main(){int i=int(sl.x+.5);vec4 P=uSP[i],C=uSC[i];float t=uT-P.w;bool f=sl.x>${(NS-.5).toFixed(1)};float life=f?5.:1.7;
   if(t<0.||t>life){gl_Position=vec4(2.);gl_PointSize=0.;return;}float k=t/life;vec3 d=position;vec3 w=P.xyz+d*C.w*(1.-exp(-t*(f?2.2:3.2)));w.y+=f?-k*k*3.4:(1.6*t-2.2*t*t)*.7;
   vec4 e=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*e;float s=(1.-k)*(f?(.75+.6*sin(uT*18.+sl.y*50.)*step(.45,k)):1.);gl_PointSize=uPx*(f?C.w*34.:120.)*(.4+.6*sl.y)*s/max(-e.z,1.);vC=C.rgb*(f?1.5:1.7);vA=1.-k*k;}`,`varying vec3 vC;varying float vA;void main(){float l=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-l),1.6);gl_FragColor=vec4(mix(vC,vec3(1.5),smoothstep(.45,0.,l)*.6)*a*vA,1.);}`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uSP:{value:this.sk.P},uSC:{value:this.sk.C}}});
  const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=8;this.scene.add(o)}
 spark(x,y,z,b,col,s=2.4){const k=this.sk,i=k.i++%k.NS;k.P[i].set(x,y,z,b);k.C[i].set(col.r,col.g,col.b,s)}
 fire(x,y,z,b,col,s=9){const k=this.sk,i=k.NS+k.f++%k.NF;k.P[i].set(x,y,z,b);k.C[i].set(col.r,col.g,col.b,s)}
 // キツネのうしろの光の帯
 trailInit(){const n=this.tn=44;const g=new T.BufferGeometry();this.tp=new Float32Array(n*6);const s=new Float32Array(n*4),I=[];for(let i=0;i<n;i++){s.set([i/(n-1),-1,i/(n-1),1],i*4);if(i)I.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)}
  g.setAttribute('position',new T.BufferAttribute(this.tp,3).setUsage(T.DynamicDrawUsage));g.setAttribute('s',new T.BufferAttribute(s,2));g.setIndex(I);
  const m=mat(`attribute vec2 s;varying vec2 v;varying vec3 vW;void main(){v=s;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,`varying vec2 v;varying vec3 vW;void main(){float w=wv(vW.xz);float a=pow(clamp(1.-v.x,0.,1.),1.5)*max(0.,1.-pow(abs(v.y),2.5));float st=.7+.3*sin(v.y*9.+v.x*20.-uT*6.);
   a*=smoothstep(3.,8.,distance(vW,uCam))*smoothstep(0.,.07,v.x);vec3 c=mix(PAL(12,w),PAL(10,w),v.x*1.4+v.y*.3);gl_FragColor=vec4(c*a*st*(.16+.5*uRich),1.);}`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
  this.trail=new T.Mesh(g,m);this.trail.frustumCulled=false;this.trail.renderOrder=7;this.scene.add(this.trail);this.th=[]}
 trailPush(b,x,y,z,cam,wd){const h=this.th;if(h.length&&b<h[0][0]-.01)h.length=0;if(!h.length||b-h[0][0]>.07)h.unshift([b,x,y,z]);else h[0]=[h[0][0],x,y,z];if(h.length>this.tn)h.length=this.tn;const t=T1,c=T2;
  for(let i=0;i<this.tn;i++){const q=h[Math.min(i,h.length-1)],a=h[Math.max(0,Math.min(i,h.length-1)-1)],e=h[Math.min(i+1,h.length-1)],k=wd*(1-i/this.tn*.6),wob=Math.sin(b*3.1-i*.35)*.16*i/this.tn;t.set(a[1]-e[1],a[2]-e[2],a[3]-e[3]);c.set(cam.x-q[1],cam.y-q[2],cam.z-q[3]);t.cross(c);let l=t.length();if(l>1e-4){t.multiplyScalar(1/l);if(i&&t.dot(T3)<0)t.negate();if(i)t.lerp(T3,.72);T3.copy(t).normalize()}else t.copy(T3);t.copy(T3).multiplyScalar(k);this.tp.set([q[1]-t.x,q[2]-t.y+wob,q[3]-t.z,q[1]+t.x,q[2]+t.y+wob,q[3]+t.z],i*6)}this.trail.geometry.attributes.position.needsUpdate=true}
 /* ---------- 1曲ぶんを組み立てる ---------- */
 build(song,data,notes){for(const c of[...this.g.children]){this.g.remove(c);if(!Object.values(this.geo).some(g=>g.index===c.geometry.index))c.geometry.dispose()}
  const path=this.path=new Path(song,data),R=rnd(song.id*999+7),by={},o={};this.data=data;this.th.length=0;
  let cb=0;const put=(k,x,y,z,rot,sx,sy,sz,birth,thr,tint)=>(by[k+'|'+Math.floor(cb/16)]??=[]).push({p:[x,y,z,rot],s:[sx,sy,sz,FLOATY[k]??(k==='isle'?1:0)],b:[birth,thr,tint,R()]});
  for(const S of path.sec){const big=S.st.big,yG=this.gy(S);const b0=S.i?S.b0:-10,b1=S.i===path.sec.length-1?S.b1+30:S.b1;
   for(const[k,ev,l0,l1,s0,s1,op={}]of RECIPES[S.name]){let n=0;for(let b=b0+(ev>=2?ev/2:0);b<b1;b+=ev){n++;
     for(const side of op.road?[0]:op.one?[n%2?1:-1]:[1,-1]){let bb=b+(op.road?0:op.both?0:(R()-.5)*ev*.8);if(op.road&&big&&b-S.b0<1)continue;
      path.p(bb,o);cb=bb;const lat=side*(l0+(l1-l0)*Math.pow(R(),1.25)),x=o.x+Math.cos(o.a)*lat,z=o.z-Math.sin(o.a)*lat,s=s0+(s1-s0)*R();
      if(!op.road&&!op.both&&path.near(x,z,bb)<Math.max(2.3,Math.abs(lat)*.62,op.f?0:s*.62+1.7))continue;
      let y=yG,sx=s,sy=s,sz=s;const thr=op.thr?op.thr[0]+(op.thr[1]-op.thr[0])*R():op.road||op.one?0:R()<.45?0:.28+R()*.5;
      if(op.road)y=o.y-.4;else if(op.f)y=o.y+op.f[0]+(op.f[1]-op.f[0])*R();else if(op.sea)y=yG;
      if(op.g){const top=o.y+op.g[0]+(op.g[1]-op.g[0])*R();y=Math.min(yG,top-s*1.4);sy=k==='isle'?s:Math.max(s*1.4,top-y);if(['pine','coral','rock','crystal','sakura'].includes(k)&&sy>s*1.9){y=top-s*1.5;sy=s*1.5;put('isle',x,y,z,0,s,s*1.6,s,this.birth(bb,ev,S,lat),thr,R()*4|0)}}
      if(op.h)sy=op.h[0]+(op.h[1]-op.h[0])*R();
      const birth=this.birth(bb,ev,S,lat),tint=R()*4|0;const rot=op.road?o.a:['bird','fish'].includes(k)?o.a+(R()-.5)*.3:['house','minka','fan','wheel','mill'].includes(k)?o.a+(side>0?-1:1)*(k==='house'||k==='minka'?Math.PI/2+(R()-.5)*.3:.45)+(k==='wheel'||k==='fan'||k==='mill'?Math.PI:0):R()*6.28;
      if(k==='isle'){put('isle',x,y,z,rot,s,s*.9,s,birth,thr,tint);const t=op.top,h={tree:.9,house:.85,round:1.5,crystal:1.1}[t]*s;put(t,x,y+.04*s,z,rot,s*.72,h,s*.72,birth+.5,thr,tint)}
      else{if(op.on)put('isle',x,y,z,0,s*1.1,s,s*1.1,birth,thr,tint);put(k,x,y,z,rot,sx,sy,sz,birth+(op.on?.5:0),thr,tint)}}}}}
  this.ch=[];for(const key in by){const[k,c]=key.split('|');this.geo[k]??=GEO[k]();const m=inst(this.geo[k],by[key],this.bm);this.g.add(m);this.ch.push([m,c*16])}
  this.count=Object.values(by).reduce((a,b)=>a+b.length,0);this.beams(R);this.road();this.setNotes(notes)}
 beams(R){const P=this.path,o={},A=[],B=[];for(const S of P.sec){const big=S.st.big;const ev=big?1:4,lo=big?.42:.62;for(let b=S.b0+ev/2;b<S.b1;b+=ev)for(const s of[-1,1]){P.p(b,o);const l=s*(7+R()*15);A.push(o.x+Math.cos(o.a)*l,Math.max(this.gy(S)-1,o.y-16),o.z-Math.sin(o.a)*l,R());B.push(this.birth(b,ev,S,l),lo+R()*(.96-lo),s,Math.floor(R()*3))}}
  const c=new T.CylinderGeometry(1,.16,1,10,1,true);c.translate(0,.5,0);const g=new T.InstancedBufferGeometry();g.index=c.index;g.setAttribute('position',c.attributes.position);g.setAttribute('normal',c.attributes.normal);g.setAttribute('iP',new T.InstancedBufferAttribute(new Float32Array(A),4));g.setAttribute('iB',new T.InstancedBufferAttribute(new Float32Array(B),4));g.instanceCount=A.length/4;
  const m=new T.Mesh(g,mat(`attribute vec4 iP,iB;varying float vY,vA;varying vec3 vC,vN,vW;void main(){float age=uT-iB.x;float on=smoothstep(iB.y-.04,iB.y+.04,uRich)*smoothstep(0.,.6,age);if(on<=0.){gl_Position=vec4(2.);return;}
    float a=sin(uT*.785+iP.w*6.28)*.34*iB.z-iB.z*.12,b=cos(uT*.39+iP.w*9.)*.22;vec3 p=position*vec3(2.3,46.*on,2.3);p.x+=p.y*a;p.z+=p.y*b;vec3 w=iP.xyz+p;float m=wv(w.xz);vC=iB.w<.5?PAL(10,m):iB.w<1.5?PAL(12,m):mix(PAL(8,m),vec3(1.),.35);vY=position.y;vA=on*(.16+.26*uK);vN=normal;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,`varying float vY,vA;varying vec3 vC,vN,vW;void main(){vec3 V=normalize(uCam-vW);float e=abs(dot(normalize(vec3(vN.x,0.,vN.z)),normalize(vec3(V.x,0.,V.z))));gl_FragColor=vec4(vC*vA*pow(clamp(1.-vY,0.,1.),1.35)*e*e*1.5*smoothstep(2.,9.,distance(uCam,vW)),1.);}`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.FrontSide}));m.frustumCulled=false;m.renderOrder=5;this.g.add(m)}
 birth(b,ev,S,lat){const q=ev<1?.5:1;if(S.st.big&&b<S.b0+LEAD+1&&!(this.path.sec[S.i-1]?.st.big&&Math.abs(lat*7.3)%1<.65))return S.b0+Math.max(0,b-S.b0-1.5)*.2+Math.abs(lat)*.02;return Math.max(S.i?-1e3:-1e3,Math.ceil((b-LEAD)/q)*q)}
 gy(S){const g=LOOKS[S.name].ground;return S.name==='surface'?11:S.name==='rise'||S.name==='rise2'?-2.2:g===2||S.name==='hanabi'?S.st.h1-12:g===3&&S.st.h1>20?S.st.h1-11:-2.2}
 road(){const P=this.path,A=[],o={},end=this.data.bars*4+34;for(let b=-10;b<end;b+=.5){P.p(b+.25,o);const S=P.at(b);let bi=Math.ceil((b-7.5)*2)/2;if(S.st.big&&!P.sec[S.i-1]?.st.big&&b<S.b0+7.5&&b>=S.b0+3)bi=S.b0+(b-S.b0-3)*.16;A.push({p:[o.x,o.y,o.z,o.a],s:[o.u*.5*.93,o.s*o.u*.5,b,bi]})}
  const box=new T.BoxGeometry(1,1,1,1,1,1),g=new T.InstancedBufferGeometry();g.index=box.index;g.setAttribute('position',box.attributes.position);g.setAttribute('normal',box.attributes.normal);g.setAttribute('iP',new T.InstancedBufferAttribute(new Float32Array(A.flatMap(a=>a.p)),4));g.setAttribute('iS',new T.InstancedBufferAttribute(new Float32Array(A.flatMap(a=>a.s)),4));g.instanceCount=A.length;
  const m=mat(EL+`attribute vec4 iP,iS;varying vec3 vN,vW,vL;varying vec2 vB;void main(){float age=uT-iS.w;if(age<=0.){gl_Position=vec4(2.);return;}float g=el(age*1.5);float sd=fract(iS.z*3.7+.13);
    vec3 p=position;vL=p;p*=vec3(2.7*mix(.2,1.,g),.26,iS.x);p.y+=position.z*iS.y-.13;p.y-=(1.-g)*4.*(sd>.5?1.:-.6);p.x+=(1.-g)*(sd-.5)*9.;
    float d=uT-iS.z;p.y-=exp(-pow((d-.25)*2.2,2.))*.07;float c=cos(iP.w),s=sin(iP.w);vec3 w=iP.xyz+vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);vN=vec3(c*normal.x+s*normal.z,normal.y,-s*normal.x+c*normal.z);vW=w;vB=vec2(iS.z,age);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,`varying vec3 vN,vW,vL;varying vec2 vB;void main(){float m=wv(vW.xz);vec3 s=normalize(mix(uSA,uSB,m));float d=dot(normalize(vN),s)*.5+.5;vec3 c=sat(PAL(11,m));
    vec3 l=c*(PAL(3,m)*d*.62+mix(PAL(13,m),PAL(1,m),.6)*.36);if(vN.y>.5){float e=smoothstep(.40,.47,abs(vL.x));float dn=smoothstep(.0,.08,uT-vB.x);l=mix(l,PAL(10,m)*(.72+.5*uK+.2*dn),e*(.35+.65*uRich));float st=smoothstep(.012,.0,abs(abs(vL.x)-.3));l+=PAL(10,m)*st*.16;
     l+=PAL(12,m)*exp(-max(uT-vB.x,0.)*1.1)*dn*.2;}else l*=.62;
    l+=PAL(10,m)*exp(-vB.y*2.4)*.5+vec3(1.)*(wedge(vW.xz)*.6+glow(vW.xz)*.10);gl_FragColor=vec4(fogit(l,vW,m),1.);}`);
  const r=new T.Mesh(g,m);r.frustumCulled=false;this.g.add(r)}
 // 光る台・近づく輪・長押しの光
 setNotes(notes){for(const x of this.nm??[]){this.g.remove(x);x.geometry.dispose()}this.nm=[];this.notes=notes;const P=this.path,o={},n=notes.length;
  const iP=new Float32Array(n*4),iN=new Float32Array(n*4),iL=new Float32Array(n*3).subarray(0,n);this.iH=new T.InstancedBufferAttribute(new Float32Array(n*2),2).setUsage(T.DynamicDrawUsage);
  notes.forEach((q,i)=>{P.p(q.b,o);iP.set([o.x,o.y,o.z,o.a],i*4);iL[i]=o.s;const S=P.at(q.b);iN.set([q.b,q.d>0?1:0,S.st.big&&!P.sec[S.i-1]?.st.big&&q.b<S.b0+4?S.b0-2:q.b-7,q.c?1:0],i*4);this.iH.setXY(i,1e6,0)});
  const mk=(geo,vs,fs,op)=>{const g=new T.InstancedBufferGeometry();g.index=geo.index;g.setAttribute('position',geo.attributes.position);g.setAttribute('normal',geo.attributes.normal);g.setAttribute('uv',geo.attributes.uv);g.setAttribute('iP',new T.InstancedBufferAttribute(iP,4));g.setAttribute('iN',new T.InstancedBufferAttribute(iN,4));g.setAttribute('iH',this.iH);g.setAttribute('iL',new T.InstancedBufferAttribute(iL,1));g.instanceCount=n;const m=new T.Mesh(g,mat(EL+`attribute vec4 iP,iN;attribute vec2 iH;attribute float iL;varying vec2 vU;varying vec3 vN,vW;varying vec4 vQ;`+vs,`varying vec2 vU;varying vec3 vN,vW;varying vec4 vQ;`+fs,op));m.frustumCulled=false;this.g.add(m);this.nm.push(m);return m};
  mk(new T.CylinderGeometry(1,1.08,1,30),`void main(){float age=uT-iN.z;if(age<=0.||uT-iN.x>9.){gl_Position=vec4(2.);return;}float g=el(age*1.6);float h=uT-iH.x;float r=iN.y>.5?1.32:1.18;vec3 p=position*vec3(r*g,.34,r*g);if(h>0.)p.y-=.16*exp(-h*3.)*cos(h*9.);
    vU=position.xz;vN=normal;vec3 w=iP.xyz+p+vec3(0.,.06+(p.x*sin(iP.w)+p.z*cos(iP.w))*iL,0.);vW=w;vQ=vec4(uT-iN.x,h>0.?h:-1.,iH.y,iN.y+iN.w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,`void main(){float m=wv(vW.xz);vec3 P=vQ.w>1.5?PAL(3,m):vQ.w>.5?mix(PAL(12,m),PAL(10,m),.65):PAL(12,m);float r=length(vU);vec3 c;float near=smoothstep(-3.,0.,vQ.x);
    if(vN.y>.5){c=P*(.8+.25*near);c=mix(c,vec3(.95),smoothstep(.80,.84,r)*.88);c=mix(c,vec3(.95),smoothstep(.36,.32,r)*(.45+.4*near));}else c=P*.6;
    if(vQ.y>=0.)c=mix(c,(vQ.z>1.5?vec3(1.,.82,.36):vec3(1.))*1.1,.3+.55*exp(-vQ.y*2.2));else if(vQ.x>.35)c=mix(c,PAL(13,m),.6);
    gl_FragColor=vec4(fogit(c,vW,m),1.);}`);
  const q=new T.PlaneGeometry(2,2);q.rotateX(-Math.PI/2);
  mk(q,`void main(){float d=iN.x-uT;float h=uT-iH.x;vQ=vec4(d,h,iH.y,iN.y+iN.w);bool ap=d<1.6&&d>-.25&&h<0.;bool ht=h>=0.&&h<1.4;if(!ap&&!ht){gl_Position=vec4(2.);return;}vU=position.xz*4.6;vec3 w=iP.xyz+vec3(position.x*4.6,.42,position.z*4.6);w.y+=(position.x*sin(iP.w)+position.z*cos(iP.w))*4.6*iL;vW=w;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,`void main(){float m=wv(vW.xz);float r=length(vU);vec3 c=mix(PAL(12,m),vec3(1.),.45);float a=0.;
    if(vQ.y>=0.){float h=vQ.y;float R=1.2+3.2*(1.-exp(-h*3.4));a=exp(-pow((r-R)/(.07+.10*h),2.))*pow(1.-h/1.4,1.6)*(vQ.z>1.5?1.2:.6);c=vQ.z>1.5?mix(PAL(10,m),vec3(1.),.35):vec3(1.);}
    else{float d=max(vQ.x,0.);float R=1.24+d*1.95;a=smoothstep(.13,.06,abs(r-R))*smoothstep(1.6,1.1,d)*.95;}
    if(a<.004)discard;gl_FragColor=vec4(c*a*1.25,1.);}`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
  // 長押しの光の道
  const V=[],B=[],I=[];notes.forEach((q,i)=>{if(!q.d)return;const st=Math.max(4,Math.ceil(q.d*6));for(let k=0;k<=st;k++){const b=q.b+q.d*k/st;P.p(b,o);const e=.5;for(const s of[-1,1]){V.push(o.x+Math.cos(o.a)*e*s,o.y+.22,o.z-Math.sin(o.a)*e*s);B.push(b,s,i,k/st)}if(k){const j=V.length/3;I.push(j-4,j-3,j-2,j-2,j-3,j-1)}}});
  if(V.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('q',new T.Float32BufferAttribute(B,4));g.setIndex(I);
   this.holdU={uHold:{value:-1},uHB:{value:0}};const m=new T.Mesh(g,mat(`attribute vec4 q;varying vec4 v;varying vec3 vW;void main(){v=q;vW=position;vec3 p=position;if(q.x-7.>uT)p.y-=60.;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,`uniform float uHold;varying vec4 v;varying vec3 vW;void main(){float m=wv(vW.xz);float on=step(abs(v.z-uHold),.5);float past=step(v.x,uT);vec3 c=mix(PAL(12,m),PAL(10,m),.6);float e=1.-pow(abs(v.y),4.);float ch=.65+.35*smoothstep(.3,.5,abs(fract(v.x*2.-uT*1.+abs(v.y)*.35)-.5));
     c*=mix(.95,1.9,on)*ch;c=mix(c,PAL(13,m),past*(1.-on)*.0);if(past>.5&&on>.5)c*=.6;gl_FragColor=vec4(fogit(c,vW,m),e*(past>.5?.4:.95)*smoothstep(uT+7.,uT+6.,v.x));}`,{transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:this.holdU}));m.frustumCulled=false;m.renderOrder=2;this.g.add(m);this.nm.push(m)}
 }
 hitPad(i,b,q){this.iH.setXY(i,b,q);this.iH.needsUpdate=true}
 resetHits(){for(let i=0;i<this.iH.count;i++)this.iH.setXY(i,1e6,0);this.iH.needsUpdate=true}
 // 区間ごとの色。前の区間→今の区間 へ、光の輪が広がるように変わる
 setBeat(b){for(const[m,c]of this.ch)m.visible=c<b+11.5&&c+16>b-5;const S=this.path.at(Math.max(0,b));if(S!==this.cur){const prev=S.i?this.path.sec[S.i-1]:S;this.cur=S;const ap=(L,C,s,e)=>{L.c.forEach((c,i)=>C.value[i].set(c));s.value.set(...L.sunDir).normalize();e.value.set(L.stars,L.aurora,L.rainbow||0,L.sun)};
   ap(LOOKS[prev.name],U.uA,U.uSA,U.uEA);ap(LOOKS[S.name],U.uB,U.uSB,U.uEB);U.uGA.value=LOOKS[prev.name].ground;U.uGB.value=LOOKS[S.name].ground;U.uYA.value=this.gy(prev);U.uYB.value=this.gy(S);
   const o=this.path.p(S.b0);U.uO.value.set(o.x,0,o.z);const l=LOOKS[S.name];this.moteU.uM.value=l.mote;this.moteU.uMC.value.set(l.moteC)}
  const x=b-S.b0;U.uSec.value=x;U.uR.value=S.i===0?1e4:x<0?-50:x>14?1e4:(S.st.big?34:11)*x+(S.st.big?42:7)*x*x;return S}
}
