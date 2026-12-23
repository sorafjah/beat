// 建物や木などの形（すべてコードで作る）
import * as T from '../lib/three.js';
const M=(x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));
export function merge(list){let n=0,ni=0;const gs=list.map(([g,part,m,pv=0])=>{g=g.clone().applyMatrix4(m||M());n+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;return[g,part,pv]});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),Q=new Float32Array(n*2),I=new Uint16Array(ni);let o=0,k=0;
 for(const[g,part,pv]of gs){const c=g.attributes.position.count;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);for(let i=0;i<c;i++){Q[(o+i)*2]=part;Q[(o+i)*2+1]=pv}
  if(g.index)for(let i=0;i<g.index.count;i++)I[k++]=g.index.array[i]+o;else for(let i=0;i<c;i++)I[k++]=i+o;o+=c}
 const r=new T.BufferGeometry();r.setAttribute('position',new T.BufferAttribute(P,3));r.setAttribute('normal',new T.BufferAttribute(N,3));r.setAttribute('part',new T.BufferAttribute(Q,2));r.setIndex(new T.BufferAttribute(I,1));return r}
const box=new T.BoxGeometry(1,1,1),cyl=(a,b,s=12,o=false)=>new T.CylinderGeometry(a,b,1,s,1,o),cone=(s=12)=>new T.ConeGeometry(1,1,s),ico=(d=1)=>{const g=new T.IcosahedronGeometry(1,d);g.setAttribute('normal',g.attributes.position.clone());return g},tor=(r,a=6,b=28,arc=Math.PI*2)=>new T.TorusGeometry(1,r,a,b,arc),sph=(a=14,b=10)=>new T.SphereGeometry(1,a,b);
// 三角屋根
const gable=(()=>{const g=new T.BufferGeometry(),a=[-.5,0,-.5],b=[.5,0,-.5],c=[.5,0,.5],d=[-.5,0,.5],e=[0,1,-.5],f=[0,1,.5];
 g.setAttribute('position',new T.Float32BufferAttribute([a,e,f,a,f,d,b,c,f,b,f,e,d,f,c,a,b,e].flat(),3));g.computeVertexNormals();return g})();
