"use client";
import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
uniform vec2 res;uniform float t;uniform float rip;uniform float mode;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
// Vệt nắng dưới đáy nước: sống của nhiễu đã bẻ cong
float caustic(vec2 p,float s){
 vec2 q=p+.55*vec2(fbm(p+s*.16),fbm(p+vec2(5.2,1.3)-s*.13));
 float a=1.-abs(2.*n(q*2.1+s*.10)-1.);
 float b=1.-abs(2.*n(q*3.3-s*.12+7.)-1.);
 return pow(a,9.)*.75+pow(b,11.)*.55;}
void main(){
 vec2 uv=gl_FragCoord.xy/res;
 vec2 p=gl_FragCoord.xy/min(res.x,res.y);
 vec2 c=.5*res/min(res.x,res.y);
 float d=length(p-c);
 float w=exp(-rip*1.5)*sin(d*34.-rip*13.)*smoothstep(rip*.62+.08,rip*.62-.12,d);
 p+=normalize(p-c+1e-4)*w*.035;
 vec3 sand=vec3(.945,.925,.905),teal=vec3(.004,.584,.686),deep=vec3(0.,.44,.55),sky=vec3(.404,.827,.941);
 vec3 col;
 if(mode<.5){
  // Bờ biển nhìn từ trên cao
  float tide=.10*sin(t*.32);
  float s=(uv.x*.95+uv.y*.62)-.62-tide+(fbm(p*2.2+t*.03)-.5)*.34;
  float wet=smoothstep(-.13,-.06,s);
  col=mix(sand,sand*vec3(.885,.855,.83),wet);
  vec3 sea=mix(vec3(.62,.90,.93),sky,smoothstep(.0,.16,s));
  sea=mix(sea,teal,smoothstep(.10,.46,s));sea=mix(sea,deep,smoothstep(.45,.95,s));
  sea+=caustic(p*2.6,t)*.16*smoothstep(.02,.3,s);
  col=mix(col,sea,smoothstep(-.012,.02,s));
  // Bọt biển: lớp dày ở mép, phía sau là mạng bọt mảnh như ren
  vec2 q=p*7.+1.6*vec2(fbm(p*4.+t*.05),fbm(p*4.+9.-t*.04));
  float web=pow(1.-abs(2.*n(q)-1.),7.)+.7*pow(1.-abs(2.*n(q*2.1+3.)-1.),8.);
  float grain=fbm(p*34.+t*.05);
  float edge=smoothstep(-.014,.0,s)*(1.-smoothstep(.015,.075+.05*grain,s));
  float trail=smoothstep(.02,.07,s)*(1.-smoothstep(.12,.34,s));
  float swell=exp(-pow((s-.5-.03*sin(t*.4))*16.,2.))*.6;
  col=mix(col,vec3(1.),clamp(edge*(.7+.5*grain)+web*(trail*.85+swell)*(.55+.7*grain),0.,1.));
  col-=(h(gl_FragCoord.xy)-.5)*.035*(1.-smoothstep(-.02,.0,s));
 }else{
  // Nước nông trong veo, xanh dần về một góc
  float g=smoothstep(.12,1.02,(1.-uv.x)*.62+(1.-uv.y)*.72+(fbm(p*1.6+t*.03)-.5)*.5);
  col=mix(vec3(.93,.955,.94),sky,smoothstep(.05,.62,g));
  col=mix(col,teal,smoothstep(.45,1.,g));
  float k=caustic(p*2.3,t);
  col+=k*mix(.20,.36,g);
  col-=(1.-smoothstep(0.,.5,k))*.035;
 }
 col+=w*.16;
 gl_FragColor=vec4(col,1.);}`;

/** Mặt nước vẽ trực tiếp bằng WebGL, gợn sóng mỗi khi trang phát tiếng nói. */
export function Water({ mode }: { mode: "shore" | "pool" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!gl) return; // Nền CSS thay thế vẫn hiển thị
    const program = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const [uRes, uT, uRip, uMode] = [u("res"), u("t"), u("rip"), u("mode")];
    gl.uniform1f(uMode, mode === "shore" ? 0 : 1);

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let visible = false;
    let touched = -1e6;

    const draw = (now: number) => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, still.matches ? 4 : now / 1000 + 4);
      gl.uniform1f(uRip, still.matches ? 99 : Math.min((now - touched) / 1000, 99));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 30) return; // ~30 khung hình/giây là đủ cho mặt nước
      last = now;
      draw(now);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (still.matches) draw(0);
      else frame = requestAnimationFrame(loop);
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(performance.now());
    });
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    const onRipple = () => (touched = performance.now());
    size.observe(canvas);
    seen.observe(canvas);
    still.addEventListener("change", update);
    window.addEventListener("water:ripple", onRipple);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      still.removeEventListener("change", update);
      window.removeEventListener("water:ripple", onRipple);
    };
  }, [mode]);

  return <canvas ref={ref} className={`water water-${mode}`} aria-hidden="true" />;
}
