import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import '../styles/tunnel.css';

// A tunnel of real screenshots: screen position -> angle and log(distance) -> tile in a 4x4 atlas (public/img/atlas.webp).
// Scrolling and dragging push you through it; otherwise it drifts.
const vs = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const fs = `#version 300 es
precision highp float;
uniform vec2 r;uniform float d,t,n;uniform vec3 bg,ink;uniform sampler2D a;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
  vec2 q=(gl_FragCoord.xy-.5*r)/max(r.x,r.y)*2.;
  float l=length(q),k=n/6.28318*1.6;
  float an=atan(q.x,q.y)+t;
  vec2 g=vec2(an/6.28318*n,log(max(l,1e-4))*k-d);
  vec2 c=floor(g),f=g-c;c.x=mod(c.x,n);
  // gradients from geometry, so there is no seam where the angle wraps
  float s=2./max(r.x,r.y)/max(l,1e-4);vec2 w=vec2(s*n/6.28318,s*k);
  float pick=mod(c.x+c.y,2.);
  float id=floor(h(c+vec2(3.,mod(c.y,97.)))*15.99);
  vec2 m=vec2(mod(id,4.),floor(id/4.)),uv=(m+clamp(vec2(f.x,1.-f.y),.006,.994))/4.;
  vec3 tile=textureGrad(a,uv,vec2(w.x/4.,0.),vec2(0.,w.y/4.)).rgb;
  vec3 col=mix(tile,bg,step(.5,pick));
  vec2 e=min(f,1.-f)/w;float line=1.-smoothstep(.4,1.4,min(e.x,e.y));
  col=mix(col,ink,line*.55);
  col=mix(bg,col,smoothstep(.035,.1,l));
  o=vec4(col,1.);
}`;
const rgb = s => s.match(/[\d.]+/g).slice(0, 3).map(v => v / 255);
export default function Tunnel() {
  const ref = useRef(null), calm = useReducedMotion(), [flat, setFlat] = useState(false);
  useEffect(() => {
    const cv = ref.current, gl = cv?.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) { setFlat(true); return; }
    const pr = gl.createProgram();
    for (const [k, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(pr, x); }
    gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { setFlat(true); return; }
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['r', 'd', 't', 'n', 'bg', 'ink'].map(k => [k, gl.getUniformLocation(pr, k)]));
    let raf = 0, near = false, ready = false, last = 0, depth = 0, turn = 0, v = 0, w = 0, grab = null, sy = scrollY, paint = null;
    const colours = () => { const c = getComputedStyle(document.body); paint = [rgb(c.backgroundColor), rgb(c.color)]; };
    const draw = now => {
      raf = 0; if (!ready) return;
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      if (!grab && !calm) { depth += dt * .28; turn += dt * .03; }
      depth += v; turn += w; v *= .92; w *= .92;
      gl.uniform2f(u.r, cv.width, cv.height); gl.uniform1f(u.d, depth % 970); gl.uniform1f(u.t, turn); gl.uniform1f(u.n, innerWidth < 768 ? 6 : 10);
      gl.uniform3fv(u.bg, paint[0]); gl.uniform3fv(u.ink, paint[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (near && !document.hidden && (!calm || Math.abs(v) + Math.abs(w) > 1e-4)) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf && near) raf = requestAnimationFrame(draw); };
    const load = () => {
      const im = new Image(); im.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LOD, 5);
        const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8);
        ready = true; kick();
      }; im.onerror = () => setFlat(true); im.src = 'img/atlas.webp';
    };
    colours();
    const size = new ResizeObserver(() => { const q = Math.min(devicePixelRatio, 1.5); cv.width = Math.max(1, cv.clientWidth * q); cv.height = Math.max(1, cv.clientHeight * q); gl.viewport(0, 0, cv.width, cv.height); kick(); });
    let asked = false;
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) { if (!asked) { asked = true; load(); } sy = scrollY; kick(); } }, { rootMargin: '300px' });
    const theme = new MutationObserver(() => { colours(); kick(); }); theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const scroll = () => { if (near && !calm) v += (scrollY - sy) * .00016; sy = scrollY; };
    const down = e => { grab = [e.clientX, e.clientY]; if (e.pointerType === 'mouse') cv.setPointerCapture(e.pointerId); };
    const move = e => { if (!grab) return; w -= (e.clientX - grab[0]) * .00035; if (e.pointerType === 'mouse') v += (e.clientY - grab[1]) * .0007; grab = [e.clientX, e.clientY]; kick(); };
    const up = () => { grab = null; };
    const key = e => { const k = { ArrowUp: [.03, 0], ArrowDown: [-.03, 0], ArrowLeft: [0, .02], ArrowRight: [0, -.02] }[e.key]; if (k) { e.preventDefault(); v += k[0]; w += k[1]; kick(); } };
    size.observe(cv); io.observe(cv); addEventListener('scroll', scroll, { passive: true }); document.addEventListener('visibilitychange', kick);
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('keydown', key); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    return () => { cancelAnimationFrame(raf); near = false; [size, io, theme].forEach(x => x.disconnect()); removeEventListener('scroll', scroll); document.removeEventListener('visibilitychange', kick); cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', move); cv.removeEventListener('keydown', key); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  }, [calm]);
  return <section className="block tun" id="tunnel"><div className="in"><h2>Fall through the work</h2><p className="lede">{flat ? 'Screens from sites I have built.' : 'Screens from sites I have built. Drag to spin.'}</p></div>
    {flat ? <div className="tflat" aria-hidden="true">{['busters', 'norabel', 'bakery', 'sedolina', 'valiant', 'playground', 'solace', 'bnp/3'].map(n => <img key={n} src={`img/${n}.webp`} width="460" height="287" alt="" loading="lazy" />)}</div>
      : <canvas ref={ref} tabIndex={0} role="img" aria-label="A tunnel made of screenshots of the live sites. Arrow keys move through it." data-cursor="Drag" />}
  </section>;
}
