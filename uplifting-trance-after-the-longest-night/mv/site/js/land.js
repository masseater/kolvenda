import { program, bind, texture, target, quadVS, full, mesh } from "./gl.js";

export const TILE = 16384;
const NOISE = `
uvec2 pcg(uvec2 v){v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;return v;}
vec2 h2(ivec2 p,int per,uint s){p=((p%per)+per)%per;return vec2(pcg(uvec2(p)+s*uvec2(7919u,104729u)))/4294967295.*2.-1.;}
vec3 gn(vec2 p,int per,uint s){
ivec2 i=ivec2(floor(p));vec2 f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
vec2 a=h2(i,per,s),b=h2(i+ivec2(1,0),per,s),c=h2(i+ivec2(0,1),per,s),d=h2(i+ivec2(1,1),per,s);
float va=dot(a,f),vb=dot(b,f-vec2(1,0)),vc=dot(c,f-vec2(0,1)),vd=dot(d,f-vec2(1,1));
return vec3(va+u.x*(vb-va)+u.y*(vc-va)+u.x*u.y*(va-vb-vc+vd),a+u.x*(b-a)+u.y*(c-a)+u.x*u.y*(a-b-c+d)+du*(u.yx*(va-vb-vc+vd)+vec2(vb,vc)-va));}
`;

const LAND = `in vec2 uv;out vec4 o;uniform float cell;
float raw(ivec2 p){ivec2 n=textureSize(prev,0);p=(p%n+n)%n;vec3 c=texelFetch(prev,p,0).rgb;return (floor(c.r*255.+.5)*256.+floor(c.g*255.+.5))/4.-64.;}

void main(){ivec2 p=ivec2(gl_FragCoord.xy);
float a=raw(p+ivec2(-1,-1)),b=raw(p+ivec2(0,-1)),c=raw(p+ivec2(1,-1)),d=raw(p+ivec2(-1,0)),e=raw(p),f=raw(p+ivec2(1,0)),g=raw(p+ivec2(-1,1)),h=raw(p+ivec2(0,1)),i=raw(p+ivec2(1,1));
o=vec4(e,(c+2.*f+i-a-2.*d-g)/(8.*cell),(g+2.*h+i-a-2.*b-c)/(8.*cell),0.);}`;

const CLOUD = `in vec2 uv;out vec4 o;${NOISE}
float cell(vec2 p,int per,uint s){ivec2 i=ivec2(floor(p));vec2 f=fract(p);float d=9.;
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 g=vec2(x,y),q=g+h2(i+ivec2(x,y),per,s)*.4+.5-f;d=min(d,dot(q,q));}
return 1.-clamp(sqrt(d)*1.05,0.,1.);}
float dome(vec2 p,int per,uint s){float d=cell(p,per,s);d=1.-d;return max(0.,1.-d*d*1.15);}
vec2 shape(vec2 p){
vec2 q=p+.016*vec2(gn(p*7.,7,61u).x,gn(p*7.,7,67u).x);
float big=smoothstep(-.55,.6,gn(p*3.,3,71u).x+.5*gn(p*7.,7,73u).x);
float a=dome(q*8.,8,1u);vec2 r=q+.006*vec2(gn(p*24.,24,81u).x,gn(p*24.,24,83u).x);
float b=dome(r*21.,21,2u),c=dome(r*52.,52,3u),d=dome(r*118.,118,4u);
a*=a;b*=sqrt(b)*b;c*=c;
return vec2((a*.58+b*.27+c*.11+d*.04)*mix(.5,1.15,big),a*.44+b*.30+c*.17+d*.09);}
void main(){float s=1./float(textureSize(prev,0).x);vec2 h=shape(uv);
o=vec4(h.x,(shape(uv+vec2(s,0)).x-shape(uv-vec2(s,0)).x)/(2.*s),(shape(uv+vec2(0,s)).x-shape(uv-vec2(0,s)).x)/(2.*s),h.y);}`;

