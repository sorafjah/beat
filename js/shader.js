import * as T from '../lib/three.js';
const v3=()=>Array.from({length:14},()=>new T.Color());
export const U={uT:{value:0},uK:{value:0},uS:{value:0},uRich:{value:.25},uA:{value:v3()},uB:{value:v3()},uO:{value:new T.Vector3()},uR:{value:1e4},
 uSA:{value:new T.Vector3(0,1,0)},uSB:{value:new T.Vector3(0,1,0)},uEA:{value:new T.Vector4()},uEB:{value:new T.Vector4()},uGA:{value:0},uGB:{value:0},uYA:{value:-2.2},uYB:{value:-2.2},
 uCam:{value:new T.Vector3()},uFox:{value:new T.Vector3()},uFog:{value:.0088},uHits:{value:Array.from({length:6},()=>new T.Vector4(0,0,-99,0))},uSec:{value:0},uPx:{value:1},uAct:{value:1}};
export const COMMON=`
uniform float uT,uK,uS,uRich,uR,uFog,uSec,uAct;uniform vec3 uA[14],uB[14],uO,uSA,uSB,uCam,uFox;uniform vec4 uEA,uEB,uHits[6];
float wv(vec2 p){return smoothstep(0.,1.,(uR-distance(p,uO.xz))/9.);}
float wedge(vec2 p){float d=(uR-distance(p,uO.xz));return exp(-pow((d-3.)/4.5,2.))*step(uR,320.);}
#define PAL(i,w) mix(uA[i],uB[i],w)
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float skw(vec3 d){return smoothstep(0.,1.,(uR-30.-max(d.y,0.)*130.)/36.);}
vec3 skyc(vec3 d,float w){float h=max(d.y,0.);vec3 c=mix(PAL(2,w),PAL(1,w),smoothstep(0.,.3,h));c=mix(c,PAL(0,w),smoothstep(.22,.85,h));
 vec3 s=normalize(mix(uSA,uSB,w));float a=max(dot(d,s),0.);c+=PAL(3,w)*(pow(a,6.)*.12+pow(a,40.)*.14);return c;}
float glow(vec2 p){float g=0.;for(int i=0;i<6;i++){float t=uT-uHits[i].z;if(t>=0.&&t<5.){float d=distance(p,uHits[i].xy)-t*15.;g+=uHits[i].w*exp(-d*d*.09)*exp(-t*1.1);}}return g;}
vec3 sat(vec3 c){float l=dot(c,vec3(.25,.6,.15));return mix(vec3(l),c,mix(.22,1.3,smoothstep(0.05,.7,uRich)));}
`;
export const FOG=`vec3 fogit(vec3 c,vec3 wp,float w){vec3 d=wp-uCam;float l=length(d);float f=1.-exp(-pow(l*uFog,1.6));vec3 dd=d/l;dd.y=max(dd.y,0.02);return mix(c,skyc(normalize(dd),w),f);}`;
export const mat=(vs,fs,o={})=>{const{uniforms,...r}=o;return new T.ShaderMaterial({uniforms:{...U,...uniforms},vertexShader:COMMON+vs,fragmentShader:COMMON+FOG+fs,...r})};
