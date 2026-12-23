import * as T from "three";
import { C, G, U, camera, clamp, col, flush, hemi, scene, studio, sun } from "./kit.js";
import { bowBlade, hill } from "./cast.js";
import { env } from "./shots.js";
import { frameFx, shotAt, still } from "./director.js";
import { BEAT, shake } from "./time.js";

export function stage(canvas, calm = false) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  studio(r);
  scene.add(bowBlade, hill);
  const opt = { samples: 4, type: T.HalfFloatType };
  const A = new T.WebGLRenderTarget(4, 4, opt), B = new T.WebGLRenderTarget(4, 4, opt);
  const flat = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, -10, 10), quad = new T.PlaneGeometry(2, 2);
  const mat = () => new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { map: { value: null }, asp: { value: 1 }, cut: { value: new T.Vector3() }, tr: { value: new T.Vector3() }, k: { value: 1 }, solid: { value: new T.Color() }, mode: { value: 0 } },
    vertexShader: "uniform float asp;uniform vec3 tr;varying vec2 p;void main(){p=vec2(position.x*asp,position.y);float c=cos(tr.z),s=sin(tr.z);vec2 q=mat2(c,s,-s,c)*p+tr.xy;gl_Position=vec4(q.x/asp,q.y,0.,1.);}",
    fragmentShader: "uniform sampler2D map;uniform float asp,k;uniform vec3 cut,solid;uniform int mode;varying vec2 p;void main(){float d=dot(p,vec2(cos(cut.x),sin(cut.x)));float e=min(d-cut.y,cut.z-d);if(mode==1){float a=smoothstep(-.05,.05,e);gl_FragColor=vec4(0.,0.,0.,a*k);return;}if(e<0.)discard;vec3 c=mode==2?solid:texture2D(map,vec2(p.x/asp,p.y)*.5+.5).rgb;c=mix(vec3(.75,.78,.8),c,smoothstep(.004,.009,e));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}",
  });
  const pool = Array.from({ length: 19 }, () => {
    const m = new T.Mesh(quad, mat());
    m.frustumCulled = false;
    flat.add(m);
    return m;
  });
  let W = 16, H = 9, asp = 16 / 9;
  const view = (c, t, quiet) => {
    const f = Math.max(1, c.need ? c.need / (0.3888 * c.z * asp) : (16 / 9 / asp) * 0.62), s = quiet || calm ? [0, 0, 0] : shake(t);
    camera.aspect = asp;
    camera.position.set(c.x + s[0], c.y + s[1], c.z * f);
    camera.up.set(0, 1, 0);
    camera.lookAt(c.tx + s[0] * 0.6, c.ty + s[1] * 0.6, 0);
    camera.rotateZ(c.roll + s[2]);
    camera.updateProjectionMatrix();
    const L = env.light, half = Math.min(26, (c.z / 23.2) * f * 10.5 * Math.max(1, Math.min(asp, 2) / 1.25));
    sun.intensity = L.sun;
    hemi.intensity = L.hemi;
    scene.environmentIntensity = clamp(L.hemi / 0.62, 0.15, 1.1);
    sun.color.copy(col(L.tint));
    sun.target.position.set(c.tx, c.ty, 0);
    sun.position.set(c.tx + L.x, c.ty + L.y, 15);
    Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 60 });
    sun.shadow.camera.updateProjectionMatrix();
  };
  const draw = (fn, t, target, quiet) => {
    G.reset();
    bowBlade.visible = hill.visible = false;
    U.glare.value.set(0, 0, 6, 0);
    const c = fn(t);
    flush();
    view(c, t, quiet);
    r.setRenderTarget(target);
    r.render(scene, camera);
  };
  const compose = (fx, t) => {
    const under = typeof fx.under === "function";
    if (under) draw(fx.under, t, B);
    draw(fx.main, t, A);
    r.setRenderTarget(null);
    pool.forEach((m) => (m.visible = false));
    let i = 0;
    const put = (mode, map, p, k = 1, dx = 0, dy = 0) => {
      const m = pool[i], u = m.material.uniforms;
      m.visible = true;
      m.renderOrder = i++;
      u.mode.value = mode;
      u.map.value = map;
      u.asp.value = asp;
      u.k.value = k;
      u.cut.value.set(p.ang, p.lo, p.hi);
      u.tr.value.set(p.dx + dx, p.dy + dy, p.rot);
    };
    const all = { ang: 0, lo: -99, hi: 99, dx: 0, dy: 0, rot: 0 };
    if (!under) pool[0].material.uniforms.solid.value.copy(col(fx.under));
    put(under ? 0 : 2, B.texture, all);
    for (const p of fx.pieces) put(1, null, p, 0.4, 0.03, -0.045);
    for (const p of fx.pieces) put(0, A.texture, p);
    r.render(flat, cam);
  };
  return {
    renderer: r,
    size(w, h, dpr) {
      W = w;
      H = h;
      asp = w / h;
      r.setPixelRatio(dpr);
      r.setSize(w, h, false);
      const b = r.getDrawingBufferSize(new T.Vector2());
      A.setSize(b.x, b.y);
      B.setSize(b.x, b.y);
    },
    frame(t, idle) {
      if (idle) return draw(still, t, null, true);
      const fx = frameFx(t, asp);
      if (fx) compose(fx, t);
      else draw(shotAt(t / BEAT), t, null);
    },
  };
}
