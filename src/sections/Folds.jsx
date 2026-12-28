import { useEffect, useRef } from 'react';

// Slow folds of light in the picked site's colours, drawn on the GPU at low resolution.
// Dark folds always move away from the text colour, so the hero text stays readable.
const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const fs = `precision highp float;
uniform vec2 r,o;uniform float t,w;uniform vec3 g0,s0,h0,g1,s1,h1;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 u=gl_FragCoord.xy/r.y;float a=t*.09;
  vec2 q=vec2(n(u*1.3+a),n(u*1.3+7.-a));
  float d=u.x*1.5-u.y*2.4+q.x*2.6;
  float f=.5+.5*sin(d*2.3+q.y*3.+a*2.);
  float k=.5+.5*sin(d*4.1-q.x*4.-a*1.4+1.7);
  float dark=smoothstep(.25,1.,f)*.62+k*.12,light=smoothstep(.72,1.,1.-f)*smoothstep(.2,.9,k)*.24;
  float in1=step(distance(gl_FragCoord.xy,o),w);
  vec3 g=mix(g0,g1,in1),s=mix(s0,s1,in1),h=mix(h0,h1,in1);
  vec3 c=mix(mix(g,s,dark),h,light);
  gl_FragColor=vec4(c+(hash(gl_FragCoord.xy+t)-.5)/90.,1.);
}`;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const tones = ([ground, on, btn]) => {
  const g = rgb(ground), away = rgb(on).reduce((a, b) => a + b) > 1.5 ? 0 : 1;
  return [g, g.map(c => c + (away - c) * .72), rgb(btn)];
};

export default function Folds({ skin, from, calm }) {
  const ref = useRef(null), api = useRef(null);
  useEffect(() => {
    const cv = ref.current, gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) { cv.classList.add('flat'); return; }
    const pr = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); }
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.classList.add('flat'); return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr); gl.useProgram(pr);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['r', 'o', 't', 'w', 'g0', 's0', 'h0', 'g1', 's1', 'h1'].map(k => [k, gl.getUniformLocation(pr, k)]));
    const S = .5; let raf = 0, seen = true, wipeAt = 0, origin = [0, 0], a = tones(skin), b = a;
    const draw = now => {
      const p = wipeAt ? Math.min(1, (now - wipeAt) / 1000) : 1, e = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      gl.uniform2f(u.r, cv.width, cv.height); gl.uniform1f(u.t, calm ? 12 : 12 + now / 1000);
      gl.uniform2f(u.o, origin[0] * S, cv.height - origin[1] * S);
      gl.uniform1f(u.w, p === 1 ? 1e5 : e * Math.hypot(cv.width, cv.height));
      [a, b].forEach((c, i) => ['g', 's', 'h'].forEach((k, j) => gl.uniform3fv(u[k + i], c[j])));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = seen && !document.hidden && !calm ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const size = new ResizeObserver(() => { cv.width = Math.max(1, cv.clientWidth * S); cv.height = Math.max(1, cv.clientHeight * S); gl.viewport(0, 0, cv.width, cv.height); kick(); });
    const view = new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) kick(); });
    size.observe(cv); view.observe(cv); document.addEventListener('visibilitychange', kick);
    api.current = (next, at) => { a = b; b = tones(next); origin = at || [0, 0]; wipeAt = calm ? 0 : performance.now(); kick(); };
    return () => { cancelAnimationFrame(raf); raf = -1; size.disconnect(); view.disconnect(); document.removeEventListener('visibilitychange', kick); api.current = null; };
  }, [calm]);
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } api.current?.(skin, from); }, [skin]);
  return <canvas ref={ref} className="folds" aria-hidden="true" style={{ '--fold': tones(skin)[1][0] < rgb(skin[0])[0] ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.5)' }} />;
}