// 反った屋根（和風）: 四角すい台を曲げる
const sori=(()=>{const g=new T.CylinderGeometry(.18,1,1,4,4,true);g.rotateY(Math.PI/4);const p=g.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)+.5,x=p.getX(i),z=p.getZ(i);const r=.18+.82*Math.pow(1-y,1.9),k=r/Math.max(1e-4,.18+.82*(1-y));p.setXYZ(i,x*k,y-.5,z*k)}g.computeVertexNormals();return g})();
const S=Math.SQRT1_2;
const petals=(n,part,r,tilt,s)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return[ico(1),part,M(Math.cos(a)*r,1+tilt,Math.sin(a)*r,s,s*.28,s*.62,0,-a,.35)]});
export const GEO={
house:()=>merge([[box,0,M(0,.32,0,1,.64,.9)],[gable,1,M(0,.62,0,1.18,.5,1.06)],[box,3,M(.28,.95,.15,.13,.34,.13)],[box,2,M(0,.13,.455,.2,.26,.02)]]),
tower:()=>merge([[box,0,M(0,.36,0,1,.72,1)],[box,3,M(0,.725,0,1.08,.02,1.08)],[box,0,M(0,.82,0,.74,.2,.74)],[box,1,M(0,.93,0,.8,.02,.8)],[box,0,M(0,.96,0,.42,.06,.42)],[box,2,M(0,1.0,0,.05,.1,.05)]]),
round:()=>merge([[cyl(.42,.5,14),0,M(0,.36,0,1,.72,1)],[cyl(.56,.44,14),3,M(0,.74,0,1,.06,1)],[cone(14),1,M(0,.9,0,.62,.28,.62)],[ico(1),2,M(0,1.05,0,.05,.016,.05)]]),
tree:()=>merge([[cyl(.05,.09,7),4,M(0,.2,0,1,.44,1)],[ico(2),8,M(0,.72,0,.42,.36,.42)],[ico(1),8,M(.24,.5,.08,.24,.2,.24)],[ico(1),8,M(-.22,.54,-.1,.26,.22,.26)]]),
pine:()=>merge([[cyl(.05,.08,6),4,M(0,.12,0,1,.26,1)],[cone(9),8,M(0,.42,0,.42,.46,.42)],[cone(9),8,M(0,.68,0,.32,.4,.32)],[cone(9),8,M(0,.9,0,.2,.32,.2)]]),
flower:()=>merge([[cyl(.02,.035,5),8,M(0,.5,0,1,1,1)],...petals(6,1,.24,.02,.24),[ico(1),2,M(0,1.05,0,.13,.09,.13)]]),
lamp:()=>merge([[cyl(.05,.08,6),4,M(0,1.1,0,1,2.2,1)],[ico(1),2,M(0,2.35,0,.24)]]),
lantern:()=>merge([[sph(12,8),2,M(0,.5,0,.36,.46,.36)],[cyl(.2,.2,8),4,M(0,.07,0,1,.06,1)],[cyl(.16,.2,8),4,M(0,.95,0,1,.05,1)]]),
chochin:()=>merge([[sph(12,9),7,M(0,.5,0,.4,.44,.4)],[cyl(.24,.24,10),4,M(0,.06,0,1,.1,1)],[cyl(.24,.24,10),4,M(0,.94,0,1,.1,1)],[cyl(.012,.03,5),1,M(0,-.18,0,1,.36,1)]]),
balloon:()=>merge([[sph(14,12),1,M(0,1.05,0,.56,.62,.56)],[tor(.12,6,20),3,M(0,1.05,0,.55,.55,.55,Math.PI/2)],[cone(12),3,M(0,.42,0,.3,.3,.3,Math.PI)],[box,4,M(0,.12,0,.22,.18,.22)]]),
arch:()=>merge([[tor(.045,8,40,Math.PI),1,M(0,-.6,0,5,9.4,5)],[tor(.018,6,40,Math.PI),2,M(0,-.6,-.1,4.55,8.9,4.5)],[box,3,M(-5,-.2,0,.9,1.2,.9)],[box,3,M(5,-.2,0,.9,1.2,.9)]]),
torii:()=>merge([[cyl(.26,.34,10),1,M(-4,3.6,0,1,8.4,1,0,0,-.05)],[cyl(.26,.34,10),1,M(4,3.6,0,1,8.4,1,0,0,.05)],[box,1,M(0,6.7,0,8.8,.42,.4)],[box,1,M(0,8,0,10.4,.46,.6)],[box,4,M(0,8.34,0,11.2,.26,.84)],[box,1,M(-5.4,8.42,0,1.4,.3,.6,0,0,-.22)],[box,1,M(5.4,8.42,0,1.4,.3,.6,0,0,.22)],[box,2,M(0,7.35,0,.9,.95,.2)],[cyl(.4,.44,10),4,M(-4.2,-.3,0,1,1,1)],[cyl(.4,.44,10),4,M(4.2,-.3,0,1,1,1)]]),
crystal:()=>merge([[cyl(.0,.26,6),3,M(0,.82,0,1,.36,1)],[cyl(.26,.17,6),3,M(0,.32,0,1,.64,1)],[cyl(0,.15,5),1,M(.3,.42,.05,1,.7,1,0,0,-.32)],[cyl(0,.13,5),1,M(-.26,.34,.12,1,.6,1,.1,0,.38)]]),
coral:()=>{const o=[];const go=(x,y,z,rx,rz,l,r,d)=>{const m=M(0,0,0,1,1,1,rx,0,rz),v=new T.Vector3(0,l,0).applyMatrix4(m);o.push([cyl(r*.72,r,6),d>1?1:3,M(x+v.x/2,y+v.y/2,z+v.z/2,1,l,1,rx,0,rz)]);if(d<3)for(const s of[-1,1])go(x+v.x,y+v.y,z+v.z,rx+s*.3*(d%2?1:-.6),rz+s*.52,l*.72,r*.7,d+1);else o.push([ico(1),2,M(x+v.x,y+v.y,z+v.z,r*.9)])};go(0,0,0,0,0,.42,.09,0);return merge(o)},
weed:()=>merge([-.16,0,.18].map((x,i)=>[cone(5),8,M(x,.5-i*.1,.06*i,.07,1-i*.2,.05,0,0,x*.5)])),
rock:()=>merge([[ico(1),4,M(0,.3,0,.5,.62,.44)],[ico(1),4,M(.36,.15,.1,.28,.3,.3)],[ico(1),8,M(-.05,.78,0,.3,.16,.28)]]),
jelly:()=>merge([[new T.SphereGeometry(1,14,7,0,6.283,0,1.7),2,M(0,.62,0,.42,.38,.42)],...[0,1,2,3,4].map(i=>[cyl(.03,.008,4),6,M(Math.cos(i*1.257)*.22,.2,Math.sin(i*1.257)*.22,1,.75,1)])]),
fish:()=>merge([[sph(10,8),1,M(0,0,0,.14,.24,.46)],[cone(4),3,M(0,0,-.56,.05,.34,.24,Math.PI/2)],[ico(0),4,M(.1,.05,.28,.04)],[ico(0),4,M(-.1,.05,.28,.04)]]),
bird:()=>merge([[sph(8,6),3,M(0,0,0,.09,.09,.3)],[cone(3),3,M(-.36,.0,0,.13,.72,.03,Math.PI/2,0,Math.PI/2).multiply(M()),0],[cone(3),3,M(.36,.0,0,.13,.72,.03,Math.PI/2,0,-Math.PI/2)]].map((e,i)=>i?[e[0],6,e[2]]:e)),
cloud:()=>merge([[ico(2),9,M(0,.3,0,.5,.34,.4)],[ico(2),9,M(.45,.2,.05,.34,.24,.3)],[ico(2),9,M(-.46,.2,-.04,.36,.24,.32)],[ico(2),9,M(.15,.5,-.05,.3,.24,.28)]]),
isle:()=>merge([[cone(9),4,M(0,-.42,0,.52,.84,.52,Math.PI)],[cyl(.56,.5,11),8,M(0,.0,0,1,.1,1)]]),
sail:()=>merge([[sph(12,6),4,M(0,.1,0,.17,.15,.52)],[cyl(.015,.02,5),4,M(0,.6,.02,1,1,1)],[(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,.0,0,0,.95,0,.16,.1,-.5, 0,0,0,.16,.1,-.5,0,.95,0, 0,.05,.05,.1,.1,.42,0,.8,.05, 0,.05,.05,0,.8,.05,.1,.1,.42],3));g.computeVertexNormals();return g})(),1,M(0,.2,0)]]),
planet:()=>merge([[sph(24,18),1,M(0,0,0,.5)],[tor(.09,3,48),2,M(0,0,0,.84,.84,.1,1.25,.2,0)]]),
fan:()=>merge([[new T.CircleGeometry(1,16,0,Math.PI),1,M(0,.1,0,.7,.7,1)],[new T.CircleGeometry(1,16,0,Math.PI),1,M(0,.1,-.01,.7,.7,1,0,Math.PI,0)],[new T.RingGeometry(.62,.7,16,1,0,Math.PI),2,M(0,.1,.012)],[new T.CircleGeometry(.2,14),2,M(0,.45,.012)],[ico(1),4,M(0,.1,0,.05)]]),
minka:()=>merge([[box,0,M(0,.25,0,1,.5,.86)],[sori,1,M(0,.7,0,1.12,.46,1.0)],[box,4,M(0,.93,0,.5,.05,.1)],[box,4,M(0,.02,0,1.08,.05,.94)]]),
pagoda:()=>{const o=[];for(let i=0;i<4;i++){const y=i*.23,s=1-.17*i;o.push([box,0,M(0,y+.08,0,.62*s,.17,.62*s)],[sori,1,M(0,y+.19,0,.78*s,.12,.78*s)])}o.push([cyl(.01,.02,6),2,M(0,1.04,0,1,.3,1)]);return merge(o)},
sakura:()=>merge([[cyl(.05,.1,7),4,M(0,.2,0,1,.42,1,0,0,.12)],[cyl(.03,.05,6),4,M(.14,.45,0,1,.34,1,0,0,-.7)],[ico(2),10,M(-.05,.72,0,.44,.28,.42)],[ico(2),10,M(.34,.62,.08,.3,.2,.28)],[ico(2),10,M(-.36,.56,-.06,.28,.18,.26)]]),
wheel:()=>{const o=[[tor(.018,6,48),7,M(0,.55,0,.5),.55],[tor(.012,6,48),5,M(0,.55,.06,.42),.55],[cyl(.05,.05,10),2,M(0,.55,0,1,.2,1,Math.PI/2)],[box,3,M(-.16,.25,.09,.03,.62,.03,0,0,-.5)],[box,3,M(.16,.25,.09,.03,.62,.03,0,0,.5)]];
 for(let i=0;i<12;i++){const a=i/12*6.283;o.push([box,5,M(Math.cos(a)*.25,.55+Math.sin(a)*.25,0,.5,.008,.008,0,0,a),.55],[ico(1),i%2?7:5,M(Math.cos(a)*.5,.55+Math.sin(a)*.5,0,.045),.55])}return merge(o)},
mill:()=>merge([[cyl(.16,.26,10),0,M(0,.34,0,1,.68,1)],[cone(10),1,M(0,.77,0,.22,.2,.22)],...[0,1,2,3].map(i=>[box,5,M(Math.cos(i*1.571+.4)*.24,.68+Math.sin(i*1.571+.4)*.24,.24,.44,.1,.015,0,0,i*1.571+.4),.68])]),
};
