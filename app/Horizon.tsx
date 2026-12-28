import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as T from "three";
import { useRef, useMemo } from "react";
import { vertex } from "./Home";
import { World } from "./types";
const horizon = `
varying vec2 v;
uniform float t,a,z,pass;
uniform sampler2D tex;
uniform vec2 m;
float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float turbulent(vec2 p){
 float f=0.;for(int i=0;i<5;i++){f+=noise(p)*exp2(float(-i));p=p*2.07+2.2;}return f;}
vec3 disk(float r,float ang,float side){
float dop=clamp(1.-side*.56,.36,1.57);
float spin=t/sqrt(max(.2,r*r*r))*.75;
float f=turbulent(vec2(log(r)*55.,sin(ang-spin)*1.8+cos(ang-spin)*.7));
float b=pow(f,2.)*smoothstep(.96,1.23,r)*exp(-max(r-1.35,0.)*1.12);
return mix(vec3(1.,.225,.06),vec3(1.,.77,.44),clamp((b*.4+.16)*dop,0.,1.))*b*dop*1.85;}
void main(){
vec2 p=(v-.5)*vec2(a,1.);
float intro=1.-pow(max(0.,1.-t*.38),3.);
float radius=min(1.,a)*(.168+z*.155)*(.02+.98*intro)*(1.+pow(pass*.37,3.));
vec2 q=(p-.012*m)/radius;
q=mat2(.993,-.118,.118,.993)*q;
float r=max(length(q),.0001);
float ang=atan(q.y,q.x);
float bend=1./max(.08,r-1.);
vec2 lensed=.5+q*radius*(1.-.8/r/r)*.86;
lensed+=normalize(q)*.034*log(1.+bend);
vec3 sky=texture2D(tex,fract(lensed)).rgb;
float vertical=.16+m.y*.07;
float y=q.y/(vertical+.025);
float rd=length(vec2(q.x,y));
float ring=abs(r-1.);
vec3 c=sky*(.56+.44*smoothstep(1.,2.,r));
float dist=abs(q.y)-sqrt(max(0.,1.-q.x*q.x*.79))*(q.y>0.?1.06:.94);
float outer=1.+max(0.,dist)*2.6;
float curved=1.+(r-1.)*(q.y>0.?2.9:7.);
vec3 behind=disk(max(1.,curved),ang,q.x/r);
c+=behind*smoothstep(0.,.4,abs(q.y))*exp(-ring*1.6);
c+=vec3(1.,.41,.11)*(.29*exp(-ring*4.)+.35*exp(-abs(q.y)*2.9-.5*abs(q.x)));
c*=smoothstep(.985,1.,r);
c+=vec3(1.,.68,.38)*(.9*exp(-ring*95.)+.28*exp(-ring*20.));
float front=(1.-smoothstep(-.24,.08,q.y))+smoothstep(1.,1.3,abs(q.x))*smoothstep(-.24,.08,q.y);
float source=length(vec2(q.x,y-.88));
float rd2=max(.03,source);
c+=front*disk(rd2,atan(y-.88,q.x),q.x/rd2)*(1.-smoothstep(2.,5.,rd2));
c+=vec3(1.,.4,.12)*.13*exp(-abs(q.y+.1)*7.-abs(q.x)*.47);
c=1.-exp(-c);
if(pass>3.3){
 float w=pass-3.3;
 float x=length(p);vec2 uv=vec2(ang*3.,1./(.02+x)+t*4.);
 float cloud=turbulent(uv*vec2(3.,.2));
 vec3 tunnel=(.56+.44*cos(vec3(4.,2.,0.)+cloud*2.+w))*pow(cloud,3.)*smoothstep(.01,.4,x);
 c=mix(c,tunnel,smoothstep(0.,1.,w))*(1.-smoothstep(4.5,6.,w));}
float zoom=pow(1.-smoothstep(0.,2.45,t),2.);
if(zoom>.001){
 vec2 stars=p*zoom;
 float arm=sin(log(.004+length(stars))*7.-atan(stars.y,stars.x)*3.);
 float gas=turbulent(stars*37.)*.65;
 vec3 galaxy=(.24+.76*pow(max(0.,arm),3.))*pow(gas,2.)*vec3(.43,.52,.96)+texture2D(tex,.5+stars*.56).rgb;
 c=mix(c,galaxy,smoothstep(.002,.22,zoom));
}
gl_FragColor=vec4(c,1.);}
`;
export default function Horizon({ depth, trip }: World) {
  const tex = useTexture("/img/sky.webp");
  const mat = useRef<T.ShaderMaterial>(null!);
  useFrame(({ size, pointer }, dt) => {
    const u = mat.current.uniforms;
    u.a.value = size.width / size.height;
    u.t.value += dt;
    u.pass.value = trip ? u.pass.value + Math.min(dt, 0.1) : 0;
    if (trip)
      document.documentElement.dataset.tripTime = u.pass.value.toFixed(1);
    u.m.value.lerp(pointer, 0.04);
    u.z.value = T.MathUtils.damp(u.z.value, depth, 3, dt);
  });
  const uniforms = useMemo(
    () => ({
      tex: { value: tex },
      a: { value: 1 },
      m: { value: new T.Vector2() },
      z: { value: 0 },
      pass: { value: 0 },
      t: { value: 0 },
    }),
    [tex],
  );
  return (
    <mesh frustumCulled={false}>
      <planeGeometry />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={horizon}
        uniforms={uniforms}
      />
    </mesh>
  );
}
