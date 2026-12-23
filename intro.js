"use strict";
// Opening sequence: dribble, shot, fingertips, goal. "GOAL!" then covers the screen and folds
// into the Goal-to-Goal wordmark, which lands in the page header.
// The letters are skeletons drawn with one round stroke, so every glyph can stretch and morph.
const Intro = (() => {
  const { PI, sin, cos, min, max, abs, pow, round, hypot } = Math;
  const clamp = (x) => min(1, max(0, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, d) => clamp((t - a) / d);
  const inOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - pow(-2 * x + 2, 3) / 2);
  const out = (x) => 1 - pow(1 - x, 4);
  const back = (x) => 1 + 2.1 * pow(x - 1, 3) + 1.1 * pow(x - 1, 2);
  const night = document.documentElement.dataset.theme === "dark";
  const GREEN = night ? "#00704A" : "#02A262", INK = night ? "#E9F0EC" : "#16201B", BRAND = "#00A35C", PATCH = "#00603A";

  /* ---------- skeleton letters ---------- */
  const line = (x0, y0, x1, y1, n) => Array.from({ length: n }, (_, i) => [mix(x0, x1, i / (n - 1)), mix(y0, y1, i / (n - 1))]);
  const arc = (cx, cy, r, a0, a1, n) => Array.from({ length: n }, (_, i) => ((a) => [cx + r * cos(a), cy + r * sin(a)])((mix(a0, a1, i / (n - 1)) * PI) / 180));
  const box = (x, y, w, h, s) => {
    const X0 = x + s / 2, X1 = x + w - s / 2, Y0 = y + s / 2, Y1 = y + h - s / 2, r = min(X1 - X0, Y1 - Y0) / 2;
    return { X0, X1, Y0, Y1, r, cx: (X0 + X1) / 2 };
  };
  const glyph = {
    G(x, y, w, h, s, bar = 0.5) {
      const b = box(x, y, w, h, s), yb = max(b.Y0 + b.r, min(b.Y1 - b.r, y + h * bar)) + s * 0.04;
      return [[...arc(b.cx, b.Y0 + b.r, b.r, -36, -90, 8), ...arc(b.cx, b.Y0 + b.r, b.r, -90, -180, 12), ...line(b.X0, b.Y0 + b.r, b.X0, b.Y1 - b.r, 6), ...arc(b.cx, b.Y1 - b.r, b.r, 180, 0, 24), ...line(b.X1, b.Y1 - b.r, b.X1, yb, 6), ...line(b.X1, yb, min(b.X1 - s * 0.1, max(b.cx + s * 0.16, b.X0 + s * 1.24)), yb, 6)]];
    },
    O(x, y, w, h, s) {
      const b = box(x, y, w, h, s);
      return [[...arc(b.cx, b.Y0 + b.r, b.r, -90, -180, 12), ...line(b.X0, b.Y0 + b.r, b.X0, b.Y1 - b.r, 6), ...arc(b.cx, b.Y1 - b.r, b.r, 180, 0, 24), ...line(b.X1, b.Y1 - b.r, b.X1, b.Y0 + b.r, 6), ...arc(b.cx, b.Y0 + b.r, b.r, 0, -90, 12)]];
    },
    A(x, y, w, h, s) {
      const b = box(x, y, w, h, s), yb = mix(b.Y0 + b.r, b.Y1, 0.42);
      return [[...line(b.X0, b.Y1, b.X0, b.Y0 + b.r, 8), ...arc(b.cx, b.Y0 + b.r, b.r, 180, 270, 12), ...arc(b.cx, b.Y0 + b.r, b.r, 270, 360, 12), ...line(b.X1, b.Y0 + b.r, b.X1, b.Y1, 8)], line(b.X0, yb, b.X1, yb, 4)];
    },
    a(x, y, w, h, s) {
      const b = box(x, y, w, h, s), cy = b.Y0 + b.r;
      return [[...arc(b.cx, cy, b.r, 90, 180, 8), ...arc(b.cx, cy, b.r, 180, 270, 12), ...arc(b.cx, cy, b.r, 270, 360, 12), ...arc(b.cx, cy, b.r, 360, 450, 8)], line(b.X1, b.Y0 + s * 0.02, b.X1, b.Y1, 4)];
    },
    L(x, y, w, h, s) {
      const b = box(x, y, w, h, s);
      return [[...line(b.X0, b.Y0, b.X0, b.Y1, 10), ...line(b.X0, b.Y1, b.X1, b.Y1, 6)]];
    },
    l(x, y, w, h, s) {
      return this.L(x, y, s, h, s);
    },
    t(x, y, w, h, s, xh) {
      const cx = x + w * 0.44, yb = y + h - xh + s * 0.5;
      return [line(cx, y + s / 2, cx, y + h - s / 2, 6), line(x + s / 2, yb, x + w - s / 2, yb, 4)];
    },
    "-"(x, y, w, h, s) {
      return [line(x + s / 2, y, x + w - s / 2, y, 8)];
    },
  };
  // Wordmark metrics, in x-heights. Baseline at y = 0.
  const M = { s: 0.262, cap: 1.42, asc: 1.46 };
  function wordmark(x, base, u) {
    const s = M.s * u, letters = [];
    let cx = x;
    const put = (ch, w, h, gap, extra) => {
      letters.push({ ch, x: cx, w: w * u, p: glyph[ch] ? glyph[ch](cx, base - h * u, w * u, h * u, s, extra) : null });
      cx += (w + gap) * u;
    };
    const goal = (last) => (put("G", 1.42, 1.42, 0.075), put("O", 1.03, 1.03, 0.075), put("a", 1.03, 1.03, 0.13), put("l", M.s, M.asc, last ? 0 : 0.17));
    const dash = (gap) => {
      letters.push({ ch: "-", x: cx, w: 0.48 * u, p: glyph["-"](cx, base - 0.5 * u, 0.48 * u, 0, s) });
      cx += (0.48 + gap) * u;
    };
    goal();
    dash(0.1);
    letters.push({ ch: "t", x: cx, w: 0.68 * u, p: glyph.t(cx, base - 1.34 * u, 0.68 * u, 1.34 * u, s, 1.03 * u) });
    cx += 0.735 * u;
    letters.push({ ch: "ball", x: cx, w: 1.03 * u, c: [cx + 0.515 * u, base - 0.515 * u], r: 0.515 * u });
    cx += 1.13 * u;
    dash(0.13);
    goal(true);
    return { letters, w: cx - x, s };
  }
  const UNIT = wordmark(0, 0, 1).w;

  function stroke(g, paths, w, color, trim = 1) {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.lineCap = g.lineJoin = "round";
    for (const p of paths) {
      const n = trim >= 1 ? p.length : max(1, round(p.length * trim));
      g.beginPath();
      p.slice(0, n).forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
      if (n === 1) g.lineTo(p[0][0] + 0.01, p[0][1]);
      g.stroke();
    }
  }
  function ball(g, x, y, r, rot, face, patch) {
    g.save();
    g.translate(x, y);
    g.beginPath();
    g.arc(0, 0, r, 0, 2 * PI);
    g.fillStyle = face;
    g.fill();
    g.clip();
    g.rotate(rot);
    g.fillStyle = g.strokeStyle = patch;
    const small = r < 11, k = small ? 0.5 : 0.4;
    const pent = (cx, cy, q, a) => {
      g.beginPath();
      for (let i = 0; i < 5; i++) g[i ? "lineTo" : "moveTo"](cx + q * cos(a + (i * 2 * PI) / 5), cy + q * sin(a + (i * 2 * PI) / 5));
      g.closePath();
      g.fill();
    };
    pent(0, 0, r * k, -PI / 2);
    if (!small)
      for (let i = 0; i < 5; i++) {
        const a = -PI / 2 + (i * 2 * PI) / 5;
        g.lineWidth = r * 0.07;
        g.beginPath();
        g.moveTo(cos(a) * r * k, sin(a) * r * k);
        g.lineTo(cos(a) * r * 0.78, sin(a) * r * 0.78);
        g.stroke();
        pent(cos(a) * r * 1.02, sin(a) * r * 1.02, r * 0.36, a + PI);
      }
    if (!small) {
      g.beginPath();
      g.arc(0, 0, r * 0.945, 0, 2 * PI);
      g.lineWidth = r * 0.12;
      g.strokeStyle = face;
      g.stroke();
    }
    g.restore();
  }
  const lerpPaths = (a, b, t) => a.map((p, i) => p.map((q, j) => [mix(q[0], b[i][j][0], t), mix(q[1], b[i][j][1], t)]));

  /* ---------- timeline ---------- */
  const COVER = 1.98, MORPH = COVER + 0.84, LEAVE = COVER + 1.6, END = LEAVE + 0.46;
  let timeMap;
  function rrect(g, x, y, w, h, r) {
    g.beginPath();
    g.roundRect ? g.roundRect(x, y, w, h, max(0, min(r, w / 2, h / 2))) : g.rect(x, y, w, h);
  }
  // One frame of the type layer. o: W,H in css px, from = ball position, header/hero = landing rects
  function drawType(g, t, o) {
    const { W, H, from } = o;
    g.clearRect(0, 0, W, H);
    if (t < COVER) return;
    const T = t - COVER, wide = W > H;
    const leave = inOut(seg(t, LEAVE, END - LEAVE));
    // green ground
    g.fillStyle = GREEN;
    const R = hypot(max(from[0], W - from[0]), max(from[1], H - from[1])) * 1.02, open = inOut(seg(T, 0, 0.3));
    const hero = o.hero || { x: W * 0.5, y: H * 1.02, w: 0, h: 0, r: 0 };
    const ground = () => {
      if (!leave) {
        g.beginPath();
        g.arc(from[0], from[1], max(0, R * open), 0, 2 * PI);
      } else rrect(g, mix(0, hero.x, leave), mix(0, hero.y, leave), mix(W, hero.w, leave), mix(H, hero.h, leave), mix(0, hero.r, min(1, leave * 2)));
    };
    g.save();
    if (leave > 0.72) g.globalAlpha = 1 - (leave - 0.72) / 0.28;
    ground();
    g.fill();
    g.restore();

    // big letters: one row on wide screens, GO / AL! on tall ones
    const pad = W * 0.032, gap = W * (wide ? 0.017 : 0.026), top = H * (wide ? 0.07 : 0.06);
    const rows = wide ? [[1.06, 1.06, 1.04, 0.88, 0.42]] : [[1, 1], [0.94, 0.74, 0.36]];
    const rowH = (H - top * 2 - gap * (rows.length - 1)) / rows.length, slots = [];
    rows.forEach((r, i) => {
      const unit = (W - pad * 2 - gap * (r.length - 1)) / r.reduce((a, b) => a + b);
      let x = pad;
      r.forEach((c) => (slots.push({ x, w: c * unit, y: top + i * (rowH + gap), h: rowH, unit }), (x += c * unit + gap)));
    });
    const S = min(...slots.map((q) => q.unit)) * (wide ? 0.41 : 0.355);
    // small letters
    const u0 = min((W * (wide ? 0.6 : 0.84)) / UNIT, 84), m0 = wordmark((W - UNIT * u0) / 2, H * 0.5 + u0 * 0.6, u0);
    const hd = o.header, u1 = hd ? hd.w / UNIT : u0;
    const u = mix(u0, u1, leave), mk = leave ? wordmark(mix((W - UNIT * u0) / 2, hd ? hd.x : (W - UNIT * u0) / 2, leave), mix(H * 0.5 + u0 * 0.6, hd ? hd.base : H * 0.4, leave), u) : m0;
    const spinBase = 9.4;

    const paint = (ink, face, patch) => {
      ["G", "O", "A", "L"].forEach((ch, i) => {
        const q = slots[i], rise = back(seg(T, 0.05 + i * 0.05, 0.44)), k = inOut(seg(t, MORPH + i * 0.035, 0.42));
        if (rise < 0.001) return;
        const h = max(S, q.h * rise), y = i % 2 ? q.y : q.y + q.h - h, tgt = mk.letters[i];
        const big = glyph[ch](q.x, y, q.w, h, S, ch === "G" ? 0.56 : undefined);
        stroke(g, k >= 1 ? tgt.p : k > 0 ? lerpPaths(big, tgt.p, k) : big, mix(S, mk.s, k), ink);
      });
      // exclamation mark: stem becomes the hyphen, the ball rolls on and becomes the "o" of "to"
      const q = slots[4], cx = q.x + q.w / 2, rb = min(q.w * 0.6, S * 0.66), rise = back(seg(T, 0.24, 0.42)), k = inOut(seg(t, MORPH + 0.12, 0.4));
      const yb = q.y + q.h - rb, drop = seg(T, 0.3, 0.34), by = mix(-rb * 2, yb, drop < 0.62 ? pow(drop / 0.62, 2) : 1) - (drop > 0.62 ? sin(((drop - 0.62) / 0.38) * PI) * rb * 0.7 : 0);
      if (rise > 0.001) {
        const h = max(S, (q.h - rb * 2 - S * 0.34) * rise), stem = [line(cx, q.y + S / 2, cx, q.y + h - S / 2, 8)], turn = lerpPaths(stem, mk.letters[4].p, k);
        stroke(g, k > 0 ? turn : stem, mix(S, mk.s, k), ink);
      }
      const roll = inOut(seg(t, MORPH + 0.06, 0.52)), o2 = mk.letters[6];
      if (drop > 0) {
        const bx = mix(cx, o2.c[0], roll), yy = mix(by, o2.c[1], roll) - sin(roll * PI) * u0 * 1.5, rr = mix(rb, o2.r, roll);
        ball(g, bx, yy, rr, mix(0.5 + drop * 2, -spinBase, roll) + spinBase, face, patch);
      }
      // the rest is written in after the ball
      [[5, 0.4], [7, 0.44], [8, 0.46], [9, 0.5], [10, 0.54], [11, 0.58]].forEach(([i, d]) => {
        const q = seg(t, MORPH + d, 0.2);
        if (q > 0) stroke(g, mk.letters[i].p, mk.s * min(1, 0.35 + q), ink, out(q));
      });
    };
    if (!leave) {
      g.save();
      ground();
      g.clip();
      paint("#fff", "#fff", PATCH);
      g.restore();
      return;
    }
    // white on the green, ink once a letter leaves it
    g.save();
    ground();
    g.clip();
    paint("#fff", "#fff", PATCH);
    g.restore();
    g.save();
    ground();
    g.rect(-10, -10, W + 20, H + 20);
    g.clip("evenodd");
    paint(INK, BRAND, "#fff");
    g.restore();
  }

  function sceneTime(t) {
    timeMap ||= Stage3D.track([[0, 0.55], [0.5, 1.05], [0.9, 1.44], [1.18, 1.665], [1.47, 1.965], [1.9, 2.115], [1.98, 2.165], [2.35, 2.32]]);
    return timeMap(t);
  }

  /* ---------- player ---------- */
  function build(root, { number = 10, keep = false } = {}) {
    const stage = document.createElement("canvas"), type = document.createElement("canvas");
    stage.className = "intro-stage";
    type.className = "intro-type";
    root.prepend(stage, type);
    const g = type.getContext("2d");
    let W, H, D, S = null, from = null, scale = 1;
    const fit = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      D = min(window.devicePixelRatio || 1, 2);
      type.width = round(W * D);
      type.height = round(H * D);
      const k = min(D, 2300 / max(W, H)) * scale;
      stage.width = round(W * k);
      stage.height = round(H * k);
    };
    fit();
    try {
      S = typeof Stage3D === "undefined" ? null : Stage3D.create(stage, { number, keep, night });
      if (S) Stage3D.arena(S);
    } catch (e) {
      S = null;
    }
    const rects = { header: null, hero: null };
    return {
      get gl() { return !!S; },
      fit,
      rects,
      lower() { scale = 0.66; fit(); },
      seek(t) {
        if (S && t < COVER + 0.34) {
          const p = Stage3D.goalScene(S, sceneTime(t)), q = S.project(p);
          if (t < COVER + 0.12 || !from) from = [clamp(q[0]) * W, clamp(q[1]) * H];
        }
        stage.style.visibility = S && t < COVER + 0.34 ? "visible" : "hidden";
        g.setTransform(D, 0, 0, D, 0, 0);
        drawType(g, t, { W, H, from: from || [W * 0.62, H * 0.42], ...rects });
      },
      destroy() { S?.destroy(); stage.remove(); type.remove(); },
    };
  }

  // targets(): { header: {x, base, w}, hero: {x, y, w, h, r} } measured when the type leaves
  // ready(): the page behind is drawn. The type waits on the wordmark until it is.
  function play({ root, number, targets, ready, onReveal, onDone }) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const P = build(root, { number });
    let t = calm ? LEAVE - 0.7 : P.gl ? 0 : COVER, last = 0, raf = 0, revealed = false, over = false, slow = 0, frames = 0;
    const finish = () => {
      if (over) return;
      over = true;
      cancelAnimationFrame(raf);
      removeEventListener("resize", P.fit);
      P.destroy();
      onDone?.();
    };
    const step = (now) => {
      if (over) return;
      const dt = last ? min(0.05, (now - last) / 1000) : 0;
      if (last && t < 0.6) {
        frames++;
        if (now - last > 34) slow++;
        if (frames === 8 && slow > 4) P.lower();
      }
      last = now;
      t += dt;
      if (t >= LEAVE && !revealed && ready && !ready()) t = LEAVE - 0.001;
      if (t >= LEAVE && !revealed) {
        revealed = true;
        root.classList.add("leaving");
        Object.assign(P.rects, targets?.() || {});
        onReveal?.();
      }
      if (t >= END) return finish();
      try {
        P.seek(t);
      } catch (e) {
        return finish(); // 그리다가 막히면 장면을 접고 홈을 보여 준다
      }
      raf = requestAnimationFrame(step);
    };
    addEventListener("resize", P.fit);
    P.seek(t);
    root.classList.add("ready");
    raf = requestAnimationFrame(step);
    return {
      skip() {
        if (t < LEAVE) (t = LEAVE - 0.001), (last = 0);
      },
      finish,
    };
  }
  return { play, build, wordmark, drawType, ball, stroke, UNIT, M, COVER, MORPH, LEAVE, END, glyph };
})();
