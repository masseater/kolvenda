import { init, resize, draw, A } from "./main.js";
await init(document.getElementById("c"), "/");
window.shot = (o) => { resize(innerWidth, innerHeight); draw((o.b * 960) / 688); };
window.ready = 1;
import { stage as st3 } from "./main.js"; window.stage3 = () => st3;
