import { useRef, useMemo, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as T from "three";
export const vertex = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy*2.,0.,1.);}`;
const fragment = `
uniform sampler2D dayTex,nightTex,cloudTex,sky,luna;
uniform float t,a,away;
uniform vec2 mouse;
varying vec2 v;
mat2 rot(float b){return mat2(cos(b),sin(b),-sin(b),cos(b));}
vec2 uvOf(vec3 n){return vec2(fract(atan(n.x,n.z)/6.283185+.54+t*.00014),asin(clamp(n.y,-1.,1.))/3.141593+.5);}
float sat(float f){return clamp(f,0.,1.);}
void main(){
vec2 p=(v-.5)*vec2(a,1.);
float intro=exp(-t*.85);
vec2 q=p+mouse*.008;
float r=mix(max(a*1.04,.92),.16,away)-intro*.06;
vec2 center=vec2(0.,-r+mix(-.122,.16,away)-intro*.055);
vec2 d=q-center;
float h=length(d)-r;
vec2 sc=(v-.5)*vec2(clamp(a*.64,.52,.97),.97)+mouse*.008+.5;
vec3 c=texture2D(sky,sc*vec2(1.,.89)).rgb*vec3(.87,.89,1.14)+vec3(.003,.008,.019);
vec2 m=q-vec2(-a*.343,.28)+mouse*.005;
float mr=mix(min(.044,.056*a),.015,away);
if(length(m)<mr){
vec3 mn=vec3(m/mr,sqrt(max(0.,1.-dot(m,m)/mr/mr)));
float light=dot(mn,normalize(vec3(1.,-.43,-.32)));
c=vec3(.022,.032,.049)+texture2D(luna,uvOf(mn)).rgb*(.09+1.35*pow(max(0.,light),.64))*vec3(.85,.9,1.);
}
float sx=mix(a*.22,.41*a,away);
vec2 sun=vec2(sx,center.y+sqrt(max(0.,r*r-sx*sx))+.003+away*.31);
vec2 delta=q-sun;
float sd=length(delta);
float sunlit=exp(-abs(delta.x)*3.);
vec3 blue=vec3(.075,.36,.93);
if(h<0.){
vec3 n=vec3(d/r,sqrt(sat(1.-dot(d,d)/(r*r))));
vec3 axis=n;
axis.yz=rot(.355+away*.5)*axis.yz;
vec2 uv=uvOf(axis);
vec3 day=texture2D(dayTex,uv).rgb;
vec3 night=texture2D(nightTex,uv).rgb;
float cloud=texture2D(cloudTex,vec2(fract(uv.x+.03+t*.00036),uv.y)).r;
float shadow=texture2D(cloudTex,vec2(fract(uv.x+.0306+t*.00036),uv.y+.0007)).r;
vec3 light=normalize(vec3(.49,.235,-.66));
float dotL=dot(n,light);
float diffuse=smoothstep(-.15,.34,dotL);
float water=smoothstep(.01,.17,day.b-day.r);
vec3 ocean=mix(day*vec3(.8,.89,1.1),vec3(.02,.17,.37)+day*.27,water);
float spec=pow(max(0.,dot(normalize(light+vec3(0.,0.,1.)),n)),38.)*water;
vec3 earth=mix(ocean*(1.-shadow*.54)+spec*vec3(1.,.8,.55),vec3(.94,.96,1.),cloud);
float lights=max(0.,night.r-.055);
vec3 dark=vec3(.008,.017,.041)+earth*vec3(.05,.081,.148)+pow(lights,.82)*vec3(2.3,1.35,.50)*(1.-.4*cloud);
c=mix(dark,earth*vec3(.82,.92,1.09)*(.5+diffuse*.58),diffuse);
c+=blue*pow(1.-n.z,4.)*(.5+diffuse*.7)+vec3(.48,.78,1.)*exp(h*190.);
c+=sunlit*vec3(.095,.065,.09)*exp(h*9.);
}else{
c+=blue*(.73*exp(-h*86.)+.27*exp(-h*22.)) + vec3(.65,.85,1.)*exp(-h*360.);
}
vec3 glow=vec3(1.,.48,.18);
c+=glow*(.34*exp(-sd*5.)+.8*exp(-sd*20.)+1.9*exp(-sd*65.));
c+=vec3(1.,.9,.67)*exp(-sd*113.)*4.;
c+=glow*exp(-abs(delta.y+delta.x*.085)*590.)*exp(-abs(delta.x)*7.)*.44;
c+=glow*.043*exp(-abs(length(q+sun*.55)-.054)*140.);
c*=.98-.23*dot(v-.5,v-.5);
gl_FragColor=vec4(c,1.);
}`;
export default function Home({
  leaving,
  ready,
}: {
  leaving: boolean;
  ready: () => void;
}) {
  const low = useRef(
    useThree(
      (s) => s.gl.capabilities.maxTextureSize < 8192 || s.size.width < 760,
    ),
  ).current;
  const [dayTex, nightTex, cloudTex, sky, luna] = useTexture([
    ...(low ? ["day-s", "night-s", "cloud-s"] : ["day", "night", "cloud"]).map(
      (n) => "/img/" + n + ".jpg",
    ),
    "/img/sky.webp",
    "/img/moon.webp",
  ]);
  const u = useMemo(
    () =>
      Object.fromEntries(
        Object.entries({
          dayTex,
          nightTex,
          cloudTex,
          sky,
          luna,
          t: 0,
          a: 1,
          away: 0,
          mouse: new T.Vector2(),
        }).map(([k, value]) => [k, { value }]),
      ),
    [dayTex, nightTex, cloudTex, sky, luna],
  );
  const elapsed = useRef(0),
    mat = useRef<T.ShaderMaterial>(null!);
  useEffect(() => {
    ready();
  }, []);
  useFrame(({ size, pointer }, dt) => {
    const u = mat.current.uniforms;
    u.a.value = size.width / size.height;
    u.t.value += Math.min(dt, 0.06);
    u.mouse.value.lerp(pointer, 0.04);
    elapsed.current = T.MathUtils.clamp(
      elapsed.current + (leaving ? 1 : -1) * dt * 0.78,
      0,
      1,
    );
    u.away.value = T.MathUtils.smootherstep(elapsed.current, 0, 1);
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={u}
      />
    </mesh>
  );
}
