import * as THREE from "three";

// Draw directly at the dither resolution so motion changes the tone, never the grid.
const fragmentShader = `
 uniform float clock;
 uniform vec2 shift;
 uniform vec2 size;
 float bayer(vec2 pixel) {
   float threshold=0.;
   for(int i=0;i<3;i++){
     vec2 bit=mod(pixel,2.);
     threshold=threshold*4.+2.*abs(bit.x-bit.y)+bit.y;
     pixel=floor(pixel*.5);
   }
   return (threshold+.5)/64.;
 }
 float field(vec2 p, float t){
   float u=p.x*4.7 + .65*sin(p.y*5.2-t*.3)+t*.24;
   float v=p.y*7.5 + 1.1*sin(u*.88+t*.28)+.32*sin(2.4*u-p.y*3.+t*.5);
   float f=sin(v+.42*sin(2.3*v-u+t*.31))*.55+.24*cos(u*1.3+v*.7)+.19*sin(v*2.8+u*.38-t*.45);
   return pow(max(0.,1.-abs(f-.25)),2.7);
 }
 void main(){
   vec2 uv=gl_FragCoord.xy/size;
   vec2 p=uv-.5;
   float edge=smoothstep(.035,.28,abs(p.y+.028)+.2*p.x*p.x);
   float fade=1.-smoothstep(.29,.495,abs(p.y));
   float f=field(p*vec2(1.45,1.)+shift,clock);
   float tone=(f*.78+.028)*fade*(.035+.965*edge);
   float value=smoothstep(bayer(floor(gl_FragCoord.xy))-.024,bayer(floor(gl_FragCoord.xy))+.024,tone);
   gl_FragColor=vec4(vec3(.035+.73*value*fade*(.45+.55*edge)),1.);
 }`;
export function mount(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!context || !host.isConnected) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context });
  const scene = new THREE.Scene(),
    camera = new THREE.Camera();
  const uniforms = {
    size: { value: new THREE.Vector2() },
    clock: { value: 0 },
    shift: { value: new THREE.Vector2() },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  host.append(canvas);
  const target = new THREE.Vector2();
  let frame = 0,
    last = 0,
    visible = false,
    slow = 0,
    scale = 1;
  function resize() {
    const step = (host.offsetWidth < 680 ? 1.5 : 2) / scale;
    const width = Math.round(host.offsetWidth / step),
      height = Math.round(host.offsetHeight / step);
    renderer.setSize(width, height, false);
    uniforms.size.value.set(width, height);
  }
  const aim = (e: PointerEvent) =>
    target.set(
      (e.clientX / innerWidth - 0.5) * 0.04,
      (0.5 - e.clientY / innerHeight) * 0.04,
    );
  function draw(t: number) {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(80, t - last);
    if (dt < 1000 / 48) return;
    if (dt > 56 && ++slow > 25 && scale > 0.76) {
      scale *= 0.8;
      resize();
      slow = 0;
    }
    last = t;
    uniforms.shift.value.lerp(target, 1 - Math.exp(-dt * 0.004));
    uniforms.clock.value += dt * 0.00025;
    renderer.render(scene, camera);
    host.classList.add("ready");
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  observer.observe(host);
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", aim);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", aim);
    document.removeEventListener("visibilitychange", refresh);
    mesh.geometry.dispose();
    material.dispose();
    renderer.dispose();
    canvas.remove();
    host.classList.remove("ready");
  };
}
