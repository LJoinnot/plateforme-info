// rendu.js — Dessin des scènes d'AstroStudio sur un canvas : 2D (de face ou de dessus), 2D isométrique et 3D (petites boîtes en
// perspective). Les personnages et les meubles sont des images en pixels dessinées ici (aucun fichier image).
// Un « dessin » reçoit une Machine (modules/unity/js/moteur/astro-moteur.js), à l'arrêt ou en train de jouer.

// Images : une lettre = une couleur de la palette, un point = transparent, « * » = la couleur choisie dans l'Inspector
const PAL = { n: "#1e293b", g: "#94a3b8", G: "#cbd5e1", b: "#f8fafc", p: "#fcd9b6", m: "#8b5a2b", M: "#5b3a1a", j: "#fde047", J: "#ca8a04", r: "#ef4444", v: "#22c55e", V: "#166534", c: "#38bdf8", C: "#0369a1", o: "#fb923c" };
const IMAGES = {
  eleve: ["...nnnn...", "..nMMMMn..", "..MppppM..", "..pnppnp..", "..pppppp..", "...pppp...", "..******..", ".********.", ".p******p.", ".p******p.", "...CCCC...", "...C..C...", "...C..C...", "...n..n..."],
  gardien: ["..CCCCCC..", ".CCCjjCCC.", "..pppppp..", "..pnppnp..", "..pppppp..", "..pMMMMp..", ".********.", "**********", "p********p", "p***jj***p", "...nnnn...", "...n..n...", "...n..n...", "..nn..nn.."],
  porte: ["MMMMMMMMMM", "M********M", "M*GGGGGG*M", "M*GccccG*M", "M*GccccG*M", "M*GGGGGG*M", "M********M", "M******jjM", "M******jjM", "M********M", "M********M", "M********M", "M********M", "MMMMMMMMMM"],
  casier: ["nnnnnnnnnn", "n***nn***n", "n*n*nn*n*n", "n***nn***n", "n*n*nn*n*n", "n***nn***n", "n**jnnj**n", "n***nn***n", "n***nn***n", "n***nn***n", "n***nn***n", "n***nn***n", "nnnnnnnnnn", "n.n....n.n"],
  cle: ["..........", "..jjj.....", ".jJ.Jj....", ".j...jjjjj", ".jJ.JjJJJJ", "..jjj..j.j", "..JJJ..J.J", ".........."],
  livre: ["..........", ".********.", ".*bbbbbb*.", ".********.", ".***jj***.", ".***jj***.", ".********.", ".*GGGGGG*.", ".********.", ".........."],
  table: ["..........", "mmmmmmmmmm", "MMMMMMMMMM", ".M......M.", ".M......M.", ".M......M.", ".M......M.", ".M......M."],
  mur: ["****n*****", "****n*****", "****n*****", "nnnnnnnnnn", "*n*****n**", "*n*****n**", "*n*****n**", "nnnnnnnnnn"],
  sol: ["*********n", "*********n", "*********n", "*********n", "*********n", "*********n", "*********n", "nnnnnnnnnn"],
  etoile: ["....jj....", "....jj....", "...jjjj...", "jjjjjjjjjj", ".jjjjjjjj.", "..jjjjjj..", "..jjjjjj..", ".jjjJJjjj.", ".jjJ..Jjj.", ".J......J."],
  bulle: [".bbbbbbbb.", "bbbbbbbbbb", "bnnbnnbnnb", "bnnbnnbnnb", "bbbbbbbbbb", ".bbbbbbbb.", "...bb.....", "..bb......"],
};
export const SPRITES = { eleve: "Élève", gardien: "Surveillant", porte: "Porte", casier: "Casier", cle: "Clé", livre: "Livre", table: "Table", mur: "Mur", sol: "Sol", etoile: "Étoile", bulle: "Bulle", carre: "Carré", "sol-iso": "Tuile iso", "bloc-iso": "Bloc iso" };
const cache = new Map();
function teinte(hex, k) { const n = parseInt((hex || "#ffffff").slice(1), 16), f = (x) => Math.max(0, Math.min(255, Math.round(x * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
function image(nom, couleur) {
  const cle = nom + couleur;
  if (cache.has(cle)) return cache.get(cle);
  const t = IMAGES[nom], c = document.createElement("canvas");
  c.width = t[0].length; c.height = t.length;
  const x = c.getContext("2d");
  t.forEach((l, j) => [...l].forEach((q, i) => { if (q === ".") return; x.fillStyle = q === "*" ? couleur : PAL[q]; x.fillRect(i, j, 1, 1); }));
  if (cache.size > 300) cache.clear();
  cache.set(cle, c); return c;
}

const couleurs = new Map(), pinceau = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
export class Rendu {
  constructor(canvas, vue) { this.canvas = canvas; this.vue = vue; this.cam = { x: 0, y: 0, u: 40 }; this.orbite = { lacet: 35, tangage: 38, dist: 16, cible: [0, 0, 0] }; }
  /** Règle la taille du canvas sur sa place à l'écran. */
  tailler() {
    const c = this.canvas, d = Math.min(2, window.devicePixelRatio || 1), l = c.clientWidth || 600, h = c.clientHeight || 340;
    if (c.width !== Math.round(l * d) || c.height !== Math.round(h * d)) { c.width = Math.round(l * d); c.height = Math.round(h * d); }
    this.d = d; this.l = l; this.h = h;
  }
  /** Cadre la vue Scène sur tous les objets. */
  cadrer(m) {
    this.tailler();
    let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    m.objets.forEach((o) => { if (o.comps.every((c) => ["Camera", "Light", "TextMeshProUGUI"].includes(c.$type)) && o.comps.length) return; const p = m.monde(o), e = m.echMonde(o); ["x", "y", "z"].forEach((k, i) => { a[i] = Math.min(a[i], p[k] - Math.abs(e[k]) / 2); b[i] = Math.max(b[i], p[k] + Math.abs(e[k]) / 2); }); });
    if (a[0] > b[0]) { a = [-5, -3, -5]; b = [5, 3, 5]; }
    this.cam = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 + (this.vue === "iso" ? 0.4 : 0), u: Math.max(12, Math.min(90, this.l / (b[0] - a[0] + 2), this.h / (b[1] - a[1] + 2))) };
    this.orbite.cible = [(a[0] + b[0]) / 2, Math.min(1, (a[1] + b[1]) / 2), (a[2] + b[2]) / 2];
    this.orbite.dist = Math.max(8, Math.hypot(b[0] - a[0], b[2] - a[2]) * 1.05);
  }
  versEcran(x, y) { return [this.l / 2 + (x - this.cam.x) * this.cam.u, this.h / 2 - (y - this.cam.y) * this.cam.u]; }
  versMonde(px, py) { return [this.cam.x + (px - this.l / 2) / this.cam.u, this.cam.y - (py - this.h / 2) / this.cam.u]; }

  /** jeu = vraie vue du joueur (caméra de la scène) ; sinon vue Scène avec contours des colliders et sélection. */
  dessiner(m, { jeu = false, selection = null } = {}) {
    this.tailler();
    const x = this.canvas.getContext("2d");
    x.setTransform(this.d, 0, 0, this.d, 0, 0); x.imageSmoothingEnabled = false;
    x.fillStyle = this.vue === "3d" ? "#7fb2e5" : jeu ? "#27364f" : "#2b303b"; x.fillRect(0, 0, this.l, this.h);
    const cam = m.objets.find((o) => o.vivant && o.comps.some((c) => c.$type === "Camera"));
    if (this.vue === "3d") this.dessiner3d(x, m, jeu, selection, cam);
    else {
      const garde = this.cam;
      if (jeu && cam) { const p = m.monde(cam), t = cam.comps.find((c) => c.$type === "Camera").taille || 5; this.cam = { x: p.x, y: p.y, u: this.h / (2 * t) }; }
      this.dessiner2d(x, m, jeu, selection);
      if (jeu) this.cam = garde;
    }
    this.interface(x, m);
    if (jeu && !cam) this.message(x, "Aucune caméra dans la scène");
  }
  message(x, t) { x.fillStyle = "#000a"; x.fillRect(0, this.h / 2 - 18, this.l, 36); x.fillStyle = "#fff"; x.font = "600 15px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, this.l / 2, this.h / 2, this.l - 20); }

  visibles(m, types) { return m.objets.filter((o) => o.vivant && m.actif(o)).map((o) => ({ o, r: o.comps.find((c) => types.includes(c.$type)), p: m.monde(o), e: m.echMonde(o), a: m.rotMonde(o) })); }

  dessiner2d(x, m, jeu, selection) {
    const iso = this.vue === "iso", u = this.cam.u;
    if (!jeu) this.grille(x, iso);
    const l = this.visibles(m, ["SpriteRenderer"]).filter((k) => k.r && k.r.active);
    l.sort((a, b) => (a.r.ordre || 0) - (b.r.ordre || 0) || (iso ? b.p.y - a.p.y : 0) || b.p.z - a.p.z);
    l.forEach(({ r, p, e, a }) => {
      const [sx, sy] = this.versEcran(p.x, p.y), w = Math.abs(e.x) * u, h = Math.abs(e.y) * u, coul = r.couleur || "#ffffff";
      x.save(); x.translate(sx, sy); x.globalAlpha = r.alpha === undefined ? 1 : r.alpha;
      if (a.z) x.rotate(-a.z * Math.PI / 180);
      if ((r.miroir ? -1 : 1) * Math.sign(e.x || 1) < 0) x.scale(-1, 1);
      const s = r.sprite || "carre";
      if (s === "sol-iso" || s === "bloc-iso") this.tuile(x, w, h, coul, s === "bloc-iso");
      else if (IMAGES[s]) {
        const im = image(s, coul);
        if (iso) { const hh = w * im.height / im.width; x.fillStyle = "#0005"; x.beginPath(); x.ellipse(0, 0, w * 0.38, w * 0.17, 0, 0, 7); x.fill(); x.drawImage(im, -w / 2, -hh * (h / w), w, hh * (h / w)); }
        else if (s === "mur" || s === "sol") this.paver(x, im, w, h, u);
        else if ((s === "porte" || s === "casier") && h > w) x.drawImage(im, -w / 2, -h / 2, w, h); // porte et casier remplissent leur collider
        else { const k = Math.min(w / im.width, h / im.height); x.drawImage(im, -im.width * k / 2, h / 2 - im.height * k, im.width * k, im.height * k); }
      } else { x.fillStyle = coul; x.fillRect(-w / 2, -h / 2, w, h); }
      x.restore();
    });
    if (jeu) return;
    m.objets.forEach((o) => {
      if (!o.vivant || !m.actif(o)) return;
      o.comps.forEach((c) => {
        if (!/Collider/.test(c.$type)) return;
        const b = m.boite(o, c), [x0, y0] = this.versEcran(b.min[0], b.max[1]), [x1, y1] = this.versEcran(b.max[0], b.min[1]);
        x.strokeStyle = /2D$/.test(c.$type) ? "#4ade80" : "#f87171"; x.lineWidth = o.id === selection ? 2 : 1; x.setLineDash(c.declencheur ? [5, 4] : []); x.strokeRect(x0, y0, x1 - x0, y1 - y0); x.setLineDash([]);
      });
      if (o.id === selection) {
        const p = m.monde(o), [sx, sy] = this.versEcran(p.x, p.y);
        x.lineWidth = 3; x.strokeStyle = "#ef4444"; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + 34, sy); x.stroke(); x.strokeStyle = "#22c55e"; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx, sy - 34); x.stroke(); x.fillStyle = "#fb923c"; x.fillRect(sx - 4, sy - 4, 8, 8);
      }
      const cam = o.comps.find((c) => c.$type === "Camera");
      if (cam) { const p = m.monde(o), t = cam.taille || 5, r = this.l / this.h, [x0, y0] = this.versEcran(p.x - t * r, p.y + t); x.strokeStyle = "#e2e8f088"; x.lineWidth = 1; x.strokeRect(x0, y0, 2 * t * r * u, 2 * t * u); }
    });
  }
  paver(x, im, w, h, u) { // un mur ou un sol étiré se répète (comme des tuiles) au lieu de se déformer
    const nx = Math.max(1, Math.round(w / u)), ny = Math.max(1, Math.round(h / u)), tw = w / nx, th = h / ny;
    if (nx * ny > 900) { x.drawImage(im, -w / 2, -h / 2, w, h); return; }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) x.drawImage(im, Math.floor(-w / 2 + i * tw), Math.floor(-h / 2 + j * th), Math.ceil(tw) + 1, Math.ceil(th) + 1);
  }
  tuile(x, w, h, coul, bloc) { // losange (largeur = 2 × hauteur) ; bloc : posé sur sa case
    const haut = bloc ? w * 0.55 : 0, dy = h / 2, L = w / 2;
    const los = (y, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, y - dy); x.lineTo(L, y); x.lineTo(0, y + dy); x.lineTo(-L, y); x.closePath(); x.fill(); };
    if (bloc) {
      x.fillStyle = teinte(coul, 0.55); x.beginPath(); x.moveTo(-L, 0); x.lineTo(0, dy); x.lineTo(0, dy - haut); x.lineTo(-L, -haut); x.closePath(); x.fill();
      x.fillStyle = teinte(coul, 0.75); x.beginPath(); x.moveTo(L, 0); x.lineTo(0, dy); x.lineTo(0, dy - haut); x.lineTo(L, -haut); x.closePath(); x.fill();
    }
    los(-haut, coul); x.strokeStyle = "#0004"; x.lineWidth = 1; x.stroke();
  }
  grille(x, iso) {
    const u = this.cam.u, [gx, hy] = this.versMonde(0, 0), [dx, by] = this.versMonde(this.l, this.h);
    x.strokeStyle = "#ffffff14"; x.lineWidth = 1; x.beginPath();
    if (iso) { const n = Math.ceil((dx - gx) + 2 * (hy - by)) + 2, cx = Math.floor(gx); for (let i = -n; i < n * 2; i++) { let a = this.versEcran(cx + i, by), b = this.versEcran(cx + i + 2 * (hy - by), hy); x.moveTo(...a); x.lineTo(...b); b = this.versEcran(cx + i - 2 * (hy - by), hy); x.moveTo(...a); x.lineTo(...b); } }
    else { for (let i = Math.ceil(gx); i <= dx; i++) { const [a] = this.versEcran(i, 0); x.moveTo(a, 0); x.lineTo(a, this.h); } for (let j = Math.ceil(by); j <= hy; j++) { const [, b] = this.versEcran(0, j); x.moveTo(0, b); x.lineTo(this.l, b); } }
    x.stroke();
    if (u < 5) return;
  }

  // ------------------------------------------------------------------------------------------- 3D
  dessiner3d(x, m, jeu, selection, cam) {
    let oeil, lacet, tangage;
    if (jeu) { if (!cam) return; const p = m.monde(cam), a = m.rotMonde(cam); oeil = [p.x, p.y, p.z]; lacet = a.y; tangage = a.x; }
    else {
      const o = this.orbite, L = o.lacet * Math.PI / 180, T = o.tangage * Math.PI / 180;
      lacet = o.lacet; tangage = o.tangage;
      oeil = [o.cible[0] - Math.sin(L) * Math.cos(T) * o.dist, o.cible[1] + Math.sin(T) * o.dist, o.cible[2] - Math.cos(L) * Math.cos(T) * o.dist];
    }
    const cy = Math.cos(lacet * Math.PI / 180), sy = Math.sin(lacet * Math.PI / 180), ct = Math.cos(tangage * Math.PI / 180), st = Math.sin(tangage * Math.PI / 180), f = this.h / (2 * Math.tan(30 * Math.PI / 180));
    const vue = (p) => { const a = p[0] - oeil[0], b = p[1] - oeil[1], c = p[2] - oeil[2], X = a * cy - c * sy, Z = a * sy + c * cy; return [X, b * ct + Z * st, -b * st + Z * ct]; };
    const proj = (q) => [this.l / 2 + q[0] * f / q[2], this.h / 2 - q[1] * f / q[2]];
    this.proj3d = (p) => { const q = vue(p); return q[2] < 0.1 ? null : proj(q); };
    // Sol lointain
    const hor = this.h / 2 - Math.tan(-tangage * Math.PI / 180) * -f * -1; x.fillStyle = "#5f7f55"; if (hor < this.h) x.fillRect(0, Math.max(0, hor), this.l, this.h);
    const faces = [], soleil = [0.35, 0.85, -0.4];
    this.visibles(m, ["MeshRenderer"]).forEach(({ o, r, p, e, a }) => {
      if (!r || !r.active) return;
      const cA = Math.cos(a.y * Math.PI / 180), sA = Math.sin(a.y * Math.PI / 180), forme = r.forme || "cube", coul = r.couleur || "#e2e8f0", sel = !jeu && o.id === selection;
      if (forme !== "cube") { const q = vue([p.x, p.y, p.z]); if (q[2] > 0.15) faces.push({ rond: forme, q, rx: Math.abs(e.x) / 2, ry: forme === "capsule" ? Math.abs(e.y) : Math.abs(e.y) / 2, coul, sel }); return; }
      const h = [e.x / 2, e.y / 2, e.z / 2], pt = (u, v, w) => { const X = u * h[0], Z = w * h[2]; return [p.x + X * cA + Z * sA, p.y + v * h[1], p.z - X * sA + Z * cA]; };
      const plat = Math.abs(e.y) <= 0.6 && Math.abs(e.x * e.z) > 30; // un grand sol se dessine avant tout le reste
      [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]].forEach(([axe, s]) => {
        const n0 = [0, 0, 0]; n0[axe] = s; const n = [n0[0] * cA + n0[2] * sA, n0[1], -n0[0] * sA + n0[2] * cA], c = pt(...n0);
        if ((oeil[0] - c[0]) * n[0] + (oeil[1] - c[1]) * n[1] + (oeil[2] - c[2]) * n[2] <= 0) return;
        const [i, j] = axe === 0 ? [1, 2] : axe === 1 ? [0, 2] : [0, 1], ni = plat ? Math.max(1, Math.min(14, Math.ceil(Math.abs(h[i]))) ) : 1, nj = plat ? Math.max(1, Math.min(14, Math.ceil(Math.abs(h[j])))) : 1; // carrelage du sol
        const lum = 0.55 + 0.45 * Math.max(0, n[0] * soleil[0] + n[1] * soleil[1] + n[2] * soleil[2]);
        for (let A = 0; A < ni; A++) for (let B = 0; B < nj; B++) {
          const coin = (u, v) => { const t = [0, 0, 0]; t[axe] = s; t[i] = -1 + 2 * u / ni; t[j] = -1 + 2 * v / nj; return vue(pt(...t)); };
          const pol = [coin(A, B), coin(A + 1, B), coin(A + 1, B + 1), coin(A, B + 1)];
          if (pol.every((q) => q[2] < 0.12)) continue;
          faces.push({ pol: couper(pol), coul: teinte(coul, lum * (plat && (A + B) % 2 ? 0.94 : 1)), sel });
        }
      });
    });
    this.tramer(x, faces, f);
    faces.filter((F) => F.sel).forEach((F) => { // objet choisi : contour orange, visible à travers les murs
      x.strokeStyle = "#fb923c"; x.lineWidth = 2; x.beginPath();
      if (F.rond) { const [sx, s2] = proj(F.q), k = f / F.q[2]; x.ellipse(sx, s2, F.rx * k, F.ry * k, 0, 0, 7); } else { F.pol.forEach((q, i) => x[i ? "lineTo" : "moveTo"](...proj(q))); x.closePath(); }
      x.stroke();
    });
    if (jeu) return;
    m.objets.forEach((o) => { // contours des colliders, caméra, axes de l'objet choisi
      if (!o.vivant || !m.actif(o)) return;
      o.comps.forEach((c) => { if (/Collider|CharacterController/.test(c.$type) && (c.declencheur || o.id === selection)) this.fil(x, m.boite(o, c), /2D$/.test(c.$type) ? "#f87171" : "#4ade80", c.declencheur); });
      const p = m.monde(o), q = this.proj3d([p.x, p.y, p.z]); if (!q) return;
      if (o.comps.some((c) => c.$type === "Camera" || c.$type === "Light")) { x.font = "18px system-ui"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(o.comps.some((c) => c.$type === "Light") ? "💡" : "🎥", q[0], q[1]); }
      if (o.id === selection) [["#ef4444", [1.2, 0, 0]], ["#22c55e", [0, 1.2, 0]], ["#3b82f6", [0, 0, 1.2]]].forEach(([c, d]) => { const r = this.proj3d([p.x + d[0], p.y + d[1], p.z + d[2]]); if (!r) return; x.strokeStyle = c; x.lineWidth = 3; x.beginPath(); x.moveTo(...q); x.lineTo(...r); x.stroke(); });
    });
  }
  /** Remplit les faces avec un tampon de profondeur : ce qui est plus près cache ce qui est plus loin, pixel par pixel. */
  tramer(x, faces, f) {
    const k = Math.min(this.d, 1.5), L = Math.max(1, Math.round(this.l * k)), H = Math.max(1, Math.round(this.h * k)), F = f * k, cx = L / 2, cy = H / 2;
    let t = this.tampon;
    if (!t || t.L !== L || t.H !== H) {
      const c = document.createElement("canvas"); c.width = L; c.height = H; const g = c.getContext("2d"), im = g.createImageData(L, H);
      t = this.tampon = { L, H, c, g, im, px: new Uint32Array(im.data.buffer), prof: new Float32Array(L * H) };
    }
    const { px, prof } = t; px.fill(0); prof.fill(0); // prof = 1 / distance (0 = infini)
    const rvb = (c) => { const v = couleurs.get(c); if (v !== undefined) return v; pinceau.fillStyle = "#000"; pinceau.fillStyle = c; pinceau.fillRect(0, 0, 1, 1); const [r, g, b] = pinceau.getImageData(0, 0, 1, 1).data, n = (255 << 24 | b << 16 | g << 8 | r) >>> 0; if (couleurs.size > 500) couleurs.clear(); couleurs.set(c, n); return n; };
    faces.forEach((a) => {
      if (a.rond) {
        const z = a.q[2], sx = cx + a.q[0] * F / z, sy = cy - a.q[1] * F / z, R = a.rx * F / z, V = a.ry * F / z, droit = a.rond === "capsule" ? Math.max(0, V - R) : 0, tons = [1.15, 1, 0.85, 0.7, 0.55].map((q) => rvb(teinte(a.coul, q)));
        for (let j = Math.max(0, Math.ceil(sy - V)); j < Math.min(H, sy + V); j++) for (let i = Math.max(0, Math.ceil(sx - R)); i < Math.min(L, sx + R); i++) {
          const u = (i - sx) / R, d = j - sy, v = a.rond === "capsule" ? Math.sign(d) * Math.max(0, Math.abs(d) - droit) / R : d / V, reste = 1 - u * u - v * v; if (reste < 0) continue;
          const p = 1 / Math.max(0.1, z - a.rx * Math.sqrt(reste)), n = j * L + i; if (p <= prof[n]) continue;
          prof[n] = p; px[n] = tons[Math.max(0, Math.min(4, Math.round(1.6 + 1.6 * (u * 0.5 + v * 0.85))))];
        }
        return;
      }
      const q = a.pol; if (q.length < 3) return;
      // Plan de la face : 1 / z varie de façon affine à l'écran
      const e1 = [0, 1, 2].map((n) => q[1][n] - q[0][n]), e2 = [0, 1, 2].map((n) => q[2][n] - q[0][n]), n0 = e1[1] * e2[2] - e1[2] * e2[1], n1 = e1[2] * e2[0] - e1[0] * e2[2], n2 = e1[0] * e2[1] - e1[1] * e2[0], d = n0 * q[0][0] + n1 * q[0][1] + n2 * q[0][2];
      if (Math.abs(d) < 1e-9) return;
      const A = n0 / F / d, B = -n1 / F / d, C = n2 / d - A * cx - B * cy, c = rvb(a.coul), s = q.map((w) => [cx + w[0] * F / w[2], cy - w[1] * F / w[2]]);
      const haut = Math.max(0, Math.ceil(Math.min(...s.map((w) => w[1])) - 0.5)), bas = Math.min(H - 1, Math.floor(Math.max(...s.map((w) => w[1])) - 0.5));
      for (let j = haut; j <= bas; j++) {
        const y = j + 0.5; let g = Infinity, r = -Infinity;
        for (let m = 0; m < s.length; m++) { const [xa, ya] = s[m], [xb, yb] = s[(m + 1) % s.length]; if ((ya <= y) === (yb <= y)) continue; const v = xa + (y - ya) * (xb - xa) / (yb - ya); if (v < g) g = v; if (v > r) r = v; }
        const i0 = Math.max(0, Math.ceil(g - 0.5)), i1 = Math.min(L - 1, Math.ceil(r - 0.5) - 1); let p = A * (i0 + 0.5) + B * y + C;
        for (let i = i0, n = j * L + i0; i <= i1; i++, n++, p += A) if (p > prof[n]) { prof[n] = p; px[n] = c; }
      }
    });
    t.g.putImageData(t.im, 0, 0); x.imageSmoothingEnabled = true; x.drawImage(t.c, 0, 0, this.l, this.h); x.imageSmoothingEnabled = false;
  }
  fil(x, b, c, tirets) {
    const P = (i) => this.proj3d([i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]);
    x.strokeStyle = c; x.lineWidth = 1.5; x.setLineDash(tirets ? [5, 4] : []); x.beginPath();
    [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => { const p = P(i), q = P(j); if (p && q) { x.moveTo(...p); x.lineTo(...q); } }); x.stroke(); x.setLineDash([]);
  }
  /** Textes à l'écran (interface du jeu). */
  interface(x, m) {
    const pile = {};
    m.objets.forEach((o) => {
      const t = o.vivant && m.actif(o) && o.comps.find((c) => /TextMesh/.test(c.$type) && c.active); if (!t || !t.texte) return;
      const an = t.ancre || "haut", y0 = /bas/.test(an) ? this.h - 24 : an === "centre" ? this.h / 2 : 22, g = /gauche/.test(an) ? "left" : /droite/.test(an) ? "right" : "center", X = g === "left" ? 14 : g === "right" ? this.l - 14 : this.l / 2;
      const k = (pile[an] = (pile[an] || 0) + 1) - 1, y = y0 + k * (/bas/.test(an) ? -28 : 28), taille = Math.min(20, Math.max(13, this.l / 30));
      x.font = `700 ${taille}px system-ui, sans-serif`; x.textAlign = g; x.textBaseline = "middle"; x.lineWidth = 4; x.strokeStyle = "#0b1020"; x.lineJoin = "round";
      String(t.texte).split("\n").forEach((l, i) => { x.strokeText(l, X, y + i * taille * 1.2, this.l - 28); x.fillStyle = t.couleur || "#ffffff"; x.fillText(l, X, y + i * taille * 1.2, this.l - 28); });
    });
  }
  /** Objet sous le pointeur (vue Scène). */
  objetSous(m, px, py) {
    let trouve = null, best = 1e9;
    m.objets.forEach((o) => {
      if (!o.vivant) return; const p = m.monde(o), e = m.echMonde(o);
      if (this.vue === "3d") { const q = this.proj3d && this.proj3d([p.x, p.y, p.z]); if (!q) return; const d = Math.hypot(q[0] - px, q[1] - py) + (Math.abs(e.x * e.z) > 30 ? 60 : 0); if (d < 45 && d < best) { best = d; trouve = o.id; } return; }
      const [wx, wy] = this.versMonde(px, py), yc = this.vue === "iso" && !(o.comps.some((c) => c.sprite === "sol-iso")) ? p.y + e.y * 0.6 : p.y;
      if (Math.abs(wx - p.x) <= Math.max(0.3, Math.abs(e.x) / 2) && Math.abs(wy - yc) <= Math.max(0.3, Math.abs(e.y) * (yc === p.y ? 0.5 : 0.7))) { const s = Math.abs(e.x * e.y) - (o.comps.some((c) => c.$type === "Camera") ? -50 : 0); if (s < best) { best = s; trouve = o.id; } }
    });
    return trouve;
  }
}
function couper(pol) { // coupe un polygone au plan proche (z = 0,1)
  const Z = 0.1, r = [];
  pol.forEach((a, i) => { const b = pol[(i + 1) % pol.length], A = a[2] >= Z, B = b[2] >= Z; if (A) r.push(a); if (A !== B) { const t = (Z - a[2]) / (b[2] - a[2]); r.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Z]); } });
  return r;
}
