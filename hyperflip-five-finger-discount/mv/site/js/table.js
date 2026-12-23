export const FLOW = [];
export const shot = (bar, step, f, bg = null) => FLOW.push({ a: bar * 16 + step, f, bg });
export const each = (bar, steps, f, bg = null) => steps.forEach((s, i) => shot(bar, s, (k) => f(k, i), bg));
