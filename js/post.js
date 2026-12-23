// 光のにじみ（ブルーム）。重い端末では自動で軽くする
import * as T from '../lib/three.js';
const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post{
 constructor(r){this.r=r;this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.s=new T.Scene();this.s.add(this.q);const hf=r.extensions.has('EXT_color_buffer_float')||r.extensions.has('EXT_color_buffer_half_float');this.type=hf?T.HalfFloatType:T.UnsignedByteType;
  const m=(f,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false});const t=()=>({value:null});
  this.down=m(`uniform sampler2D a;uniform vec2 px;uniform float th;void main(){vec3 c=(texture2D(a,v+px*vec2(-1.,-1.)).rgb+texture2D(a,v+px*vec2(1.,-1.)).rgb+texture2D(a,v+px*vec2(-1.,1.)).rgb+texture2D(a,v+px).rgb)*.25;c=min(c,vec3(4.));float l=max(c.r,max(c.g,c.b));c*=th>0.?smoothstep(th,th+.55,l):1.;gl_FragColor=vec4(c,1.);}`,{a:t(),px:{value:new T.Vector2()},th:{value:0}});
  this.up=m(`uniform sampler2D a,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(a,v).rgb*.28;for(int i=0;i<8;i++){float t=float(i)*.785;c+=texture2D(a,v+vec2(cos(t),sin(t))*px*1.6).rgb*.09;}gl_FragColor=vec4(texture2D(b,v).rgb*k+c,1.);}`,{a:t(),b:t(),px:{value:new T.Vector2()},k:{value:1}});
  this.out=m(`uniform sampler2D a,b;uniform float bl,fl,vg,ab;vec3 tm(vec3 x){x*=.92;return clamp(x*(1.+x*.16)/(1.+x*.36),0.,1.);}void main(){vec2 d=v-.5;vec3 c=ab>0.?vec3(texture2D(a,v+d*ab).r,texture2D(a,v).g,texture2D(a,v-d*ab).b):texture2D(a,v).rgb;c+=texture2D(b,v).rgb*bl;c+=vec3(1.,.93,.74)*fl*(1.9-1.5*length(d));c*=1.-vg*smoothstep(.25,.85,length(d));c=tm(c)*1.12;c=min(c,1.);c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}`,{a:t(),b:t(),bl:{value:.5},fl:{value:0},vg:{value:.32},ab:{value:0}});
  this.bloom=true}
 size(w,h){for(const t of this.t??[])t.dispose();const mk=(w,h,d)=>new T.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),{type:this.type,depthBuffer:d,minFilter:T.LinearFilter,magFilter:T.LinearFilter,samples:d&&w*h<1.6e6?2:0});this.main=mk(w,h,true);this.d=[4,8,16,32].map(k=>mk(w/k,h/k,false));this.u=[4,8,16].map(k=>mk(w/k,h/k,false));this.t=[this.main,...this.d,...this.u]}
 pass(m,t){this.q.material=m;this.r.setRenderTarget(t);this.r.render(this.s,this.cam)}
 render(scene,cam,o){const r=this.r;r.setRenderTarget(this.main);r.render(scene,cam);const D=this.d,Q=this.u;
  if(this.bloom){let src=this.main;D.forEach((t,i)=>{this.down.uniforms.a.value=src.texture;this.down.uniforms.px.value.set(.5/src.width*(i?1:2),.5/src.height*(i?1:2));this.down.uniforms.th.value=i?0:.95;this.pass(this.down,t);src=t});
   for(let i=2;i>=0;i--){this.up.uniforms.a.value=src.texture;this.up.uniforms.b.value=D[i].texture;this.up.uniforms.px.value.set(1/src.width,1/src.height);this.pass(this.up,Q[i]);src=Q[i]}this.out.uniforms.b.value=src.texture}
  const u=this.out.uniforms;u.a.value=this.main.texture;u.bl.value=this.bloom?.22+(o.bloom||0):0;u.fl.value=o.flash||0;u.ab.value=o.ab||0;this.pass(this.out,null)}
}