const GRAIN = `in vec2 uv;out vec4 o;${NOISE}
float n(vec2 p,ivec2 per,uint s){ivec2 i=ivec2(floor(p));vec2 f=fract(p);f=f*f*(3.-2.*f);
#define H(a,b) (h2(((i+ivec2(a,b))%per+per)%per,65536,s).x*.5+.5)
return mix(mix(H(0,0),H(1,0),f.x),mix(H(0,1),H(1,1),f.x),f.y);}
void main(){vec2 p=uv;
float w=n(p*vec2(3,5),ivec2(3,5),1u)*.10+n(p*vec2(7,13),ivec2(7,13),2u)*.028;
float ring=.5+.5*sin((p.y*17.+w*22.)*6.2831853);ring=pow(ring,2.2);
float fine=n(vec2(p.x*9.,p.y*420.+w*60.),ivec2(9,420),3u)*.55+n(vec2(p.x*26.,p.y*210.),ivec2(26,210),4u)*.45;
float wood=clamp(ring*.55+fine*.62-.1,0.,1.);
float fib=0.;for(int k=0;k<3;k++){float a=float(k)*1.1+.35;vec2 d=vec2(cos(a),sin(a));ivec2 q=ivec2(round(d*4.));vec2 r=vec2(dot(p,vec2(q)),dot(p,vec2(-q.y,q.x)));fib=max(fib,pow(n(r*vec2(8.,46.),ivec2(1024),uint(11+k)),9.));}
float paper=n(p*300.,ivec2(300),21u)*.35+n(p*130.,ivec2(130),22u)*.3+n(p*41.,ivec2(41),23u)*.35;
float blot=n(p*16.,ivec2(16),31u)*.42+n(p*48.,ivec2(48),32u)*.3+n(p*190.,ivec2(190),33u)*.28;
o=vec4(wood,clamp(paper*.8+fib*.9,0.,1.),blot,h2(ivec2(gl_FragCoord.xy),1024,51u).x*.5+.5);}`;

const CELLS = `in vec2 uv;out vec4 o;
float h(vec2 p){p=fract(p*vec2(.1031,.1103)+.13);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=uv*48.,i=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=vec2(0.);
for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=vec2(x,y),c=mod(i+g,48.);float d=length(g+vec2(h(c+.5),h(c+31.7))-f);if(d<a){b=a;a=d;id=c;}else if(d<b)b=d;}
o=vec4(h(id+7.1),clamp((b-a)*1.6,0.,1.),h(id+13.9),h(id+23.3));}`;

export async function maps(gl, url) {
  const img = await createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const size = img.width, src = texture(gl, size, size, "rgba8", { filter: gl.NEAREST });
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, img);
  const blank = texture(gl, 1024, 1024, "rgba8");
  const bake = (fs, w, fmt, name, prev) => {
    const pr = program(gl, quadVS, `uniform sampler2D prev;${fs}`, name).finish();
    const t = texture(gl, w, w, fmt, { wrap: gl.REPEAT, mips: true }), f = target(gl, [t], w, w);
    gl.viewport(0, 0, w, w);
    bind(gl, pr, { cell: TILE / w }, { prev });
    full(gl);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.deleteProgram(pr.p);
    gl.deleteFramebuffer(f.f);
    return t;
  };
  const land = bake(LAND, size, "rgba16f", "land", src), cloud = bake(CLOUD, 1024, "rgba16f", "cloud", blank), grain = bake(GRAIN, 1024, "rgba8", "grain", blank), cells = bake(CELLS, 1024, "rgba8", "cells", blank);
  const cf = target(gl, [src], size, size), px = new Uint8Array(size * size * 4);
  gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, px);
  gl.deleteFramebuffer(cf.f);
  gl.deleteTexture(src);
  gl.deleteTexture(blank);
  img.close();
  const at = (i, j) => {
    const k = (((j % size) + size) % size) * size + (((i % size) + size) % size);
    return (px[k * 4] * 256 + px[k * 4 + 1]) / 4 - 64;
  };
  const ground = (x, z) => {
    const u = (x / TILE) * size - 0.5, v = (z / TILE) * size - 0.5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j;
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  };
  return { land, cloud, grain, cells, ground, size };
}

export function fan(gl, na, nr) {
  const p = new Float32Array((na + 1) * (nr + 1) * 2), ix = new Uint32Array(na * nr * 6);
  let k = 0, q = 0;
  for (let r = 0; r <= nr; r++)
    for (let a = 0; a <= na; a++) {
      p[k++] = (a / na) * 2 - 1;
      p[k++] = r / nr;
    }
  for (let r = 0; r < nr; r++)
    for (let a = 0; a < na; a++) {
      const i = r * (na + 1) + a, j = i + na + 1;
      ix.set([i, i + 1, j, i + 1, j + 1, j], q);
      q += 6;
    }
  return mesh(gl, [[0, 2, p]], ix);
}
