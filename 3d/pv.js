// Fotowoltaika 10 kWp na gruncie: 2 stoly po 12 paneli 420 W (1,13 x 1,76 m), nachylenie 30 st. na S, ok. 10 m na zachod od budynku.
window.PV = A => {
  const Y0 = .6, KAT = Math.PI / 6, sn = Math.sin(KAT), cs = Math.cos(KAT), PW = 1.134, PH = 1.762, L = .02, XL = -17.1;
  const STOLY = [1.5, 10.5]; // z dolnej krawedzi
  const nowa = () => ({ p: [], n: [], u: [], i: [] });
  // prostopadloscian w ukladzie f(u,v,w) -> [x,y,z], d(...) -> kierunek
  const box = (g, f, d, a, b, uv, bezGory) => {
    const S = [[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]], [[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]], [[1,0,0],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]], [[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]], [[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]], [[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]]];
    S.forEach(([n, q], s) => { if (uv && s || bezGory && !s) return; const k = g.p.length / 3; q.forEach((c, j) => { g.p.push(...f(...c.map((t, m) => a[m] + t * (b[m] - a[m])))); g.n.push(...d(...n)); g.u.push(j === 1 || j === 2 ? 1 : 0, j > 1 ? 1 : 0); }); g.i.push(k, k + 1, k + 2, k, k + 2, k + 3); });
  };
  const szklo = nowa(), alu = nowa(), stal = nowa(), skrz = nowa(), kabel = nowa(), W = (x, y, z) => [x, y, z];
  for (const z0 of STOLY) {
    const f = (u, v, w) => [XL + u, Y0 + v * sn + w * cs, z0 - v * cs + w * sn], d = (u, v, w) => [u, v * sn + w * cs, -v * cs + w * sn];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const u = c * (PW + L), v = r * (PH + L); box(alu, f, d, [u, v, 0], [u + PW, v + PH, .037], false, true); box(szklo, f, d, [u, v, 0], [u + PW, v + PH, .037], true); }
    const B = 6 * (PW + L) - L; for (const v of [.4, 1.36, 2.18, 3.14]) box(stal, f, d, [-.05, v - .02, -.06], [B + .05, v + .02, 0]);
    for (const u of [.6, B / 2, B - .6]) { box(stal, f, d, [u - .03, .15, -.14], [u + .03, 3.4, -.06]);
      for (const v of [.55, 2.95]) { const t = f(u, v, -.14); box(stal, W, W, [t[0] - .04, -.2, t[2] - .04], [t[0] + .04, t[1], t[2] + .04]); } }
  }
  // falownik na tylnym slupie stolu N
  box(skrz, W, W, [-11.1, .75, -1.32], [-10.6, 1.4, -1.12]);
  // kabel do rozdzielnicy w maszynowni (warstwa Prad)
  const k = .045, tr = [[-13.6, 9, .3], [-9.7, 9, .3], [-9.7, 1.15, .3], [2.3, 1.15, .3]]; for (let i = 0; i < 3; i++) { const [a, b] = [tr[i], tr[i + 1]]; box(kabel, W, W, [Math.min(a[0], b[0]) - k, .1, Math.min(a[1], b[1]) - k], [Math.max(a[0], b[0]) + k, .1 + 2 * k, Math.max(a[1], b[1]) + k]); }
  box(kabel, W, W, [-10.85 - k, .1, -1.2 - k], [-10.85 + k, .8, -1.2 + k]); box(kabel, W, W, [-10.85, .1, -1.2 - k], [-9.7 + k, .1 + 2 * k, -1.2 + k]); box(kabel, W, W, [-9.7 - k, .1, -1.2], [-9.7 + k, .1 + 2 * k, 1.15]); box(kabel, W, W, [2.3 - k, .1, 1.15 - k], [2.3 + k, 1.3, 1.15 + k]);
  // ogniwa
  const c = document.createElement("canvas"); c.width = 384; c.height = 596; const g = c.getContext("2d"); g.fillStyle = "#aeb6bb"; g.fillRect(0, 0, 384, 596); g.fillStyle = "#1a2536"; g.fillRect(7, 7, 370, 582);
  for (let x = 0; x < 6; x++) for (let y = 0; y < 18; y++) { const X = 11 + x * 60.6, Y = 11 + y * 31.7 + (y > 8 ? 5 : 0), q = g.createLinearGradient(X, Y, X + 58, Y + 29); q.addColorStop(0, "#0c1a33"); q.addColorStop(1, "#12264a"); g.fillStyle = q; g.fillRect(X, Y, 58.4, 29.6); g.fillStyle = "#5b6f8c55"; for (let m = 1; m < 6; m++) g.fillRect(X + m * 9.7, Y, .8, 29.6); }
  const t = new A.Texture(c); t.colorSpace = A.SRGB; t.anisotropy = 8; t.generateMipmaps = true; t.needsUpdate = true;
  const siatka = (b, m) => { const G = new A.Geometry(); G.setAttribute("position", new A.Attribute(new Float32Array(b.p), 3)); G.setAttribute("normal", new A.Attribute(new Float32Array(b.n), 3)); G.setAttribute("uv", new A.Attribute(new Float32Array(b.u), 2)); G.setIndex(b.i); const o = new A.Mesh(G, new A.Std(m)); o.castShadow = o.receiveShadow = true; return o; };
  const kab = siatka(kabel, { color: 0xffa928, emissive: 0xff9a10, emissiveIntensity: .7, roughness: .6 }); kab.castShadow = false;
  return { bryla: [siatka(szklo, { map: t, color: 0xffffff, roughness: .18, metalness: .25 }), siatka(alu, { color: 0xb9c0c4, roughness: .4, metalness: .7 }), siatka(stal, { color: 0x9aa2a6, roughness: .5, metalness: .6 }), siatka(skrz, { color: 0xe9edef, roughness: .5 })], kabel: kab };
};
