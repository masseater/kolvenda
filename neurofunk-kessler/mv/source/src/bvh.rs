use glam::{Vec3A, vec3a};

#[derive(Clone, Copy)]
pub struct Node {
    lo: [f32; 3],
    first: u32,
    hi: [f32; 3],
    count: u32,
}

#[derive(Clone, Copy)]
pub struct Bb {
    pub lo: Vec3A,
    pub hi: Vec3A,
}
impl Bb {
    pub fn none() -> Self {
        Bb { lo: Vec3A::splat(f32::MAX), hi: Vec3A::splat(f32::MIN) }
    }
    pub fn add(&mut self, p: Vec3A) {
        self.lo = self.lo.min(p);
        self.hi = self.hi.max(p);
    }
    pub fn join(&mut self, b: &Bb) {
        self.lo = self.lo.min(b.lo);
        self.hi = self.hi.max(b.hi);
    }
    fn area(&self) -> f32 {
        let d = (self.hi - self.lo).max(Vec3A::ZERO);
        d.x * d.y + d.y * d.z + d.z * d.x
    }
}

pub struct Bvh {
    pub nodes: Vec<Node>,
    pub order: Vec<u32>,
}

impl Bvh {
    pub fn build(bb: &[Bb], leaf: usize) -> Bvh {
        let mut order: Vec<u32> = (0..bb.len() as u32).collect();
        let mut nodes = Vec::with_capacity(bb.len() * 2 + 2);
        nodes.push(Node { lo: [0.0; 3], first: 0, hi: [0.0; 3], count: 0 });
        if bb.is_empty() {
            nodes[0].lo = [f32::MAX; 3];
            nodes[0].hi = [f32::MIN; 3];
            nodes[0].count = u32::MAX;
            return Bvh { nodes, order };
        }
        let mut stack = vec![(0usize, 0usize, bb.len())];
        while let Some((ni, a, b)) = stack.pop() {
            let mut full = Bb::none();
            let mut cen = Bb::none();
            for &i in &order[a..b] {
                full.join(&bb[i as usize]);
                cen.add((bb[i as usize].lo + bb[i as usize].hi) * 0.5);
            }
            nodes[ni].lo = full.lo.to_array();
            nodes[ni].hi = full.hi.to_array();
            let n = b - a;
            let ext = cen.hi - cen.lo;
            let mut split = None;
            if n > leaf && ext.max_element() > 0.0 {
                const B: usize = 12;
                let mut best = f32::MAX;
                for ax in 0..3 {
                    if ext[ax] <= 0.0 {
                        continue;
                    }
                    let k = B as f32 * 0.9999 / ext[ax];
                    let mut bins = [(Bb::none(), 0usize); B];
                    for &i in &order[a..b] {
                        let q = &bb[i as usize];
                        let c = (q.lo[ax] + q.hi[ax]) * 0.5;
                        let s = (((c - cen.lo[ax]) * k) as usize).min(B - 1);
                        bins[s].0.join(q);
                        bins[s].1 += 1;
                    }
                    let mut right = [(0.0f32, 0usize); B];
                    let mut acc = Bb::none();
                    let mut cnt = 0;
                    for s in (1..B).rev() {
                        acc.join(&bins[s].0);
                        cnt += bins[s].1;
                        right[s] = (acc.area(), cnt);
                    }
                    let mut acc = Bb::none();
                    let mut cnt = 0;
                    for s in 1..B {
                        acc.join(&bins[s - 1].0);
                        cnt += bins[s - 1].1;
                        if cnt == 0 || right[s].1 == 0 {
                            continue;
                        }
                        let c = acc.area() * cnt as f32 + right[s].0 * right[s].1 as f32;
                        if c < best {
                            best = c;
                            split = Some((ax, cen.lo[ax] + s as f32 / k));
                        }
                    }
                }
                if best > full.area() * n as f32 && n <= 16 {
                    split = None;
                }
            }
            let Some((ax, at)) = split else {
                nodes[ni].first = a as u32;
                nodes[ni].count = n as u32;
                continue;
            };
            let mut m = a;
            for i in a..b {
                let q = &bb[order[i] as usize];
                if (q.lo[ax] + q.hi[ax]) * 0.5 < at {
                    order.swap(i, m);
                    m += 1;
                }
            }
            if m == a || m == b {
                m = (a + b) / 2;
            }
            let l = nodes.len();
            nodes.push(nodes[ni]);
            nodes.push(nodes[ni]);
            nodes[ni].first = l as u32;
            nodes[ni].count = 0;
            stack.push((l, a, m));
            stack.push((l + 1, m, b));
        }
        Bvh { nodes, order }
    }

    #[inline]
    pub fn walk(&self, o: Vec3A, inv: Vec3A, tmax: &mut f32, mut f: impl FnMut(u32, &mut f32) -> bool) {
        let mut stack = [(0u32, 0f32); 64];
        let mut sp = 0;
        let hit = |n: &Node, t: f32| -> f32 {
            let a = (vec3a(n.lo[0], n.lo[1], n.lo[2]) - o) * inv;
            let b = (vec3a(n.hi[0], n.hi[1], n.hi[2]) - o) * inv;
            let near = a.min(b).max_element().max(0.0);
            let far = a.max(b).min_element().min(t);
            if near <= far { near } else { f32::MAX }
        };
        if self.nodes[0].count == u32::MAX || hit(&self.nodes[0], *tmax) == f32::MAX {
            return;
        }
        let mut cur = 0u32;
        loop {
            let n = &self.nodes[cur as usize];
            if n.count > 0 {
                for i in n.first..n.first + n.count {
                    if f(i, tmax) {
                        return;
                    }
                }
            } else {
                let (l, r) = (n.first, n.first + 1);
                let (dl, dr) = (hit(&self.nodes[l as usize], *tmax), hit(&self.nodes[r as usize], *tmax));
                let (a, da, b, db) = if dl <= dr { (l, dl, r, dr) } else { (r, dr, l, dl) };
                if db < f32::MAX {
                    stack[sp] = (b, db);
                    sp += 1;
                }
                if da < f32::MAX {
                    cur = a;
                    continue;
                }
            }
            loop {
                if sp == 0 {
                    return;
                }
                sp -= 1;
                if stack[sp].1 < *tmax {
                    cur = stack[sp].0;
                    break;
                }
            }
        }
    }
}
