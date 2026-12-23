"use strict";
// Goal-to-Goal 3D stage. A small WebGL2 renderer for clay-like figures, a pitch, a goal and a net.
// No dependencies. Everything (limbs, posts, crowd) is one instanced tapered capsule, so a whole
// frame is a handful of draw calls and starts fast on a phone.
const Stage3D = (() => {
  const { sin, cos, tan, atan, PI, max, min, sqrt, abs, exp, hypot, floor } = Math;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const mad = (a, b, s) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = (a) => hypot(a[0], a[1], a[2]);
  const norm = (a) => mul(a, 1 / (len(a) || 1));
  const mix = (a, b, t) => a + (b - a) * t;
  const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
  const smooth = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));
  const lin = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);

  // Keyframes with non-uniform Catmull-Rom tangents. Values are numbers or arrays.
  function track(keys) {
    const num = typeof keys[0][1] === "number";
    const K = keys.map(([t, v]) => ({ t, v: num ? [v] : v }));
    const n = K.length;
    const m = K.map((k, i) =>
      i === 0 || i === n - 1 ? k.v.map(() => 0) : k.v.map((_, j) => (K[i + 1].v[j] - K[i - 1].v[j]) / (K[i + 1].t - K[i - 1].t)),
    );
    return (t) => {
      if (t <= K[0].t) return keys[0][1];
      if (t >= K[n - 1].t) return keys[n - 1][1];
      let i = 0;
      while (t > K[i + 1].t) i++;
      const a = K[i], b = K[i + 1], h = b.t - a.t, u = (t - a.t) / h, u2 = u * u, u3 = u2 * u;
      const r = a.v.map(
        (p, j) => (2 * u3 - 3 * u2 + 1) * p + (u3 - 2 * u2 + u) * h * m[i][j] + (3 * u2 - 2 * u3) * b.v[j] + (u3 - u2) * h * m[i + 1][j],
      );
      return num ? r[0] : r;
    };
  }
  const hermite = (t0, p0, m0, t1, p1, m1, t) => {
    const h = t1 - t0, u = clamp((t - t0) / h), u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * h * m0 + (3 * u2 - 2 * u3) * p1 + (u3 - u2) * h * m1;
  };
  const bezier = (a, b, c, d, u) => {
    const v = 1 - u;
    return [0, 1, 2].map((i) => v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]);
  };

  // Body frame: forward f, right r, up u. yaw 0 looks down -z (towards the goal).
  function frame(yaw, pitch = 0, roll = 0) {
    let f = [sin(yaw), 0, -cos(yaw)], r = [cos(yaw), 0, sin(yaw)], u = [0, 1, 0];
    const cp = cos(pitch), sp = sin(pitch), cr = cos(roll), sr = sin(roll);
    [u, f] = [mad(mul(u, cp), f, sp), mad(mul(f, cp), u, -sp)];
    [u, r] = [mad(mul(u, cr), r, sr), mad(mul(r, cr), u, -sr)];
    return { f, r, u };
  }
  const at = (o, F, f, r, u) => mad(mad(mad(o, F.f, f), F.r, r), F.u, u);

  function ik(a, t, l1, l2, pole) {
    let d = sub(t, a), L = len(d);
    const lim = (l1 + l2) * 0.998;
    if (L > lim) (d = mul(d, lim / L)), (L = lim), (t = add(a, d));
    const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = sqrt(max(0, l1 * l1 - x * x)), n = mul(d, 1 / L);
    const p = norm(sub(pole, mul(n, dot(pole, n))));
    return [mad(mad(a, n, x), p, h), t];
  }

  /* ---------- shaders ---------- */
  const LIGHT = `
uniform vec3 uEye, uL, uFog; uniform vec2 uFogR; uniform float uNight;
vec3 shade(vec3 alb, vec3 N, vec3 P, float gloss, float skin){
  vec3 V = normalize(uEye - P);
  float nl = dot(N, uL), w = smoothstep(-.42, 1., nl);
  vec3 hemi = mix(mix(vec3(.20,.46,.33), vec3(.72,.86,.82), N.y*.5+.5), mix(vec3(.05,.17,.12), vec3(.20,.34,.33), N.y*.5+.5), uNight);
  vec3 c = alb * (hemi*.62 + mix(vec3(1.02,.98,.90), vec3(.74,.80,.79), uNight)*w*.86);
  c += alb * vec3(.34,.09,.05) * skin * smoothstep(.02,.32,w) * (1.-smoothstep(.34,.8,w));
  vec3 H = normalize(uL + V);
  c += vec3(1.,.98,.94) * pow(max(dot(N,H),0.), mix(14.,70.,gloss)) * mix(.05,.55,gloss) * mix(1., .4, uNight);
  float fr = pow(1.-max(dot(N,V),0.), 3.);
  c += vec3(.62,.86,.76) * fr * (.18 + .34*max(N.y,0.)) * mix(1., .55, uNight);
  return c;
}
vec3 finish(vec3 c, vec3 P){
  float d = length(uEye - P);
  c = mix(c, uFog, smoothstep(uFogR.x, uFogR.y, d));
  c = c / (1. + max(max(c.r,max(c.g,c.b)) - .86, 0.) * .6);
  return pow(clamp(c,0.,1.), vec3(1./2.2));
}`;
  const capVS = (shadow) => `#version 300 es
layout(location=0) in vec4 aD; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; layout(location=3) in vec4 iX; layout(location=4) in vec4 iC; layout(location=5) in vec4 iM;
uniform mat4 uVP; ${shadow ? "uniform vec3 uL; uniform vec4 uBox; out float vH;" : "out vec3 vP, vN, vC, vD; out vec4 vM;"}
void main(){
  vec3 ax = iB.xyz - iA.xyz, Z = normalize(ax);
  vec3 X = normalize(iX.xyz - Z*dot(iX.xyz,Z)), Y = cross(Z,X);
  float r = mix(iA.w, iB.w, aD.w);
  vec3 P = mix(iA.xyz, iB.xyz, aD.w) + (X*aD.x*iX.w + Y*aD.y*iC.w + Z*aD.z*iM.y)*r;
  ${
    shadow
      ? "vH = P.y; vec3 g = P - uL*(P.y/uL.y); gl_Position = vec4((g.x-uBox.x)/uBox.z, (g.z-uBox.y)/uBox.z, 0., 1.);"
      : "vN = normalize(X*aD.x/iX.w + Y*aD.y/iC.w + Z*aD.z/iM.y); vP = P; vC = iC.rgb; vD = vec3(aD.xy, dot(P-iA.xyz,Z)/max(length(ax),1e-4)); vM = iM; gl_Position = uVP*vec4(P,1.);"
  }
}`;
  const SH = {
    cap: [
      capVS(false),
      `#version 300 es
precision highp float; in vec3 vP,vN,vC,vD; in vec4 vM; uniform sampler2D uNum; out vec4 o; ${LIGHT}
void main(){
  vec3 N = normalize(vN), a = vC;
  if (vM.x > 4.5 && vM.x < 5.5 && vD.y < 0.) {
    vec2 q = vec2(vD.x/1.24+.5, (vD.z-.16)/.92);
    if (q.x>0. && q.x<1. && q.y>0. && q.y<1.) a = mix(a, vec3(0.,.24,.075), texture(uNum, vec2(q.x,1.-q.y)).a);
  }
  float gloss = vM.x > 1.5 && vM.x < 2.5 ? .75 : (vM.x > 3.5 && vM.x < 4.5 ? .32 : .12);
  vec3 c = vM.x > 2.5 && vM.x < 3.5 ? a : shade(a, N, vP, gloss, vM.x > .5 && vM.x < 1.5 ? 1. : 0.);
  c *= mix(.80, 1., smoothstep(-.02, .34, vP.y + N.y*.12 + step(vM.x,-.5)));
  o = vec4(finish(c, vP), 1.);
}`,
    ],
    shadow: [
      capVS(true),
      `#version 300 es
precision highp float; in float vH; out vec4 o; void main(){ float v = mix(1., .34, smoothstep(0., 1.5, vH)); o = vec4(v); }`,
    ],
    ball: [
      `#version 300 es
layout(location=0) in vec4 aD; uniform mat4 uVP; uniform vec4 uB; uniform vec4 uSq; out vec3 vN,vP;
void main(){ vec3 q = aD.xyz; q += uSq.xyz*dot(q,uSq.xyz)*uSq.w; vN = normalize(aD.xyz); vP = uB.xyz + q*uB.w; gl_Position = uVP*vec4(vP,1.); }`,
      `#version 300 es
precision highp float; in vec3 vN,vP; uniform mat3 uR; out vec4 o; ${LIGHT}
void main(){
  vec3 N = normalize(vN), n = normalize(transpose(uR)*N); const float g = 1.6180339887;
  vec3 I[6]; I[0]=vec3(0,1,g); I[1]=vec3(0,1,-g); I[2]=vec3(1,g,0); I[3]=vec3(1,-g,0); I[4]=vec3(g,0,1); I[5]=vec3(-g,0,1);
  float p = 0.; for(int i=0;i<6;i++) p = max(p, abs(dot(n, I[i]))/1.9021130326);
  const float h = .6180339887; vec3 D[10];
  D[0]=vec3(1,1,1); D[1]=vec3(1,1,-1); D[2]=vec3(1,-1,1); D[3]=vec3(-1,1,1); D[4]=vec3(0,h,g); D[5]=vec3(0,h,-g); D[6]=vec3(h,g,0); D[7]=vec3(h,-g,0); D[8]=vec3(g,0,h); D[9]=vec3(-g,0,h);
  float a = 0., b = 0.; for(int i=0;i<10;i++){ float d = abs(dot(n,D[i]))/1.7320508; if(d>a){ b=a; a=d; } else if(d>b) b=d; }
  float e = p*1.012 - a, aa = fwidth(e)+.0015;
  float pent = smoothstep(-aa, aa, e);
  float seam = (1.-smoothstep(.006, .016+fwidth(a-b), a-b)) * (1.-pent);
  vec3 alb = mix(vec3(.93,.95,.93), vec3(.012,.085,.045), max(pent, seam*.55));
  o = vec4(finish(shade(alb, N, vP, .5, 0.), vP), 1.);
}`,
    ],
    ground: [
      `#version 300 es
layout(location=0) in vec2 aP; uniform mat4 uVP; out vec3 vP; void main(){ vP = vec3(aP.x*70., 0., aP.y*70.); gl_Position = uVP*vec4(vP,1.); }`,
      `#version 300 es
precision highp float; in vec3 vP; uniform sampler2D uSh; uniform vec4 uBox; uniform vec3 uG1,uG2; uniform float uLines; out vec4 o; ${LIGHT}
float ln(float d, float w){ float a = fwidth(d)+.004; return 1.-smoothstep(w-a*.5, w+a, abs(d)); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 p = vP.xz; float d = length(uEye - vP);
  float z = p.y/1.9, tri = abs(fract(z*.5)-.5)*2.-.5, s = smoothstep(-1.,1., tri/max(fwidth(z)*1.2,.012));
  vec3 c = mix(uG1, uG2, s);
  float nz = noise(p*26.)*.6 + noise(p*71.)*.4; c *= 1. + (nz-.5)*.20*(1.-smoothstep(5.,20.,d));
  float L = ln(p.y,.055);
  L = max(L, ln(p.y-4.1,.055)*step(abs(p.x),4.755)); L = max(L, ln(abs(p.x)-4.7,.055)*step(0.,p.y)*step(p.y,4.1));
  L = max(L, ln(p.y-11.6,.055)*step(abs(p.x),10.055)); L = max(L, ln(abs(p.x)-10.,.055)*step(0.,p.y)*step(p.y,11.6));
  L = max(L, 1.-smoothstep(.10,.10+fwidth(d)+.01, length(p-vec2(0.,7.9))));
  L = max(L, ln(length(p-vec2(0.,7.9))-6.3,.055)*step(11.6,p.y));
  c = mix(c, vec3(.86,.96,.90), L*.92*uLines);
  vec2 q = (p-uBox.xy)/uBox.z*.5+.5; float sh = 0.;
  if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ float r = .16/uBox.z; for(int i=0;i<16;i++){ float k = float(i)+.5, th = k*2.39996, rr = sqrt(k/16.)*r; sh += texture(uSh, q+vec2(cos(th),sin(th))*rr).r; } sh /= 16.; }
  c *= mix(vec3(1.), vec3(.30,.47,.42), sh);
  c *= mix(1.18, mix(1.12, .34, smoothstep(3., 17., length(p-vec2(0.,5.)))), uNight);
  o = vec4(finish(c, vP), 1.);
}`,
    ],
    sky: [
      `#version 300 es
layout(location=0) in vec2 aP; out vec2 v; void main(){ v = aP; gl_Position = vec4(aP, .9999, 1.); }`,
      `#version 300 es
precision highp float; in vec2 v; uniform vec3 uTop,uBot; uniform float uHz; out vec4 o;
void main(){ float k = smoothstep(uHz-.15, 1.15, v.y); o = vec4(pow(mix(uBot,uTop,k), vec3(1./2.2)) + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453) - .5) * .009, 1.); }`,
    ],
    net: [
      `#version 300 es
layout(location=0) in vec3 aA; layout(location=1) in vec3 aB; layout(location=2) in vec2 aQ;
uniform mat4 uVP; uniform vec2 uRes; uniform vec4 uHit; uniform vec3 uHd; uniform float uW; out float vF; out vec3 vP;
vec3 def(vec3 p){ float d = length((p-uHit.xyz)*vec3(1.,1.,.8)); float g = exp(-d*d*2.3); float pin = smoothstep(0.,.35,p.y) * smoothstep(0.,.45,-p.z+.02);
  return p + (uHd*uHit.w*g + uHd*uHit.w*.22*sin(d*7.)*exp(-d*1.1))*pin; }
void main(){ vec3 A = def(aA), B = def(aB); vec4 a = uVP*vec4(A,1.), b = uVP*vec4(B,1.); vec4 c = aQ.y < .5 ? a : b; vP = aQ.y < .5 ? A : B;
  vec2 s = normalize((b.xy/max(b.w,.01) - a.xy/max(a.w,.01))*uRes + 1e-5), n = vec2(-s.y, s.x);
  float px = uW*uRes.y/max(c.w,.2); vF = clamp(px/1.3, .28, 1.); px = max(px, 1.3);
  gl_Position = c + vec4(n*aQ.x*px/uRes*c.w, 0., 0.); }`,
      `#version 300 es
precision highp float; in float vF; in vec3 vP; uniform float uA; out vec4 o; void main(){ o = vec4(vec3(1.), vF*uA); }`,
    ],
    box: [
      `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aU; uniform mat4 uVP; uniform vec3 uC,uS; uniform mat3 uO; out vec3 vN,vP; out vec2 vU;
void main(){ vP = uC + uO*(aP*uS); vN = uO*aN; vU = aU; gl_Position = uVP*vec4(vP,1.); }`,
      `#version 300 es
precision highp float; in vec3 vN,vP; in vec2 vU; uniform vec3 uCol; uniform sampler2D uT; uniform float uTex; out vec4 o; ${LIGHT}
void main(){ vec3 a = uCol; if(uTex>.5 && vN.z>.5){ vec4 t = texture(uT, vU); a = pow(t.rgb, vec3(2.2)); } o = vec4(finish(shade(a, vN, vP, .1, 0.), vP), 1.); }`,
    ],
  };

  /* ---------- renderer ---------- */
  function create(canvas, opt = {}) {
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: !!opt.alpha, premultipliedAlpha: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opt.keep });
    if (!gl) return null;
    const progs = {};
    for (const k in SH) {
      const p = gl.createProgram();
      [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach((type, i) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, SH[k][i]);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(k + (i ? " fs: " : " vs: ") + gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      });
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(k + ": " + gl.getProgramInfoLog(p));
      const u = {};
      for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
        const name = gl.getActiveUniform(p, i).name;
        u[name] = gl.getUniformLocation(p, name);
      }
      progs[k] = { p, u };
    }
    const buf = (data, target = gl.ARRAY_BUFFER, usage = gl.STATIC_DRAW) => {
      const b = gl.createBuffer();
      gl.bindBuffer(target, b);
      gl.bufferData(target, data, usage);
      return b;
    };
    const attr = (loc, size, stride, off, div) => {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off);
      if (div) gl.vertexAttribDivisor(loc, div);
    };
    // capsule mesh: xyz direction, w which end
    function capsuleMesh(rings, sect) {
      const v = [], ix = [];
      for (let e = 1; e >= 0; e--)
        for (let i = 0; i <= rings; i++) {
          const th = (e ? 0 : PI / 2) + (i / rings) * (PI / 2);
          for (let j = 0; j <= sect; j++) {
            const ph = (j / sect) * 2 * PI;
            v.push(sin(th) * cos(ph), sin(th) * sin(ph), cos(th), e);
          }
        }
      const row = sect + 1, total = 2 * (rings + 1);
      for (let i = 0; i < total - 1; i++)
        for (let j = 0; j < sect; j++) {
          const a = i * row + j, b = a + row;
          ix.push(a, b, a + 1, b, b + 1, a + 1);
        }
      return { v: new Float32Array(v), ix: new Uint16Array(ix) };
    }
    const MAX = 900, STRIDE = 20;
    function capsules(rings, sect, usage) {
      const m = capsuleMesh(rings, sect), vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const vb = buf(m.v);
      attr(0, 4, 0, 0);
      buf(m.ix, gl.ELEMENT_ARRAY_BUFFER);
      const ib = buf(new Float32Array(MAX * STRIDE), gl.ARRAY_BUFFER, usage);
      for (let i = 0; i < 5; i++) attr(1 + i, 4, STRIDE * 4, i * 16, 1);
      gl.bindVertexArray(null);
      return { vao, ib, vb, n: m.ix.length, count: 0 };
    }
    const hi = capsules(opt.fine ? 20 : 10, opt.fine ? 48 : 22, gl.DYNAMIC_DRAW), lo = capsules(4, 9, gl.DYNAMIC_DRAW);
    const quad = gl.createVertexArray();
    gl.bindVertexArray(quad);
    buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    attr(0, 2, 0, 0);
    // box
    const boxV = [];
    [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]].forEach((n) => {
      const t = n[1] ? [1, 0, 0] : [n[2] || 0, 0, -n[0]], b = cross(n, t);
      [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(([a, c]) => boxV.push(...add(n, add(mul(t, a), mul(b, c))).map((x) => x / 2), ...n, a / 2 + 0.5, 0.5 - c / 2));
    });
    const box = gl.createVertexArray();
    gl.bindVertexArray(box);
    buf(new Float32Array(boxV));
    attr(0, 3, 32, 0);
    attr(1, 3, 32, 12);
    attr(2, 2, 32, 24);
    // net lines
    const GW = 3.0, GH = 2.3, netV = [];
    const back = (y) => -(0.95 + ((GH - y) / GH) * 0.95);
    const seg = (a, b) => [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]].forEach((q) => netV.push(...a, ...b, ...q));
    const grid = (fn, nu, nv) => {
      for (let i = 0; i <= nu; i++)
        for (let j = 0; j <= nv; j++) {
          if (i < nu) seg(fn(i / nu, j / nv), fn((i + 1) / nu, j / nv));
          if (j < nv) seg(fn(i / nu, j / nv), fn(i / nu, (j + 1) / nv));
        }
    };
    const sag = (u) => 1 - 0.05 * sin(u * PI);
    grid((u, v) => [mix(-GW, GW, u), v * GH * (v > 0.98 ? sag(u) : 1), back(v * GH)], 26, 10);
    grid((u, v) => [mix(-GW, GW, u), GH * mix(1, sag(u), v), -0.95 * v], 26, 4);
    [-GW, GW].forEach((x) => grid((u, v) => [x, v * GH, back(v * GH) * u], 6, 10));
    const net = gl.createVertexArray();
    gl.bindVertexArray(net);
    buf(new Float32Array(netV));
    attr(0, 3, 32, 0);
    attr(1, 3, 32, 12);
    attr(2, 2, 32, 24);
    gl.bindVertexArray(null);
    const netN = netV.length / 8;
    // shadow target
    const SZ = opt.fine ? 1024 : 512, shTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, shTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, SZ, SZ, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const shFb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, shFb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, shTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    function texture(w, h, draw) {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      draw(c.getContext("2d"), w, h);
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const ext = gl.getExtension("EXT_texture_filter_anisotropic");
      if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      return t;
    }
    const FONT = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
    const numberTex = (n) =>
      texture(256, 256, (g, w, h) => {
        g.font = `900 ${String(n).length > 1 ? 190 : 220}px ${FONT}`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(n, w / 2, h / 2 + 8);
      });
    const boardTex = (label, bg, fg) =>
      texture(1024, 160, (g, w, h) => {
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
        g.fillStyle = fg;
        g.font = `900 104px ${FONT}`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(label, w / 2, h / 2 + 6);
      });

    // 어두운 화면에서는 야간 경기 조명을 쓴다
    const [fog, top, bot, g1, g2] = (opt.night ? ["#0f261d", "#07110d", "#1a4333", "#108a53", "#0b7646"] : ["#d6f6e6", "#7fe3b4", "#dcf9ea", "#12ad66", "#0b9a58"]).map(lin);
    const S = {
      gl, canvas, L: norm([-0.42, 0.86, 0.36]), fog, fogR: [15, 44], top, bot, g1, g2, night: opt.night ? 1 : 0,
      num: numberTex(opt.number ?? 10), boards: [], boxes: [], arr: new Float32Array(MAX * STRIDE), n: 0, lines: opt.night ? 0.72 : 1, ground: true, sky: true, goal: true,
    };
    S.setNumber = (n) => (gl.deleteTexture(S.num), (S.num = numberTex(n)));
    S.begin = () => (S.n = 0);
    // One tapered capsule. o: X lateral axis, sx/sy cross-section scale, sz end-cap scale, m material
    S.cap = (A, B, ra, rb, col, o = {}) => {
      if (S.n >= MAX) return;
      let ax = sub(B, A);
      if (len(ax) < 1e-4) B = add(A, [0, 1e-3, 0]), (ax = [0, 1, 0]);
      let X = o.X || (abs(norm(ax)[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]);
      S.arr.set([...A, ra, ...B, rb, ...X, o.sx || 1, ...col, o.sy || 1, o.m || 0, o.sz || 1, 0, 0], S.n++ * STRIDE);
    };
    S.crowd = (list) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, lo.ib);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, list);
      lo.count = list.length / STRIDE;
    };
    S.board = (label, bg, fg, x, w, z = -4.6) => S.boards.push({ t: boardTex(label, bg, fg), c: [x, 0.46, z], s: [w, 0.92, 0.1] });
    S.box = (c, s, col, R) => S.boxes.push({ c, s, col, R });

    S.camera = (eye, target, fov, roll = 0) => {
      const w = canvas.width, h = canvas.height, asp = w / h;
      const z = norm(sub(eye, target));
      let x = norm(cross([sin(roll), cos(roll), 0], z));
      const y = cross(z, x), f = 1 / tan(fov / 2), n = 0.05, fr = 120;
      const V = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
      const P = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, (2 * fr * n) / (n - fr), 0];
      const M = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) M[c * 4 + r] += P[k * 4 + r] * V[c * 4 + k];
      S.vp = M;
      S.eye = eye;
      const hz = M[1] * z[0] * -1000 + M[9] * z[2] * -1000, hw = M[3] * z[0] * -1000 + M[11] * z[2] * -1000;
      S.hz = clamp(hz / hw, -1, 1);
    };
    S.project = (p) => {
      const M = S.vp, w = M[3] * p[0] + M[7] * p[1] + M[11] * p[2] + M[15];
      return [((M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12]) / w) * 0.5 + 0.5, 0.5 - ((M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13]) / w) * 0.5, w];
    };
    const use = (k) => {
      const { p, u } = progs[k];
      gl.useProgram(p);
      if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, S.vp);
      if (u.uEye) gl.uniform3fv(u.uEye, S.eye);
      if (u.uL) gl.uniform3fv(u.uL, S.L);
      if (u.uFog) gl.uniform3fv(u.uFog, S.fog);
      if (u.uFogR) gl.uniform2fv(u.uFogR, S.fogR);
      if (u.uNight) gl.uniform1f(u.uNight, S.night);
      return u;
    };
    S.render = (o = {}) => {
      const ball = o.ball, bx = o.box || [0, 6, 7];
      gl.bindBuffer(gl.ARRAY_BUFFER, hi.ib);
      if (ball) S.cap(ball.p, add(ball.p, [0, 1e-3, 0]), ball.r, ball.r, [0, 0, 0], { m: 9 });
      const drawn = ball ? S.n - 1 : S.n;
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, S.arr.subarray(0, S.n * STRIDE));
      // shadows
      gl.bindFramebuffer(gl.FRAMEBUFFER, shFb);
      gl.viewport(0, 0, SZ, SZ);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendEquation(gl.MAX);
      gl.blendFunc(gl.ONE, gl.ONE);
      let u = use("shadow");
      gl.uniform4f(u.uBox, bx[0], bx[1], bx[2], 0);
      gl.bindVertexArray(hi.vao);
      gl.drawElementsInstanced(gl.TRIANGLES, hi.n, gl.UNSIGNED_SHORT, 0, S.n);
      gl.blendEquation(gl.FUNC_ADD);
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      // colour
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      if (S.sky) {
        u = use("sky");
        gl.uniform3fv(u.uTop, S.top);
        gl.uniform3fv(u.uBot, S.bot);
        gl.uniform1f(u.uHz, S.hz);
        gl.bindVertexArray(quad);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      u = use("cap");
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, S.num);
      gl.uniform1i(u.uNum, 0);
      gl.bindVertexArray(hi.vao);
      gl.drawElementsInstanced(gl.TRIANGLES, hi.n, gl.UNSIGNED_SHORT, 0, drawn);
      if (lo.count) {
        gl.bindVertexArray(lo.vao);
        gl.drawElementsInstanced(gl.TRIANGLES, lo.n, gl.UNSIGNED_SHORT, 0, lo.count);
      }
      if (ball) {
        u = use("ball");
        gl.uniform4f(u.uB, ...ball.p, ball.r);
        gl.uniform4f(u.uSq, ...(ball.sq || [0, 0, 0, 0]));
        gl.uniformMatrix3fv(u.uR, false, ball.R || [1, 0, 0, 0, 1, 0, 0, 0, 1]);
        gl.bindVertexArray(hi.vao);
        gl.drawElementsInstanced(gl.TRIANGLES, hi.n, gl.UNSIGNED_SHORT, 0, 1);
      }
      u = use("box");
      gl.bindVertexArray(box);
      gl.uniform1i(u.uT, 0);
      for (const b of [...S.boxes, ...S.boards]) {
        gl.uniform3fv(u.uC, b.c);
        gl.uniform3fv(u.uS, b.s);
        gl.uniform3fv(u.uCol, b.col || [0.0, 0.16, 0.08]);
        gl.uniformMatrix3fv(u.uO, false, b.R || [1, 0, 0, 0, 1, 0, 0, 0, 1]);
        gl.uniform1f(u.uTex, b.t ? 1 : 0);
        if (b.t) gl.bindTexture(gl.TEXTURE_2D, b.t);
        gl.drawArrays(gl.TRIANGLES, 0, 36);
      }
      if (S.ground) {
        u = use("ground");
        gl.bindTexture(gl.TEXTURE_2D, shTex);
        gl.uniform1i(u.uSh, 0);
        gl.uniform4f(u.uBox, bx[0], bx[1], bx[2], 0);
        gl.uniform3fv(u.uG1, S.g1);
        gl.uniform3fv(u.uG2, S.g2);
        gl.uniform1f(u.uLines, S.lines);
        gl.bindVertexArray(quad);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      if (S.goal) {
        u = use("net");
        gl.uniform2f(u.uRes, canvas.width, canvas.height);
        gl.uniform4fv(u.uHit, o.hit || [0, 1, -1, 0]);
        gl.uniform3fv(u.uHd, o.hitDir || [0, 0, -1]);
        gl.uniform1f(u.uW, 0.011);
        gl.uniform1f(u.uA, S.night ? 0.62 : 0.95);
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.bindVertexArray(net);
        gl.drawArrays(gl.TRIANGLES, 0, netN);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
      gl.bindVertexArray(null);
    };
    S.destroy = () => gl.getExtension("WEBGL_lose_context")?.loseContext();
    return S;
  }

  /* ---------- figure ---------- */
  const SKIN = lin("#f2c3a0"), SKIN2 = lin("#e0a47e"), WHITE = lin("#ffffff"), INK = lin("#14231c");
  const KIT = {
    home: { shirt: lin("#ffffff"), shorts: lin("#00854a"), socks: lin("#ffffff"), boots: lin("#ffc342"), skin: SKIN, hair: lin("#2a1c17"), number: true },
    keeper: { shirt: lin("#ff8a3d"), shorts: lin("#24443a"), socks: lin("#ff8a3d"), boots: lin("#ffffff"), skin: SKIN2, hair: lin("#4a2c1f"), glove: lin("#ffd23f"), tail: true, arm: 1.2 },
  };
  // o.P pelvis position, o.H hip frame, o.C chest frame, o.N head frame, o.feet/o.hands = [left, right]
  function figure(S, o) {
    const k = o.kit, { P, H, C } = o, N = o.N || C;
    const chest = mad(mad(P, H.u, 0.15), C.u, 0.2), neck = mad(chest, C.u, 0.13), hk = o.headK || 1, head = mad(mad(neck, N.u, 0.04 + 0.125 * hk), N.f, 0.012);
    S.cap(mad(P, H.u, 0.035), mad(chest, C.u, 0.02), 0.136, 0.148, k.shirt, { X: C.r, sx: 1.12, sy: 0.88, sz: 0.62, m: k.number ? 5 : 0 });
    S.cap(at(chest, C, 0, -0.1, 0.075), at(chest, C, 0, 0.1, 0.075), 0.078, 0.078, k.shirt, { X: C.u });
    S.cap(mad(neck, C.u, -0.05), mad(neck, N.u, 0.07), 0.052, 0.05, k.skin, { m: 1 });
    if (k.crest) S.cap(at(chest, C, 0.106, -0.07, 0.025), at(chest, C, 0.107, -0.07, 0.027), 0.028, 0.028, k.crest, { X: C.r, sz: 0.4 });
    // head (hk scales it, younger players have a bigger one)
    const hp = (f, r, u) => at(head, N, f * hk, r * hk, u * hk), hc = (a, b, ra, rb, c, x) => S.cap(a, b, ra * hk, rb * hk, c, x);
    hc(hp(0, 0, -0.014), hp(0, 0, 0.016), 0.124, 0.128, k.skin, { X: N.r, sx: 0.97, sy: 0.97, m: 1 });
    hc(hp(-0.036, 0, 0.026), hp(-0.014, 0, 0.05), 0.124, 0.12, k.hair, { X: N.r, sx: 1.04, sy: 1.02, m: 4 });
    if (k.fringe) hc(hp(0.05, -0.07, 0.082), hp(0.05, 0.07, 0.082), 0.05, 0.05, k.hair, { X: N.f, sx: 1.12, sy: 0.72, m: 4 });
    else hc(hp(0.062, -0.052, 0.09), hp(0.07, 0.05, 0.098), 0.046, 0.05, k.hair, { X: N.f, sx: 1.0, sy: 0.8, m: 4 });
    if (k.curly) for (let i = 0; i < 26; i++) {
      const a = i * 2.39996, y = 0.35 + (i / 26) * 0.65, q = sqrt(max(0, 1 - y * y));
      hc(hp(-0.03 + cos(a) * q * 0.125, sin(a) * q * 0.128, 0.03 + y * 0.11), hp(-0.03 + cos(a) * q * 0.128, sin(a) * q * 0.13, 0.035 + y * 0.112), 0.036, 0.036, k.hair, { m: 4 });
    }
    [-1, 1].forEach((s) => {
      hc(hp(-0.004, s * 0.12, -0.004), hp(-0.012, s * 0.124, 0.006), 0.024, 0.024, k.skin, { m: 1 });
      if (k.bob) hc(hp(-0.03, s * 0.112, 0.03), hp(-0.024, s * 0.112, -0.075), 0.044, 0.04, k.hair, { X: N.f, sx: 1.3, sy: 0.8, m: 4 });
      const e = hp(0.1205, s * 0.045, 0.004);
      hc(mad(e, N.u, -0.002), mad(e, N.u, 0.002), 0.0145, 0.0145, INK, { X: N.r, sy: 0.55, sz: o.wink === s ? 0.25 : 1.35, m: 2 });
      if (o.smile) hc(hp(0.106, s * 0.074, -0.036), hp(0.106, s * 0.074, -0.034), 0.02, 0.02, k.blush || lin("#f3a48c"), { X: N.r, sy: 0.4, m: 1 });
    });
    if (k.bob) hc(hp(-0.06, 0, 0.03), hp(-0.066, 0, -0.07), 0.118, 0.1, k.hair, { X: N.r, sx: 1.0, sy: 0.7, m: 4 });
    if (o.smile) {
      let q = null;
      for (let i = -4; i <= 4; i++) {
        const c = hp(0.1218 - abs(i) * 0.0022, i * 0.0088, -0.045 + i * i * 0.0012);
        if (q) hc(q, c, 0.0056, 0.0056, INK, { m: 0 });
        q = c;
      }
    }
    if (k.tail) {
      const a = hp(-0.13, 0, 0.06), sw = o.tail || [0, 0, 0];
      const b = add(at(a, N, -0.09 * hk, 0, -0.04 * hk), mul(sw, 0.5)), c = add(at(b, N, -0.03 * hk, 0, -0.12 * hk), sw);
      hc(a, b, 0.046, 0.05, k.hair, { m: 4 });
      hc(b, c, 0.05, 0.022, k.hair, { m: 4 });
    }
    // legs
    S.cap(at(P, H, 0, -0.05, -0.02), at(P, H, 0, 0.05, -0.02), 0.126, 0.126, k.shorts, { X: H.u, sx: 0.95, sy: 0.88 });
    [0, 1].forEach((i) => {
      const s = i ? 1 : -1, ft = o.feet[i], hip = at(P, H, 0, s * 0.082, -0.035);
      const [kn, an] = ik(hip, ft.p, 0.36, 0.355, ft.pole || mad(H.f, H.r, s * 0.18));
      S.cap(hip, mix3(hip, kn, 0.63), 0.094, 0.099, k.shorts);
      S.cap(hip, kn, 0.074, 0.056, k.skin, { m: 1 });
      S.cap(kn, mix3(kn, an, 0.3), 0.055, 0.053, k.skin, { m: 1 });
      S.cap(mix3(kn, an, 0.24), an, 0.06, 0.046, k.socks);
      const d = norm(ft.dir || H.f), dn = norm(cross(d, mad(H.r, d, -dot(H.r, d))));
      S.cap(mad(mad(an, d, -0.032), dn, 0.03), mad(mad(an, d, 0.118), dn, 0.036), 0.047, 0.041, k.boots, { X: dn, sx: 0.9, sy: 1, m: 2 });
    });
    // arms
    [0, 1].forEach((i) => {
      const s = i ? 1 : -1, h = o.hands[i], sh = at(chest, C, 0, s * 0.172, 0.07);
      const al = k.arm || 1, [el, wr] = ik(sh, h.p, 0.225 * al, 0.215 * al, h.pole || at([0, 0, 0], C, -0.8, s * 0.5, -0.5));
      S.cap(sh, mix3(sh, el, 0.7), 0.067, 0.063, k.shirt);
      S.cap(sh, el, 0.047, 0.041, k.glove ? k.shirt : k.skin, { m: k.glove ? 0 : 1 });
      S.cap(el, wr, 0.041, 0.033, k.glove ? k.shirt : k.skin, { m: k.glove ? 0 : 1 });
      const d = norm(h.dir || sub(wr, el));
      if (!k.glove) {
        S.cap(mad(wr, d, 0.012), mad(wr, d, 0.05), 0.038, 0.034, k.skin, { m: 1 });
        return;
      }
      const side = norm(cross(d, h.palm || C.f)), pn = cross(side, d);
      S.cap(mad(wr, d, -0.03), mad(wr, d, 0.012), 0.047, 0.044, WHITE, {});
      const palm = mad(wr, d, 0.062);
      S.cap(mad(palm, d, -0.02), mad(palm, d, 0.024), 0.053, 0.056, k.glove, { X: side, sx: 1.06, sy: 0.56 });
      const bend = h.bend || 0;
      for (let j = 0; j < 4; j++) {
        const x = (j - 1.5) * 0.029, base = mad(mad(palm, side, x), d, 0.052);
        const dir = norm(add(add(mul(d, 1), mul(side, x * 4.4)), mul(pn, -bend * (1 - abs(j - 1.5) * 0.12))));
        const mid = mad(base, dir, 0.034 - abs(j - 1.5) * 0.004), dir2 = norm(mad(dir, pn, -bend * 0.7));
        S.cap(base, mid, 0.0185, 0.018, k.glove);
        S.cap(mid, mad(mid, dir2, 0.032 - abs(j - 1.5) * 0.005), 0.018, 0.016, k.glove);
      }
      const th = mad(palm, side, -s * 0.05);
      S.cap(th, mad(mad(th, side, -s * 0.034), d, 0.036), 0.019, 0.017, k.glove);
    });
    return { chest, head };
  }
  function posts(S) {
    const w = 3, h = 2.3, c = WHITE, m = { m: 2 };
    S.cap([-w, 0, 0], [-w, h, 0], 0.056, 0.056, c, m);
    S.cap([w, 0, 0], [w, h, 0], 0.056, 0.056, c, m);
    S.cap([-w, h, 0], [w, h, 0], 0.056, 0.056, c, m);
    [-w, w].forEach((x) => {
      S.cap([x, h, 0], [x, h, -0.95], 0.026, 0.026, c, m);
      S.cap([x, h, -0.95], [x, 0.02, -1.9], 0.026, 0.026, c, m);
      S.cap([x, 0.02, 0], [x, 0.02, -1.9], 0.026, 0.026, c, m);
    });
    S.cap([-w, 0.02, -1.9], [w, 0.02, -1.9], 0.026, 0.026, c, m);
  }
  function arena(S) {
    [["MAN ON!", "#ffc342", "#14231c"], ["GOAL TO GOAL", "#006a3b", "#ffffff"], ["TIME!", "#ffffff", "#00713f"], ["SWITCH IT!", "#00854a", "#ffffff"], ["ONE-TWO!", "#ffc342", "#14231c"], ["WELL PLAYED!", "#00713f", "#ffffff"]].forEach(
      ([t, b, f], i) => [-1, 0, 1].forEach((n) => n * 6 + i < 9 && n * 6 + i > -7 && S.board(t, b, f, (n * 6 + i - 1) * 5.9, 5.84)),
    );
    for (let r = 0; r < 7; r++) S.box([0, 0.3 + r * 0.29, -7.6 - r * 1.05], [64, 0.6 + r * 0.58, 1.06], lin(r % 2 ? "#5fcf9c" : "#4cc38c"));
  }
  function lights(S) {
    [[-10.5, -13.5], [10.5, -13.5]].forEach(([x, z]) => {
      const t = x < 0 ? 1 : -1;
      S.cap([x, 0, z], [x, 9.4, z], 0.17, 0.11, WHITE, { m: 0 });
      for (let r = 0; r < 3; r++) {
        S.cap([x - 1.15, 9.5 + r * 0.62, z + 0.1], [x + 1.15, 9.5 + r * 0.62, z + 0.1 + t * 0], 0.07, 0.07, lin("#bfe9d3"));
        for (let c = 0; c < 4; c++) S.cap([x - 1.02 + c * 0.68, 9.5 + r * 0.62, z + 0.16], [x - 1.02 + c * 0.68, 9.47 + r * 0.62, z + 0.3], 0.21, 0.23, lin("#fffdf2"), { m: 3, sz: 0.5 });
      }
    });
  }
  const rnd = (n) => ((n = sin(n * 127.1 + 11.7) * 43758.5453), n - floor(n));
  const CROWD = ["#ffffff", "#ffffff", "#c9f3dd", "#8ee3b8", "#00a35c", "#ffd873", "#ffffff", "#ff9d5c"].map(lin), SKINS = ["#f4cbab", "#e3ab86", "#c58a63", "#8d5a3c", "#f7d6bb"].map(lin), HAIRS = ["#2a1c17", "#5b3a29", "#1b1b1b", "#8a5a34"].map(lin);
  function crowd(S, t, cheer) {
    const out = [];
    const push = (A, B, ra, rb, c, X = [1, 0, 0], sx = 1, sy = 1, m = -1) => out.push(...A, ra, ...B, rb, ...X, sx, ...c, sy, m, 1, 0, 0);
    let id = 0;
    for (let r = 0; r < 7; r++)
      for (let i = 0; i < 27; i++) {
        id++;
        if (rnd(id + 0.3) < 0.13) continue;
        const x = (i - 13) * 0.98 + (rnd(id) - 0.5) * 0.36 + (r % 2) * 0.45, z = -7.6 - r * 1.05;
        const hop = cheer * abs(sin(t * 13 + rnd(id + 5) * 6)) * 0.26 + sin(t * 3 + id) * 0.012;
        const y = 0.62 + r * 0.58 + hop, c = CROWD[floor(rnd(id + 1) * CROWD.length)];
        push([x, y + 0.12, z], [x, y + 0.46, z], 0.21, 0.19, c, [1, 0, 0], 1.12, 0.8);
        push([x, y + 0.86, z], [x, y + 0.88, z + 0.01], 0.165, 0.165, SKINS[floor(rnd(id + 2) * SKINS.length)]);
        push([x, y + 0.92, z - 0.05], [x, y + 0.94, z - 0.04], 0.168, 0.165, HAIRS[floor(rnd(id + 3) * HAIRS.length)]);
        if (cheer > 0.05 && rnd(id + 4) > 0.45) [-1, 1].forEach((s) => push([x + s * 0.2, y + 0.5, z], [x + s * mix(0.24, 0.32, rnd(id + 6)), y + mix(0.3, 1.12, cheer), z + 0.05], 0.066, 0.058, c));
      }
    S.crowd(new Float32Array(out));
  }

  /* ---------- the goal scene ---------- */
  const V0 = 4.3, YAW = 0.41, HD = frame(YAW), ORG = [-3.75, 0, 14.5], KICK = 1.58, TOUCH = 2.06, NET = 2.155, FREQ = 1.55, BR = 0.115;
  const dist = (s) => (s < 1.36 ? V0 * s : hermite(1.36, V0 * 1.36, V0, 1.98, V0 * 1.36 + 0.86, 0.1, s));
  const along = (d, lat = 0, y = 0) => at(ORG, HD, d, lat, y);
  const swing = track([[0.24, [-0.366, 0.16]], [0.42, [-0.5, 0.47]], [0.62, [-0.1, 0.42]], [0.8, [0.35, 0.31]], [0.92, [0.42, 0.17]], [1.0, [0.3, 0.078]]]);
  const cyc = (p) => ((p -= floor(p)), p < 0.24 ? [0.3 - (V0 * p) / FREQ, 0.078 + smooth(0.14, 0.24, p) * 0.08] : swing(p));
  const pitchAt = track([[0, -0.9], [0.05, -0.1], [0.14, 0.05], [0.24, 1.0], [0.42, 1.25], [0.62, 0.7], [0.8, 0.1], [0.92, -0.35], [1, -0.25]]);
  const kickFoot = track([[1.3, cyc(0.5 + FREQ * (1.3 - 1.38))], [1.4, [-0.53, 0.54]], [1.47, [-0.57, 0.58]], [1.53, [-0.26, 0.25]], [1.58, [0.24, 0.115]], [1.64, [0.55, 0.3]], [1.75, [0.68, 0.7]], [1.92, [0.56, 0.78]], [2.2, [0.32, 0.4]], [2.5, [0.18, 0.09]]]);
  const kickPitch = track([[1.3, 1.2], [1.47, 1.35], [1.58, 0.95], [1.66, 0.7], [1.8, 0.2], [2.2, 0.3], [2.5, 0]]);
  const TOUCHES = [[-0.284, 0.1], [0.038, -0.08], [0.361, 0.12], [0.683, -0.09], [1.006, 0.11], [KICK, 0.095]];
  const T1 = [1.98, 1.72, 0.46], T2 = [2.4, 1.86, -1.08];
  function ballAt(s) {
    if (s <= KICK) {
      let i = 0;
      while (i < TOUCHES.length - 2 && s > TOUCHES[i + 1][0]) i++;
      const [a, la] = TOUCHES[i], [b, lb] = TOUCHES[i + 1], last = i === TOUCHES.length - 2;
      const d = hermite(a, dist(a) + 0.5, last ? 5.5 : V0 * 1.5, b, dist(b) + (last ? 0.36 : 0.5), last ? 2.3 : V0 * 0.52, s);
      return { p: along(d, mix(la, lb, smooth(a, b, s)), BR), roll: d / BR };
    }
    const B0 = along(dist(KICK) + 0.36, 0.095, BR);
    if (s <= TOUCH) {
      const u = (s - KICK) / (TOUCH - KICK);
      return { p: bezier(B0, add(B0, [1.5, 0.55, -2.5]), add(T1, [0.42, 0.32, 2.7]), T1, u), spin: u * 9, roll: (dist(KICK) + 0.36) / BR };
    }
    const n = clamp((s - TOUCH) / (NET - TOUCH));
    if (s <= NET) return { p: add(mix3(T1, T2, n), [0, sin(n * PI) * 0.05, 0]), spin: 9 + n * 2.4, roll: 0, sq: 0 };
    const q = s - NET, push = 0.44 * (1 - exp(-q / 0.045)) * exp(-q * 2.2);
    const p = [T2[0] + push * 0.24, max(BR, T2[1] + push * 0.1 - 4.9 * max(0, q - 0.05) ** 2), T2[2] - push * 0.95];
    return { p, spin: 11.4 + q * 5, roll: 0 };
  }
  const axisRot = (a, t) => {
    const [x, y, z] = norm(a), c = cos(t), s = sin(t), C = 1 - c;
    return [c + x * x * C, y * x * C + z * s, z * x * C - y * s, x * y * C - z * s, c + y * y * C, z * y * C + x * s, x * z * C + y * s, y * z * C - x * s, c + z * z * C];
  };
  const lean = track([[1.2, 0.25], [1.38, 0.1], [1.48, -0.08], [1.58, 0.1], [1.72, 0.3], [1.95, 0.16], [2.4, 0.05]]);
  const tilt = track([[1.2, 0], [1.42, -0.08], [1.56, -0.3], [1.75, -0.24], [2.1, -0.06], [2.4, 0]]);
  const twist = track([[1.2, 0], [1.4, 0.35], [1.49, 0.5], [1.6, -0.18], [1.76, -0.5], [2.1, -0.25], [2.4, 0]]);
  const armL = track([[1.2, [0.2, -0.24, -0.16]], [1.42, [0.12, -0.46, 0.16]], [1.52, [0.12, -0.52, 0.2]], [1.66, [0.34, -0.3, 0.1]], [1.85, [0.3, -0.34, 0.08]], [2.4, [0.2, -0.3, 0.3]]]);
  const armR = track([[1.2, [0, 0.26, -0.24]], [1.42, [-0.02, 0.4, -0.06]], [1.52, [-0.1, 0.44, 0.04]], [1.66, [-0.3, 0.4, 0.06]], [1.85, [-0.24, 0.42, 0]], [2.4, [0.1, 0.34, 0.25]]]);
  function striker(S, s) {
    const ph = FREQ * (s - 1.38) + 5, k = smooth(1.28, 1.42, s), d = dist(s);
    const y = mix(0.752 - 0.03 * cos(4 * PI * (ph - 0.12)), track([[1.28, 0.75], [1.45, 0.69], [1.58, 0.715], [1.72, 0.79], [1.95, 0.76], [2.4, 0.775]])(s), k);
    const sway = 0.05 * sin(2 * PI * (ph + 0.12)) * (1 - k), P = along(d, sway, y), w = sin(2 * PI * (ph + 0.08));
    const H = frame(YAW + (1 - k) * w * 0.12 + k * twist(s) * 0.5, mix(0.16, lean(s) * 0.5, k), k * tilt(s) * 0.6);
    const C = frame(YAW - (1 - k) * w * 0.26 + k * twist(s), mix(0.25, lean(s), k), k * tilt(s) + (1 - k) * w * 0.05);
    const look = ballAt(s).p, N = frame(YAW + mix(0, 0.12, k), mix(0.24, s < 1.62 ? 0.42 : -0.02, k), k * tilt(s) * 0.4);
    const foot = (p, lat) => {
      const [f, u] = cyc(p), pt = pitchAt(p - floor(p));
      return { p: along(d + f, lat, u), dir: at([0, 0, 0], HD, cos(pt), 0, -sin(pt)) };
    };
    let L = foot(ph, -0.075), R = foot(ph + 0.5, 0.08);
    if (s >= 1.38) {
      const hop = smooth(1.8, 2.02, s), a = along(dist(1.38) + 0.3, -0.1, 0.078);
      const pt = 0.9 * smooth(1.62, 1.8, s) * (1 - hop);
      L = { p: add(mix3(a, along(dist(2) - 0.06, -0.12, 0.078), hop), [0, sin(hop * PI) * 0.08 + smooth(1.64, 1.8, s) * 0.05 * (1 - hop), 0]), dir: at([0, 0, 0], HD, cos(pt), 0, -sin(pt)) };
    }
    if (s >= 1.3) {
      const [f, u] = kickFoot(s), pt = kickPitch(s);
      R = { p: along(d + f, mix(0.08, 0.1, k) - smooth(1.6, 1.8, s) * 0.16, u), dir: at([0, 0, 0], HD, cos(pt), -0.15 * k, -sin(pt)) };
    }
    const chest = mad(mad(P, H.u, 0.15), C.u, 0.2);
    const arm = (sgn, c) => {
      const t = (cos(2 * PI * (ph + c)) + 1) / 2;
      return mix3([-0.2, sgn * 0.27, -0.2], [0.34, sgn * 0.13, -0.03 + 0.03 * t], t);
    };
    const hl = mix3(arm(-1, -0.42), armL(s), k), hr = mix3(arm(1, 0.08), armR(s), k);
    figure(S, { P, H, C, N, kit: KIT.home, feet: [L, R], hands: [{ p: at(chest, C, ...hl) }, { p: at(chest, C, ...hr) }] });
    return look;
  }
  const divX = track([[1.6, 0.14], [1.74, 0.3], [1.9, 0.62], [2.06, 0.98], [2.25, 1.36], [2.5, 1.7]]);
  const divY = track([[1.6, 0.6], [1.72, 0.52], [1.88, 0.84], [2.06, 1.07], [2.25, 0.94], [2.5, 0.42]]);
  const divR = track([[1.6, 0], [1.74, 0.22], [1.9, 0.72], [2.06, 1.0], [2.25, 1.3], [2.5, 1.62]]);
  function keeper(S, s) {
    const g = smooth(1.62, 1.86, s), hop = s < 1.6 ? 0.035 * abs(sin(s * 7.4)) + 0.05 * sin(PI * clamp((s - 1.44) / 0.16)) : 0;
    const P = [divX(s), divY(s) + hop, 0.6 + 0.02 * g], roll = -divR(s);
    const H = frame(PI, mix(0.3, 0.02, g), roll), C = frame(PI + g * 0.12, mix(0.36, -0.06, g), roll * 1.06);
    const N = frame(PI + g * 0.1, mix(0.1, -0.1, g), roll * 0.82);
    const chest = mad(mad(P, H.u, 0.15), C.u, 0.2), b = ballAt(min(s, TOUCH)).p;
    const push = smooth(1.66, 1.86, s);
    // facing +z, so the figure's right hand is on the -x side
    const gl = [P[0] + 0.32, 0.078 + hop * 0.6, 0.66], gr = [P[0] - 0.32, 0.078 + hop * 0.6, 0.66];
    const pin = [0.16 - 0.32, 0.078, 0.64], pinL = [0.62, 0.078, 0.66];
    const off = smooth(1.8, 1.95, s);
    const fr = mix3(mix3(gr, pin, smooth(1.6, 1.66, s)), at(P, H, -0.12, 0.13, -0.68), smooth(1.84, 2.02, s));
    const fl = mix3(mix3(gl, pinL, smooth(1.6, 1.7, s) * (1 - off)), at(P, H, -0.18, -0.16, -0.44), smooth(1.76, 1.95, s));
    const feet = [
      { p: fl, dir: mix3([0.3, 0, 1], at([0, 0, 0], H, 0.45, 0, -0.9), g), pole: mix3([0.35, 0, 1], H.f, g) },
      { p: fr, dir: mix3([-0.3, 0, 1], at([0, 0, 0], H, 0.35, 0, -0.95), push), pole: mix3([-0.35, 0, 1], H.f, g) },
    ];
    const reach = smooth(1.66, 1.98, s), past = smooth(TOUCH - 0.004, TOUCH + 0.05, s);
    const idleL = at(chest, C, 0.24, -0.34, -0.12), idleR = at(chest, C, 0.24, 0.34, -0.12);
    const dirU = norm(sub(add(T1, [0, -0.02, 0]), chest));
    const tip = add(T1, add(mul(dirU, -0.268), [-0.03, -0.03, -0.02])), tip2 = add(T1, add(mul(dirU, -0.27), [0.09, -0.24, 0.05]));
    const drift = [divX(s) - divX(TOUCH), divY(s) - divY(TOUCH), 0];
    const hr = mix3(idleR, add(add(tip, mul(drift, 0.9)), [0, 0, -0.09 * past]), reach), hl = mix3(idleL, add(tip2, mul(drift, 0.9)), reach);
    const nat = norm(mix3([0, 0.3, 1], dirU, reach));
    figure(S, {
      P, H, C, N, kit: KIT.keeper, feet, tail: [-0.12 * g, 0.05 * g, -0.02],
      hands: [
        { p: hl, dir: nat, palm: [0, 0, 1], bend: 0.18, pole: mix3(at([0, 0, 0], C, -0.5, -0.8, -0.5), [0.5, -1, 0.1], reach) },
        { p: hr, dir: norm(add(nat, [0, 0, -0.5 * past])), palm: [0, 0, 1], bend: 0.12 + past * 1.0, pole: mix3(at([0, 0, 0], C, -0.5, 0.8, -0.5), [-0.6, 1, 0.1], reach) },
      ],
    });
    return b;
  }
  const camP = track([[0, [-1.35, 1.0, 18.2]], [0.7, [-0.75, 0.92, 15.0]], [1.3, [0.05, 0.88, 12.5]], [1.62, [0.52, 0.98, 11.6]], [1.82, [1.04, 1.16, 6.5]], [1.98, [1.16, 1.36, 3.2]], [2.1, [1.26, 1.42, 2.75]], [2.22, [1.5, 1.5, 2.2]], [2.6, [1.95, 1.62, 1.55]]]);
  const camT = track([[0, [-2.25, 0.78, 11.5]], [0.7, [-1.35, 0.82, 8.6]], [1.3, [-0.55, 0.9, 6.0]], [1.62, [-0.3, 1.0, 3.4]], [1.82, [0.95, 1.28, 0.8]], [1.98, [1.5, 1.48, 0.3]], [2.1, [1.66, 1.56, 0]], [2.22, [2.1, 1.76, -1.0]], [2.6, [2.42, 1.7, -1.3]]]);
  const tallP = track([[0, [-2.7, 1.5, 18.1]], [0.7, [-1.65, 1.5, 15.2]], [1.3, [-0.62, 1.42, 12.7]], [1.62, [-0.2, 1.4, 11.9]], [1.82, [0.92, 1.42, 7.3]], [1.98, [1.2, 1.36, 4.1]], [2.1, [1.26, 1.36, 3.65]], [2.22, [1.45, 1.42, 3.1]], [2.6, [1.9, 1.6, 2.2]]]);
  const tallT = track([[0, [-3.15, 0.3, 10]], [0.7, [-2.0, 0.3, 7.4]], [1.3, [-1.35, 0.32, 5.0]], [1.62, [-0.95, 0.45, 3.6]], [1.82, [0.95, 1.1, 0.8]], [1.98, [1.26, 1.3, 0.3]], [2.1, [1.42, 1.36, 0]], [2.22, [1.9, 1.6, -1.0]], [2.6, [2.4, 1.7, -1.3]]]);
  function fovFor(S, base = 0.74, hmin = 0.6) {
    const a = S.canvas.width / S.canvas.height;
    return max(base, 2 * atan(tan(hmin / 2) / a));
  }
  function goalScene(S, s) {
    S.begin();
    posts(S);
    lights(S);
    const cheer = smooth(NET, NET + 0.18, s);
    crowd(S, s, cheer);
    striker(S, s);
    keeper(S, s);
    const b = ballAt(s), P = b.p;
    // short burst where the glove meets the ball
    const q = (s - TOUCH) / 0.075;
    if (q > 0 && q < 1)
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * 2 * PI + 0.35, e = 1 - (1 - q) ** 2, dir = [cos(a), sin(a), 0.25], r0 = 0.15 + e * 0.2, l = 0.12 * (1 - q);
        S.cap(mad(T1, dir, r0), mad(T1, dir, r0 + l), 0.011 * (1 - q), 0.006 * (1 - q), i % 3 ? WHITE : lin("#ffd23f"), { m: 3 });
      }
    // speed lines behind the shot
    if (s > KICK + 0.03 && s < NET)
      for (let i = 0; i < 4; i++) {
        const a = ballAt(max(KICK, s - 0.016 - i * 0.003)).p, c = ballAt(max(KICK, s - 0.034 - (i % 3) * 0.008)).p, o = [cos(i * 1.7 + 0.5) * 0.08, sin(i * 1.7 + 0.5) * 0.08, 0];
        S.cap(add(a, o), add(c, o), 0.0065, 0.001, WHITE, { m: 3 });
      }
    let R = axisRot(HD.r, -(b.roll || 0));
    if (b.spin) {
      const A = axisRot(norm([0.5, 0.7, -0.35]), b.spin), Bm = R;
      R = new Array(9).fill(0);
      for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) R[c * 3 + r] += A[k * 3 + r] * Bm[c * 3 + k];
    }
    const hq = s - NET, amp = hq > 0 ? 0.52 * (1 - exp(-hq / 0.035)) * exp(-hq * 2.4) * (0.82 + 0.18 * cos(hq * 26)) : 0;
    const sh = s > KICK && s < 1.8 ? 0.05 * exp(-(s - KICK) * 16) * sin(s * 120) : hq > 0 ? 0.045 * exp(-hq * 9) * sin(hq * 90) : 0;
    const tall = 1 - smooth(0.62, 1.25, S.canvas.width / S.canvas.height);
    const eye = add(mix3(camP(s), tallP(s), tall), [sh, sh * 0.6, 0]), tgt = mix3(camT(s), tallT(s), tall);
    S.camera(eye, tgt, fovFor(S) * (1 - 0.1 * smooth(1.86, 2.02, s) + 0.1 * smooth(2.1, 2.25, s)), 0.02 * sin(s * 2));
    const f = s < 1.7 ? along(dist(s), 0.5) : [1.2, 0, 0.2];
    S.render({ ball: { p: P, r: BR, R }, box: s < 1.7 ? [f[0], f[2], 2.6] : [1.2, 0.6, 3.4], hit: [...T2, amp], hitDir: norm([0.24, 0.1, -0.95]) });
    return P;
  }
  return { create, KITS: KIT, ik, arena, goalScene, figure, posts, lights, crowd, frame, at, track, axisRot, fovFor, KIT, lin, BR, util: { add, sub, mul, mad, norm, mix3, smooth, cross, dot } };
})();
