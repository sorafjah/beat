// 道の形。拍(beat)を入れると、位置と向きがかえる
import {STAGE} from './looks.js';
const N0=-16,ST=4; // 1/4拍きざみ
const ss=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
export class Path{
 constructor(song,data){
  this.d=data;const end=data.bars*4+40;this.n=(end-N0)*ST+1;const n=this.n;
  this.x=new Float32Array(n);this.y=new Float32Array(n);this.z=new Float32Array(n);this.a=new Float32Array(n);this.u=new Float32Array(n);
  this.sec=data.sections.map(([bar,name],i)=>({b0:bar*4,b1:(data.sections[i+1]?.[0]??data.bars)*4,name,st:STAGE[name],i}));
  const nt=data.notes;let k=0;const mel=b=>{ // 音の高さ → 道の高さ
   while(k<nt.length&&nt[k][0]<=b)k++;const p=nt[k-1],q=nt[k];const f=m=>(m-74)*.13;
   if(!p&&!q)return 0;if(!p)return f(q[1])*ss((b-q[0]+4)/4);if(!q)return f(p[1])*ss(1-(b-p[0]-1)/5);
   return f(p[1])+(f(q[1])-f(p[1]))*ss((b-p[0])/(q[0]-p[0]))};
  let x=0,z=0;
  for(let i=0;i<n;i++){const b=N0+i/ST,s=this.at(b),l=s.b1-s.b0,t=(b-s.b0)/l;
   const w=.42*Math.sin(b*.0905+song.id)+.26*Math.sin(b*.213+song.id*2.1)+.12*Math.sin(b*.39);
   const a=w*ss((b+4)/20)*(b>data.bars*4?ss(1-(b-data.bars*4)/24):1);this.a[i]=a;
   const big=s.st.big?1:0;const pu=this.u[i-1]??6.4,tu=big?8.4:s.name.includes('2')||s.st.h1-s.st.h0>15?7.4:s.st.dive?6.8:6.4;this.u[i]=pu+(tu-pu)*.12;
   if(i){x+=Math.sin(a)*this.u[i]/ST;z+=Math.cos(a)*this.u[i]/ST}this.x[i]=x;this.z[i]=z;
   const e=b<0?0:s.st.dive?ss(t*2.2):s.st.h1-s.st.h0>15?Math.pow(Math.min(1,Math.max(0,t)),1.5):ss(t);
   this.y[i]=(b>s.b1?s.st.h1:s.st.h0+(s.st.h1-s.st.h0)*e)+mel(b);}
 }
 at(b){const S=this.sec;for(let i=S.length-1;i>=0;i--)if(b>=S[i].b0)return S[i];return S[0]}
 p(b,o={}){let f=(b-N0)*ST;f=Math.min(this.n-1.001,Math.max(0,f));const i=f|0,t=f-i,j=i+1;
  o.x=this.x[i]+(this.x[j]-this.x[i])*t;o.y=this.y[i]+(this.y[j]-this.y[i])*t;o.z=this.z[i]+(this.z[j]-this.z[i])*t;
  o.a=this.a[i]+(this.a[j]-this.a[i])*t;o.s=(this.y[j]-this.y[i])*ST/(this.u[i]);o.u=this.u[i];return o}
 near(x,z,b,r=22){let m=1e9;for(let i=Math.max(0,((b-r-N0)*ST)|0);i<Math.min(this.n,(b+r-N0)*ST);i+=2){const dx=this.x[i]-x,dz=this.z[i]-z,q=dx*dx+dz*dz;if(q<m)m=q}return Math.sqrt(m)}
}
