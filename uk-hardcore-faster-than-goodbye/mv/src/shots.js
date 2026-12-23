import { A as A1 } from "./shots1.js";
import { A as A2 } from "./shots2.js";
import { A as A3 } from "./shots3.js";
import { A as A4 } from "./shots4.js";
export const A = [...A1, ...A2, ...A3, ...A4].sort((x, y) => x[0] - y[0]);
