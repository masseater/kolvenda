import * as T from "../lib/three.js";
import { scene, begin, end, build, envScene, world } from "./props.js";
import { camera, S } from "./film.js";
import { makePost } from "./post.js";
import { setAniso } from "./tex.js";
export let R, post;
export const V = { w: 1280, h: 720 };
export function init(cv, tier) {
  R = new T.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  R.outputColorSpace = T.LinearSRGBColorSpace;
  R.toneMapping = T.NoToneMapping;
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFShadowMap;
  R.setClearColor("#3d0715", 1);
  R.info.autoReset = false;
  setAniso(R.capabilities.getMaxAnisotropy());
  build(tier);
  const pm = new T.PMREMGenerator(R), es = envScene();
  scene.environment = pm.fromScene(es, 0.03).texture;
  post = makePost(R, tier);
  world.quadU.tex.value = post.B.texture;
}
export function resize(w, h, px) {
  const k = Math.min(1, px / Math.max(w, h));
  V.w = Math.round(w * k);
  V.h = Math.round(h * k);
  R.setPixelRatio(1);
  R.setSize(V.w, V.h, false);
  post.size(V.w, V.h);
  world.quadU.res.value.set(V.w, V.h);
  S.aspect = V.w / V.h;
}
export function shoot(f, to = post.A) {
  begin();
  f();
  end();
  R.setRenderTarget(to);
  R.clear();
  R.render(scene, camera);
}
