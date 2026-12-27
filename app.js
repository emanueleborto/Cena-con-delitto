{
/* le storie arrivano codificate in storie.js, così chi curiosa tra i file non trova le soluzioni: qui si riaprono in memoria */
function sgonfia(b) {
  let pos = 0, bits = 0, n = 0, out = new Uint8Array(b.length * 4), o = 0;
  const get = k => { while (n < k) { bits |= b[pos++] << n; n += 8; } const v = bits & ((1 << k) - 1); bits >>>= k; n -= k; return v; };
  const room = k => { if (o + k > out.length) { const x = new Uint8Array(Math.max(out.length * 2, o + k)); x.set(out); out = x; } };
  const tree = L => { const cnt = new Uint16Array(16), off = new Uint16Array(16), sym = new Uint16Array(L.length); for (const l of L) cnt[l]++; cnt[0] = 0; for (let i = 1; i < 16; i++) off[i] = off[i - 1] + cnt[i - 1]; L.forEach((l, i) => { if (l) sym[off[l]++] = i; }); return { cnt, sym }; };
  const read = t => { let code = 0, first = 0, idx = 0; for (let l = 1; l < 16; l++) { code |= get(1); const c = t.cnt[l]; if (code - c < first) return t.sym[idx + code - first]; idx += c; first = (first + c) << 1; code <<= 1; } throw new Error("storie.js illeggibile"); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], ORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  for (let last = 0; !last;) {
    last = get(1); const type = get(2); let lt, dt;
    if (type === 0) { bits = 0; n = 0; const len = b[pos] | b[pos + 1] << 8; pos += 4; room(len); out.set(b.subarray(pos, pos + len), o); o += len; pos += len; continue; }
    if (type === 1) { lt = tree(Array.from({ length: 288 }, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); dt = tree(Array(30).fill(5)); }
    else {
      const hl = get(5) + 257, hd = get(5) + 1, hc = get(4) + 4, cl = Array(19).fill(0), L = [];
      for (let i = 0; i < hc; i++) cl[ORD[i]] = get(3);
      const ct = tree(cl);
      while (L.length < hl + hd) { const y = read(ct); if (y < 16) L.push(y); else { const v = y === 16 ? L[L.length - 1] : 0; let k = y === 16 ? 3 + get(2) : y === 17 ? 3 + get(3) : 11 + get(7); while (k--) L.push(v); } }
      lt = tree(L.slice(0, hl)); dt = tree(L.slice(hl));
    }
    for (;;) {
      const y = read(lt); if (y === 256) break;
      if (y < 256) { room(1); out[o++] = y; continue; }
      const len = LB[y - 257] + get(LX[y - 257]), d = read(dt), dist = DB[d] + get(d < 4 ? 0 : (d >> 1) - 1);
      room(len); for (let i = 0; i < len; i++, o++) out[o] = out[o - dist];
    }
  }
  return out.subarray(0, o);
}
function apriStorie(t) {
  const b = Uint8Array.from(atob(t), x => x.charCodeAt(0)); let s = 20301;
  for (let i = 0; i < b.length; i++) { s = (s * 16807) % 2147483647; b[i] ^= s & 255; }
  return JSON.parse(new TextDecoder().decode(sgonfia(b)));
}
const CASI = window.STORIE ? apriStorie(window.STORIE) : [];
delete window.STORIE;
const KEY = "cenaDelitto.v2", PREF = "cenaDelitto.prefs", PLAYKEY = "cenaDelitto.played", MAX_P = 40;
/* il minimo dell'app è quello della storia più piccola: sotto non si potrebbe giocare niente */
const MIN_P = Math.min(...CASI.map(c => c.min));
const SAMPLE = ["Giulia","Marco","Chiara","Luca","Sara","Andrea","Francesca","Davide","Elena","Matteo","Martina","Simone","Valentina","Paolo","Federica","Lorenzo"];
const NAMES = ["Aldo Ferri","Bruna Valli","Carlo Neri","Dora Bassi","Elio Conti","Fiamma Riva","Guido Sala","Ida Marchi","Lino Greco","Maria Testa","Nino Rizzo","Olga Serra","Piero Gatti","Rina Costa","Sergio Villa","Tina Bruno","Ugo Fabbri","Vera Leone","Walter Pace","Zita Monti"];
const MINUTES = { aperitivo: 15, delitto: 5, atto: 25, accuse: 15, soluzione: 10 };
const NUM = ["zero","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove","venti"];
const DEC = ["", "", "venti", "trenta", "quaranta", "cinquanta", "sessanta", "settanta", "ottanta", "novanta"];
const numIt = n => NUM[n] || (n > 20 && n < 100 ? (n % 10 === 1 || n % 10 === 8 ? DEC[Math.floor(n / 10)].slice(0, -1) : DEC[Math.floor(n / 10)]) + (n % 10 === 3 ? "tré" : n % 10 ? NUM[n % 10] : "") : String(n));
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);

const rseed = () => 100 + Math.floor(Math.random() * 900);
const rng = s => { let x = (s * 16807) % 2147483647 || 1; return () => (x = x * 16807 % 2147483647) / 2147483647; };
const shuffle = (n, seed) => { const a = [...Array(n).keys()], r = rng(seed * 7 + n); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
let RMF = false;
const RM = () => RMF || matchMedia("(prefers-reduced-motion: reduce)").matches;
function lget(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : d; } catch (e) { return d; } }
function lset(k,v) {
  try { localStorage.setItem(k, JSON.stringify(v)); return true; }
  catch { if(!document.getElementById("storageWarning")) {
    const warn=document.createElement("div");warn.id="storageWarning";warn.role="alert";
    warn.textContent="Salvataggio non disponibile. Prima di uscire, usa Continua altrove per copiare la partita.";
    document.body.append(warn);
  } return false; }
}

/* ---------- illustrazioni a filo ---------- */
const SV = (vb, inner) => `<svg class="ill" viewBox="${vb}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
function flakes() { const r = rng(42); let s = ""; for (let i = 0; i < 22; i++) s += `<circle class="snow" cx="${(r() * 236 + 2).toFixed(1)}" cy="-4" r="${(1 + r() * 1.4).toFixed(1)}" fill="currentColor" stroke="none" style="animation-duration:${(4 + r() * 5).toFixed(1)}s;animation-delay:${(-r() * 9).toFixed(1)}s"/>`; return s; }
const ILL = {
  hero: () => SV("0 0 320 210", `<path class="m" d="M16 194 H304"/>
    <rect x="44" y="118" width="16" height="76" rx="3"/><path class="m" d="M52 118 V110"/><path class="flame fg" d="M52 82 C44 94 46 104 52 108 C58 104 60 94 52 82 Z"/>
    <rect x="260" y="134" width="16" height="60" rx="3"/><path class="m" d="M268 134 V126"/><path class="flame fg" style="animation-delay:-.7s" d="M268 98 C260 110 262 120 268 124 C274 120 276 110 268 98 Z"/>
    <ellipse cx="160" cy="188" rx="80" ry="7"/>
    <rect class="a" x="130" y="148" width="60" height="38" rx="3"/><path class="a" d="M130 150 L160 170 L190 150"/><circle class="fw" cx="160" cy="170" r="6"/>
    <g class="cloche"><path class="fb" d="M96 186 C96 122 224 122 224 186 Z"/><path d="M96 186 C96 122 224 122 224 186"/><path class="a" d="M88 186 H232"/><circle class="a" cx="160" cy="120" r="6"/><path class="m" d="M116 152 C122 140 132 134 146 132"/></g>
    <path class="tw a" d="M112 40 v10 M107 45 h10"/><path class="tw a" style="animation-delay:-1s" d="M214 62 v8 M210 66 h8"/><path class="tw a" style="animation-delay:-1.6s" d="M162 18 v6 M159 21 h6"/>`),
  nando: () => SV("0 0 240 150", `<path class="steam m" d="M100 60 C94 52 106 46 100 36"/><path class="steam m" style="animation-delay:-1s" d="M120 56 C114 46 126 40 120 28"/><path class="steam m" style="animation-delay:-2s" d="M140 60 C134 52 146 46 140 36"/>
    <ellipse cx="120" cy="106" rx="84" ry="24"/><ellipse class="m" cx="120" cy="104" rx="58" ry="14"/>
    <path class="a" d="M80 102 C86 84 154 84 160 102"/><path class="a" d="M88 104 C96 90 144 90 152 104"/><path class="a" d="M96 102 C104 94 136 94 144 102"/><path class="a" d="M104 98 C112 92 128 92 136 98"/><circle class="fa" cx="120" cy="90" r="7"/>
    <g transform="rotate(-20 196 40)"><rect x="170" y="34" width="52" height="12" rx="6"/><path d="M162 40 H170 M222 40 H230"/></g>`),
  villa: () => SV("0 0 240 150", `<path class="tw a" d="M42 34 v10 M37 39 h10"/><path class="tw a" style="animation-delay:-1.3s" d="M204 112 v8 M200 116 h8"/>
    <circle class="bubble fa" cx="112" cy="74" r="2.4"/><circle class="bubble fa" style="animation-delay:-.8s" cx="124" cy="78" r="2"/><circle class="bubble fa" style="animation-delay:-1.6s" cx="132" cy="72" r="1.8"/>
    <path d="M74 54 Q120 106 166 54 Z"/><path class="a" d="M82 60 Q120 98 158 60"/><path d="M120 80 V130"/><path d="M96 134 Q120 124 144 134"/>
    <g class="m" transform="translate(168 22) rotate(10)"><path d="M0 18 C8 6 40 6 48 18 C44 32 30 32 24 24 C18 32 4 32 0 18 Z"/><path d="M9 17 q5 -4 10 0 M29 17 q5 -4 10 0"/><path d="M48 18 L58 40"/></g>`),
  porto: () => SV("0 0 240 150", `<path class="wave a" d="M158 40 Q170 56 158 72"/><path class="wave a" style="animation-delay:-.6s" d="M170 30 Q190 56 170 82"/><path class="wave a" d="M82 40 Q70 56 82 72"/><path class="wave a" style="animation-delay:-.6s" d="M70 30 Q50 56 70 82"/>
    <rect x="102" y="22" width="36" height="58" rx="18"/><path class="m" d="M106 40 H134 M104 52 H136 M106 64 H134"/><path d="M94 58 Q94 96 120 96 Q146 96 146 58"/><path d="M120 96 V130"/><path d="M98 132 H142"/>
    <path class="spark w" d="M48 98 L58 110 L52 112 L62 126"/><g class="float m"><path d="M188 114 V96 L202 92 V110"/><circle cx="185" cy="114" r="3.5"/><circle cx="199" cy="110" r="3.5"/></g>`),
  rifugio: () => SV("0 0 240 150", `<path class="m" d="M0 112 L44 62 L70 88 L112 38 L160 96 L192 70 L240 112"/><path class="m" d="M100 52 L112 38 L124 52"/>
    <path d="M8 140 H232"/><path d="M86 116 L120 86 L154 116"/><rect x="94" y="112" width="52" height="28"/><rect class="glow fg" x="112" y="119" width="16" height="12" rx="1"/><path d="M136 99 V88 H144 V106"/>
    <path class="a" d="M176 140 L190 104 L204 140 Z M182 124 H198"/><path class="a" d="M40 140 L50 116 L60 140 Z"/>${flakes()}`),
  env: (letter, open) => SV("0 0 160 104", `<rect class="a" x="6" y="8" width="148" height="88" rx="9"/>${open ? '<path class="m" d="M6 16 L80 46 L154 16" stroke-dasharray="4 6"/><path class="fw" d="M70 54 a11 11 0 0 1 9 -10 l-2 8 l5 4 l-4 9 a11 11 0 0 1 -8 -11 Z"/><path class="fw" d="M92 52 a11 11 0 0 1 -8 13 l2 -8 l-4 -5 l3 -8 a11 11 0 0 1 7 8 Z"/>' : `<path class="a" d="M6 16 L80 60 L154 16"/><circle class="fw" cx="80" cy="60" r="14"/><text class="sl" x="80" y="66.5" text-anchor="middle">${esc(letter)}</text>`}`)
};
const accOf = c => c.acc || "#dcb66e";

/* ---------- motivi delle cinematiche (400 x 240) ---------- */
const tws = pts => pts.map(([x, y, s], k) => `<path class="tw a" style="animation-delay:-${(k * .37).toFixed(2)}s" d="M${x} ${y - s}v${2 * s}M${x - s} ${y}h${2 * s}"/>`).join("");
const fp = (x, y, r, cls) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse class="${cls}" cx="0" cy="-7" rx="6" ry="10"/><ellipse class="${cls}" cx="0" cy="12" rx="4.5" ry="5.5"/></g>`;
const heartP = (x, y, cls, d) => `<path class="heart ${cls}" style="--ld:${d}s" d="M${x} ${y}c-6-6-14 0-8 8l8 8 8-8c6-8-2-14-8-8Z"/>`;
const rays = (x, y, r, n) => { let s = ""; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; s += `M${(x + Math.cos(a) * r * .3).toFixed(1)} ${(y + Math.sin(a) * r * .3).toFixed(1)}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; } return s; };
const rainL = (n, x0, dx, y) => [...Array(n)].map((_, k) => `<path class="rn m" style="animation-delay:-${(k * .13).toFixed(2)}s" d="M${x0 + k * dx} ${y + (k % 3) * 14}l-6 16"/>`).join("");
const flame = (x, y, s, cls, d) => `<path class="flame ${cls}" style="animation-delay:${d}s" d="M${x} ${y}C${x - 8 * s} ${y + 12 * s} ${x - 6 * s} ${y + 22 * s} ${x} ${y + 26 * s}C${x + 6 * s} ${y + 22 * s} ${x + 8 * s} ${y + 12 * s} ${x} ${y}Z"/>`;
const glowRect = (id, col, cls, extra) => `<defs><radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${col}"/><stop offset=".6" stop-color="${col}" stop-opacity=".85"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><rect class="${cls}" ${extra || ""} x="0" y="0" width="400" height="240" fill="url(#${id})" stroke="none"/>`;
const wire = y => { let d = `M10 ${y}`; for (let x = 10; x < 390; x += 20) d += `c4-12 12-12 10 0s6 12 10 0`; return `<path class="a" d="${d}"/>`; };
const MOT = {
  door: () => `<path class="m" d="M40 214H360"/><path class="glow fg" style="fill-opacity:.22" d="M154 54H246V212H154Z"/><path d="M146 214V48H254V214"/><g class="swing"><rect class="fb" x="154" y="54" width="92" height="158" rx="2"/><rect class="a" x="154" y="54" width="92" height="158" rx="2"/><path class="m" d="M168 70h64v54h-64ZM168 138h64v58h-64Z"/><circle class="fa" cx="234" cy="136" r="4"/></g><path class="late m" style="--ld:1.5s" d="M154 214L92 238M246 214L308 238M200 214V238"/>`,
  toast: () => `<path class="m" d="M80 214H320"/><g class="tl"><path d="M148 74H178L172 132Q163 146 154 132Z"/><path class="a" d="M152 92H174"/><path d="M163 142V196M146 198H180"/></g><g class="tr"><path d="M222 74H252L246 132Q237 146 228 132Z"/><path class="a" d="M226 92H248"/><path d="M237 142V196M220 198H254"/></g><circle class="bubble fa" cx="161" cy="118" r="2.2"/><circle class="bubble fa" style="animation-delay:-.9s" cx="167" cy="124" r="1.8"/><circle class="bubble fa" style="animation-delay:-1.4s" cx="238" cy="120" r="2"/><g class="pop" style="--pd:1.15s"><path class="a" d="M200 58V36M200 58L184 42M200 58L216 42M200 58L178 58M200 58L222 58"/></g>${tws([[90, 60, 6], [320, 80, 5], [110, 150, 4]])}`,
  candles: () => `<path class="m" d="M60 214H340"/><circle class="glow fg" style="fill-opacity:.08" cx="200" cy="90" r="80"/><path d="M200 206V160M140 160Q200 186 260 160M176 214H224M186 206H214M140 160V138M200 160V124M260 160V138"/><rect x="132" y="104" width="16" height="34" rx="3"/><rect x="192" y="90" width="16" height="34" rx="3"/><rect x="252" y="104" width="16" height="34" rx="3"/><path class="m" d="M140 104V96M200 90V82M260 104V96"/>${flame(140, 66, 1, "fg", 0)}${flame(200, 52, 1, "fg", -.6)}${flame(260, 66, 1, "fg", -1.1)}`,
  blackout: () => `<path class="m" d="M200 0V54"/><path d="M188 54h24v12h-24Z"/><g class="flk"><circle class="fa" style="fill-opacity:.16" cx="200" cy="92" r="64"/><path class="a" d="M184 66Q166 92 182 114H218Q234 92 216 66Z"/><path class="a" d="M192 100l4-12 4 12 4-12 4 12"/></g><path class="m" d="M60 214H340"/><path d="M110 214V170h40v44M250 214V160h50v54"/>${glowRect("gdk", "#07050a", "dark")}<g class="late" style="--ld:1.8s"><ellipse class="blink fg" cx="132" cy="120" rx="9" ry="4"/><ellipse class="blink fg" cx="160" cy="120" rx="9" ry="4"/><ellipse class="blink fw" style="--bd:-.8s" cx="250" cy="96" rx="8" ry="4"/><ellipse class="blink fw" style="--bd:-.8s" cx="276" cy="96" rx="8" ry="4"/><ellipse class="blink fg" style="--bd:-1.6s" cx="214" cy="164" rx="7" ry="3.5"/><ellipse class="blink fg" style="--bd:-1.6s" cx="236" cy="164" rx="7" ry="3.5"/></g>`,
  lightning: () => `${glowRect("gfl", "#ffffff", "flash")}<path class="m" d="M96 84q6-30 40-24 14-28 48-14 30-16 50 10 30 0 30 28Z"/><path class="m" d="M226 110q8-22 34-16 20-18 44 4 24 2 22 22Z"/><path class="spark w" style="stroke-width:3.5;animation-duration:1.5s" d="M188 86L168 136H194L172 196"/>${rainL(10, 90, 24, 120)}<path class="m" d="M60 214H340"/>`,
  body: () => `<path class="m" d="M30 200H370"/><path class="glow fa" style="fill-opacity:.07" d="M160 0H240L330 200H70Z"/><circle class="a" cx="118" cy="152" r="17"/><path class="a" d="M135 156L232 160M176 158L154 124M186 158L172 192M232 160L292 132M232 160L296 188"/><g class="pop" style="--pd:1.9s"><path class="fw" d="M312 186L328 160L344 186Z"/></g>`,
  clock: () => `<circle cx="200" cy="116" r="76"/><circle class="m" cx="200" cy="116" r="68"/>${[...Array(12)].map((_, k) => { const a = k * Math.PI / 6; return `<path class="${k % 3 ? "m" : "a"}" d="M${(200 + Math.sin(a) * 58).toFixed(1)} ${(116 - Math.cos(a) * 58).toFixed(1)}L${(200 + Math.sin(a) * 66).toFixed(1)} ${(116 - Math.cos(a) * 66).toFixed(1)}"/>`; }).join("")}<path class="spinh" style="stroke-width:4" d="M200 116V80"/><path class="spinm a" style="stroke-width:2.6" d="M200 116V60"/><circle class="fa" cx="200" cy="116" r="5"/><path class="m" d="M150 196L136 214M250 196L264 214"/>`,
  magnifier: () => `<g transform="translate(70 30)"><path class="m" d="M30 206H370"/>${fp(110, 186, 80, "m")}${fp(160, 172, 100, "m")}${fp(210, 186, 80, "m")}${fp(260, 172, 100, "m")}${fp(310, 186, 80, "m")}<g class="sweep"><circle class="fa" style="fill-opacity:.1" cx="190" cy="120" r="40"/><circle class="a" style="stroke-width:3.5" cx="190" cy="120" r="40"/><path style="stroke-width:7" d="M219 149L262 192"/><path class="m" d="M168 104q10-12 26-10"/></g></g>`,
  footprints: () => `<path class="m" d="M20 214H380"/>${[...Array(7)].map((_, k) => `<g class="late" style="--ld:${(.3 + k * .3).toFixed(2)}s">${fp(60 + k * 46, 196 - k * 16 + (k % 2 ? 14 : 0), 64 + (k % 2 ? 10 : -6), k % 2 ? "a" : "m")}</g>`).join("")}`,
  letter: () => `<path class="m" d="M60 214H340"/><rect x="118" y="112" width="164" height="98" rx="6"/><g class="rise"><rect class="fb" x="132" y="118" width="136" height="88" rx="3"/><rect x="132" y="118" width="136" height="88" rx="3"/><path class="m" d="M146 136H254M146 150H240M146 164H250M146 178H222"/><path class="w" d="M146 192h40"/></g><path class="fb" d="M118 112V210H282V112L200 166Z"/><path class="a" d="M118 210L200 160L282 210"/><path d="M118 112V210H282V112"/><path class="flap a" d="M118 112L200 166L282 112"/>`,
  scroll: () => `<g class="unroll"><rect class="fb" x="112" y="72" width="176" height="108"/><path d="M112 72H288M112 180H288"/><path class="m" d="M130 98H270M130 114H258M130 130H266M130 146H236"/><path class="w" d="M170 164h60"/></g><g class="rl"><rect class="fb" x="96" y="62" width="18" height="128" rx="9"/><rect x="96" y="62" width="18" height="128" rx="9"/></g><g class="rr"><rect class="fb" x="286" y="62" width="18" height="128" rx="9"/><rect x="286" y="62" width="18" height="128" rx="9"/></g>`,
  cloche: () => `<path class="m" d="M60 208H340"/><ellipse cx="200" cy="198" rx="110" ry="10"/><path class="a" d="M150 192q50-30 100 0"/><path class="steam m" d="M178 170C170 158 186 150 178 136"/><path class="steam m" style="animation-delay:-1s" d="M200 166C192 152 208 144 200 128"/><path class="steam m" style="animation-delay:-2s" d="M222 170C214 158 230 150 222 136"/><g class="lift1"><path class="fb" d="M116 194C116 106 284 106 284 194Z"/><path d="M116 194C116 106 284 106 284 194"/><path class="a" d="M104 194H296"/><circle class="a" cx="200" cy="108" r="8"/><path class="m" d="M140 162C148 144 162 134 180 130"/></g>`,
  vial: () => `<path class="m" d="M60 214H340"/><g class="tilt"><rect x="226" y="34" width="26" height="58" rx="7"/><path d="M233 34v-10h12v10"/><path class="fa" style="fill-opacity:.6" d="M229 66h20v18q-10 6-20 0Z"/></g><circle class="drip fa" style="--dd:1.1s" cx="214" cy="92" r="4"/><circle class="drip fa" style="--dd:1.65s" cx="214" cy="92" r="3"/><path d="M166 122H234Q234 168 200 174Q166 168 166 122Z"/><path d="M200 174V200M178 202H222"/><ellipse class="wave a" cx="200" cy="130" rx="24" ry="5"/>`,
  key: () => `<g transform="translate(-37 0)"><path class="unlock" d="M176 76V56a24 24 0 0 1 48 0V76"/><rect x="158" y="76" width="84" height="100" rx="12"/><circle class="m" cx="200" cy="114" r="8"/><path class="m" d="M200 122v20"/><g class="keyin"><circle class="a" cx="300" cy="120" r="16"/><circle class="m" cx="300" cy="120" r="6"/><path class="a" d="M284 120H206M222 120v12M234 120v9"/></g></g>`,
  moon: () => `<circle class="glow fg" style="fill-opacity:.12" cx="200" cy="104" r="80"/><circle class="fg" cx="200" cy="104" r="50"/><circle class="fb" style="fill-opacity:.25" cx="184" cy="92" r="9"/><circle class="fb" style="fill-opacity:.25" cx="216" cy="120" r="6"/><circle class="fb" style="fill-opacity:.25" cx="212" cy="84" r="4"/><g class="drift"><path class="fb" d="M120 150q8-22 34-16 14-20 40-6 24-6 30 16 16 4 14 18H118q-14-2 2-12Z"/><path class="m" d="M120 150q8-22 34-16 14-20 40-6 24-6 30 16 16 4 14 18H118q-14-2 2-12Z"/></g>${tws([[70, 50, 6], [330, 40, 5], [300, 170, 4], [90, 180, 5], [350, 110, 3]])}`,
  eyes: () => `<path class="m" d="M20 214H380"/><path class="m" d="M40 214q20-90 60-100t40 100M260 214q10-110 60-110t40 110"/>${[[110, 120, 0], [300, 100, -.7], [200, 150, -1.4], [70, 80, -2]].map(([x, y, d], k) => `<g class="late" style="--ld:${(.3 + k * .4).toFixed(1)}s"><ellipse class="blink ${k % 2 ? "fw" : "fg"}" style="--bd:${d}s" cx="${x - 13}" cy="${y}" rx="9" ry="4"/><ellipse class="blink ${k % 2 ? "fw" : "fg"}" style="--bd:${d}s" cx="${x + 13}" cy="${y}" rx="9" ry="4"/></g>`).join("")}`,
  vote: () => `<path class="m" d="M60 208H340"/>${[.5, 1.3, 2.1].map(d => `<g class="drop" style="--ld:${d}s"><rect class="fb" x="184" y="30" width="32" height="42" rx="3"/><rect class="a" x="184" y="30" width="32" height="42" rx="3"/><path class="w" d="M192 44l16 16M208 44l-16 16"/></g>`).join("")}<rect class="fb" x="136" y="116" width="128" height="90" rx="8"/><rect x="136" y="116" width="128" height="90" rx="8"/><path class="a" style="stroke-width:4" d="M172 116h56"/><text x="200" y="182" text-anchor="middle" class="sl" style="font-size:46px">?</text>`,
  seal: () => `<rect x="104" y="56" width="192" height="128" rx="8"/><path class="a" d="M104 62L200 132L296 62"/><g class="hl"><path class="fw" d="M200 104a30 30 0 0 0 0 60l-5-12 7-9-6-10 5-13-4-16Z"/></g><g class="hr"><path class="fw" d="M200 104a30 30 0 0 1 0 60l-5-12 7-9-6-10 5-13-4-16Z"/></g><g class="late" style="--ld:1.5s">${tws([[150, 40, 7], [256, 36, 6], [320, 120, 5], [80, 130, 5]])}</g>`,
  cake: () => `<path class="m" d="M60 208H340"/><ellipse cx="200" cy="198" rx="104" ry="8"/><path d="M126 196V150H274V196"/><path class="a" d="M126 162q18 10 37 0t37 0 37 0 37 0"/><path d="M146 150V114H254V150"/><path class="a" d="M146 124q18 8 36 0t36 0 36 0"/><path class="m" d="M178 114V96M200 114V92M222 114V96"/>${flame(178, 74, .8, "fg", 0)}${flame(200, 70, .8, "fg", -.5)}${flame(222, 74, .8, "fg", -1)}${tws([[110, 70, 6], [300, 60, 5], [320, 150, 4]])}`,
  coffee: () => `<path class="m" d="M60 208H340"/><ellipse cx="200" cy="198" rx="80" ry="10"/><path d="M150 126H250V170Q250 192 200 192Q150 192 150 170Z"/><path d="M250 138q26 0 26 18t-26 18"/><ellipse class="a" cx="200" cy="128" rx="48" ry="6"/><path class="steam m" d="M182 114C174 100 190 92 182 76"/><path class="steam m" style="animation-delay:-1s" d="M202 110C194 96 210 88 202 70"/><path class="steam m" style="animation-delay:-2s" d="M222 114C214 100 230 92 222 76"/>`,
  fire: () => `<path d="M100 214V70H300V214"/><path d="M84 70H316V56H84Z"/><path class="m" d="M124 214V100H276V214"/><path class="m" d="M150 204L250 196M150 196L250 204"/>${flame(200, 122, 3, "fg", 0)}${flame(176, 148, 1.8, "fa", -.5)}${flame(224, 148, 1.8, "fa", -1)}<path class="steam m" d="M200 112C194 100 206 94 200 82"/><g class="late" style="--ld:1.3s" transform="rotate(-12 241 180)"><rect class="fb" x="226" y="170" width="30" height="20"/><rect class="a" x="226" y="170" width="30" height="20"/><path class="m" d="M232 176h16M232 182h12"/></g>`,
  question: () => `<path class="a" style="stroke-width:7" d="M168 92q0-36 32-36t32 32q0 20-24 30-10 4-10 18v10"/><circle class="pop fa" style="--pd:1.4s" cx="198" cy="182" r="8"/>${tws([[110, 70, 7], [300, 60, 6], [320, 170, 5], [90, 170, 4]])}`,
  castle: () => `<path class="m" d="M20 214H380"/><circle class="glow fg" cx="306" cy="62" r="26"/><path d="M110 214V120h16v-12h14v12h16v-12h14v12h16V214"/><path d="M176 214V86l24-30 24 30V214"/><path d="M224 214V128h50V214"/><path class="m" d="M190 214v-28a10 10 0 0 1 20 0v28"/><rect class="glow fa" x="194" y="104" width="12" height="18" rx="6"/><rect class="glow fa" style="animation-delay:-1s" x="140" y="140" width="10" height="14" rx="5"/><g class="fly"><path class="a" d="M60 60q10-10 18 0 8-10 18 0-8 2-18 10-10-8-18-10Z"/></g><path class="float a" d="M200 56V34l16 6-16 6"/>`,
  crystal: () => `<circle class="glow fa" style="fill-opacity:.15" cx="200" cy="110" r="72"/><circle cx="200" cy="110" r="54"/><g class="rot2"><path class="a" d="M170 110q30-40 60 0-30 40-60 0"/><path class="m" d="M182 96q18 30 36 28"/></g><path d="M160 164H240L252 196H148Z"/><path class="m" d="M140 200H260"/>${tws([[110, 60, 7], [300, 70, 6], [320, 170, 5], [86, 160, 4]])}`,
  bird: () => `<path class="m" d="M20 204H380"/><path class="m" d="M40 204V150h50v54M300 204V140h60v64M40 150v-10h10v10M70 150v-10h10v10M300 140v-10h12v10M336 140v-10h12v10"/><g class="fly"><g class="float"><path d="M190 100q-20-26-44-18 22 6 30 22Z"/><path class="a" d="M200 100q22-30 50-22-26 8-34 24Z"/><ellipse class="fb" cx="200" cy="106" rx="20" ry="9"/><ellipse cx="200" cy="106" rx="20" ry="9"/><path d="M220 104l10 2-10 3"/><circle class="fa" cx="213" cy="103" r="1.8"/><rect class="fw" x="192" y="114" width="12" height="9"/></g></g>`,
  rings: () => `<circle class="a" style="stroke-width:4" cx="176" cy="124" r="44"/><circle style="stroke-width:4" cx="228" cy="124" r="44"/><path class="pop fa" style="--pd:1s" d="M170 74l6-16 6 16Z"/>${heartP(120, 120, "fw", .6)}${heartP(290, 110, "fw", 1.2)}${heartP(250, 70, "fw", 1.8)}${tws([[100, 60, 6], [320, 170, 5]])}`,
  fireworks: () => `<path class="m" d="M10 214H390"/><path class="m" d="M30 214v-30h40v30M60 184l20-16 20 16v30M300 214v-24h60v24"/>${[[120, 80, 46, "a", .1], [250, 60, 56, "w", .6], [320, 120, 36, "fg", 1.1], [180, 130, 30, "a", 1.5]].map(([x, y, r, cls, d]) => `<g class="burst" style="--ld:${d}s"><path class="${cls === "fg" ? "a" : cls}" d="${rays(x, y, r, 14)}"/><circle class="${cls === "w" ? "fw" : "fg"}" cx="${x}" cy="${y}" r="3"/></g>`).join("")}`,
  camera: () => `${glowRect("gfc", "#ffffff", "flash", 'style="--ld:1s"')}<rect x="120" y="86" width="160" height="104" rx="12"/><path d="M160 86l10-18h60l10 18"/><circle class="a" cx="200" cy="138" r="34"/><circle class="m" cx="200" cy="138" r="22"/><circle class="fa" style="fill-opacity:.25" cx="192" cy="130" r="8"/><rect class="m" x="246" y="98" width="20" height="12" rx="2"/><g class="pop" style="--pd:1s"><path class="a" d="M268 70l12-14M282 86l18-4M256 62l2-18"/></g>`,
  phone: () => `<rect x="152" y="36" width="96" height="176" rx="14"/><rect class="m" x="160" y="54" width="80" height="140" rx="4"/><path class="m" d="M188 46h24"/><path class="a" d="M170 160q30-70 60-24"/><path class="fa" d="M192 118l18 10-18 10Z"/><circle class="tw fw" cx="230" cy="66" r="4"/>${heartP(262, 150, "fw", .5)}${heartP(278, 130, "fw", 1.1)}${heartP(130, 140, "fw", 1.6)}`,
  stars: () => `${[...Array(22)].map((_, k) => { const a = k / 22 * Math.PI * 2; return `<path class="warp ${k % 3 ? "m" : "a"}" style="--ld:-${(k * .07).toFixed(2)}s" d="M${(200 + Math.cos(a) * 30).toFixed(1)} ${(120 + Math.sin(a) * 30).toFixed(1)}L${(200 + Math.cos(a) * 50).toFixed(1)} ${(120 + Math.sin(a) * 50).toFixed(1)}"/>`; }).join("")}<g class="float"><path d="M184 128l16-30 16 30-16-6Z"/><path class="w" d="M194 130l6 10 6-10"/></g>`,
  planet: () => `<path class="m" d="M20 226Q200 170 380 226"/><g class="rise3"><circle class="fg" style="fill-opacity:.14" cx="200" cy="118" r="62"/><circle cx="200" cy="118" r="56"/><path class="m" d="M152 102q48 14 96 0M146 128q54 14 108 0"/><ellipse class="a" style="stroke-width:3" cx="200" cy="122" rx="112" ry="22" transform="rotate(-12 200 122)"/></g>${tws([[70, 50, 6], [330, 40, 5], [350, 150, 4], [50, 150, 4]])}`,
  alarm: () => `${glowRect("grd", "#e23b52", "pulse3")}<g class="beamr"><path class="fw" style="fill-opacity:.35" d="M200 128L110 50L134 40Z"/><path class="fw" style="fill-opacity:.35" d="M200 128L290 206L266 216Z"/></g><path d="M170 172V130a30 30 0 0 1 60 0V172Z"/><path d="M154 188H246V172H154Z"/><path class="wave w" d="M140 110q-14 20 0 40M260 110q14 20 0 40"/><path class="wave w" style="animation-delay:-.6s" d="M122 100q-22 30 0 60M278 100q22 30 0 60"/>`,
  radio: () => `<path d="M200 70L170 206M200 70L230 206M180 160H220M186 130H214M190 104H210"/><circle class="fa" cx="200" cy="64" r="6"/>${[18, 34, 50].map((r, k) => `<path class="wave a" style="animation-delay:-${k * .4}s" d="M${200 - r} ${64 - r * .7}q-${r * .4} ${r * .7} 0 ${r * 1.4}M${200 + r} ${64 - r * .7}q${r * .4} ${r * .7} 0 ${r * 1.4}"/>`).join("")}<path class="m" d="M20 210H380"/><g class="late" style="--ld:1.2s"><path class="a" d="M60 226h8M76 226h20M104 226h8M120 226h8M136 226h20M296 226h20M324 226h8M340 226h20"/></g>`,
  saloon: () => `<circle class="glow fg" cx="326" cy="54" r="22"/><path class="m" d="M20 212H380"/><path d="M120 212V56H280V212"/><path class="m" d="M120 82H280"/><g class="sw2l"><path class="a" d="M146 110h50v62h-50ZM150 122h42M150 134h42M150 146h42M150 158h42"/></g><g class="sw2r"><path class="a" d="M204 110h50v62h-50ZM208 122h42M208 134h42M208 146h42M208 158h42"/></g><path class="a" d="M60 212V140a9 9 0 0 1 18 0V212M60 172h-10a6 6 0 0 1-6-6V152M78 164h10a6 6 0 0 0 6-6V146"/>`,
  book: () => `<path class="m" d="M60 206H340"/><path d="M200 80Q160 70 120 80V190Q160 180 200 190"/><path class="m" d="M136 100h48M136 114h44M136 128h48M136 142h40"/><path d="M200 80Q240 70 280 80V190Q240 180 200 190Z"/><rect class="w" x="222" y="106" width="40" height="60" rx="4"/><path class="m" d="M228 146h22v-10h-14l-8 18"/><g class="cover"><path class="fb" d="M200 80Q240 70 280 80V190Q240 180 200 190Z"/><path class="a" d="M200 80Q240 70 280 80V190Q240 180 200 190Z"/><path class="a" d="M240 108v44M226 124h28"/></g>`,
  column: () => `<circle class="glow fg" cx="320" cy="52" r="20"/><path class="m" d="M20 214H380"/><path d="M100 90H300L200 44Z"/><path d="M92 90H308V102H92Z"/>${[112, 152, 192, 232, 272].map(x => `<path d="M${x} 102V200M${x + 16} 102V200"/><path class="m" d="M${x + 6} 108V194M${x + 11} 108V194"/>`).join("")}<path d="M88 200H312V214H88"/>`,
  volcano: () => `<path class="m" d="M10 214H390"/><path d="M60 214L170 92L186 102L204 88L228 100L340 214"/><path class="glow fw" style="fill-opacity:.75" d="M176 94Q198 110 224 96L218 106Q198 118 182 104Z"/><path class="w" d="M198 104q-6 30-22 62M210 104q12 28 6 52"/><path class="steam m" style="animation-duration:2.4s" d="M196 84C180 60 214 52 196 22"/><path class="steam m" style="animation-duration:2.4s;animation-delay:-.8s" d="M210 84C226 62 192 50 214 18"/><path class="steam m" style="animation-duration:2.4s;animation-delay:-1.6s" d="M186 86C170 70 200 60 180 34"/>${[...Array(10)].map((_, k) => `<circle class="snow m" style="animation-duration:${(2.6 + k % 3).toFixed(1)}s;animation-delay:-${(k * .4).toFixed(1)}s" cx="${40 + k * 34}" cy="0" r="1.6" fill="currentColor" stroke="none"/>`).join("")}`,
  ship: () => `<circle class="glow fg" cx="320" cy="50" r="18"/><path class="wave a" d="M0 196q25-12 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0"/><path class="wave m" style="animation-delay:-.8s" d="M0 214q25-12 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0"/><g class="sway"><path d="M120 168H280L258 196H142Z"/><path d="M200 168V54"/><path class="a" d="M204 60Q254 92 204 150Z"/><path class="m" d="M196 68Q148 100 196 150Z"/><path class="w" d="M200 54l22 7-22 7"/></g>`,
  map: () => `<path class="fb" d="M90 60L160 48L240 62L310 50V190L240 202L160 188L90 200Z"/><path d="M90 60L160 48L240 62L310 50V190L240 202L160 188L90 200Z"/><path class="m" d="M160 48V188M240 62V202"/><circle class="m" cx="128" cy="86" r="14"/><path class="a" d="M128 74v24M116 86h24"/><path class="m" d="M200 150q16-18 34 0-18 14-34 0Z"/><path class="late a" style="--ld:.6s" stroke-dasharray="6 7" d="M118 172C140 132 170 160 196 122S250 98 270 92"/><g class="pop" style="--pd:1.6s"><path class="w" style="stroke-width:4" d="M262 80l16 16M278 80l-16 16"/></g>`,
  bottle: () => `<g transform="translate(-49 -12)"><path class="m" d="M60 206H340"/><g class="sway"><path d="M184 200V120q0-14 8-22V70h16v28q8 8 8 22V200Z"/><rect class="a" x="186" y="138" width="28" height="34" rx="2"/><path class="w" d="M192 150h16M192 158h12"/><path class="m" d="M192 64h16v6h-16Z"/><circle class="bubble fa" cx="196" cy="186" r="2"/><circle class="bubble fa" style="animation-delay:-1s" cx="204" cy="180" r="1.6"/></g><path d="M250 200q-8-36 0-72h60q8 36 0 72Z"/><path class="m" d="M248 146h66M248 182h66"/></g>`,
  mask: () => `<path class="a" style="stroke-width:3" d="M110 110c20-30 70-30 90-4 20-26 70-26 90 4-8 44-40 60-66 52-12-4-20-16-24-20-4 4-12 16-24 20-26 8-58-8-66-52Z"/><path d="M136 112q14-10 30 0-14 10-30 0ZM234 112q14-10 30 0-14 10-30 0Z"/><g class="float"><path class="m" d="M290 100q30-40 60-54M292 92q20-40 48-60M286 106q36-26 70-30"/></g><path class="m" d="M200 168V214"/>${tws([[80, 60, 6], [340, 160, 5], [120, 190, 4], [70, 150, 5]])}`,
  disco: () => `<path class="m" d="M200 0V40"/><circle cx="200" cy="80" r="40"/><path class="m" d="M162 70H238M160 84H240M166 98H234M172 56H228M200 40Q180 80 200 120M200 40Q220 80 200 120"/>${tws([[186, 66, 4], [214, 92, 4], [196, 104, 3], [222, 62, 3]])}<g class="beam" style="transform-origin:200px 80px"><path class="a" d="M200 80L70 236"/><path class="w" d="M200 80L160 240"/><path class="a" d="M200 80L330 236"/></g><path class="m" d="M20 224H380"/>`,
  spotlight: () => `<g transform="translate(50 10)"><path class="m" d="M20 214H380"/><ellipse class="m" cx="200" cy="206" rx="120" ry="10"/><g class="beam" style="transform-origin:60px 14px"><path class="fg" style="fill-opacity:.14" d="M60 14L170 214H250Z"/></g><circle class="fa" cx="60" cy="14" r="10"/><path d="M200 206V122M186 206h28"/><rect x="192" y="96" width="16" height="26" rx="8"/><path class="m" d="M194 104h12M194 110h12"/></g>`,
  cassette: () => `<rect x="110" y="70" width="180" height="110" rx="10"/><rect class="m" x="130" y="84" width="140" height="44" rx="4"/><g class="rot"><circle class="a" cx="164" cy="106" r="14"/><path class="a" d="M164 92v28M150 106h28"/></g><g class="rot"><circle class="a" cx="236" cy="106" r="14"/><path class="a" d="M236 92v28M222 106h28"/></g><path class="m" d="M140 180l12-24h96l12 24"/><path class="w" d="M146 142h108"/><g class="heart" style="--ld:.4s"><path class="a" d="M320 110v-18l12-4v18"/><circle class="fa" cx="317" cy="110" r="3.5"/></g><g class="heart" style="--ld:1.3s"><path class="a" d="M80 120v-18l12-4v18"/><circle class="fa" cx="77" cy="120" r="3.5"/></g>`,
  umbrella: () => `${rainL(12, 60, 26, 20)}<path class="m" d="M140 216H260"/><path class="m" d="M150 216V120M166 216V112M240 216V118"/><path d="M200 44q-20 60-10 126h20q10-66-10-126Z"/><path d="M200 44V30q0-14 14-14t14 14"/><path class="a" d="M200 170V198"/><g class="pop" style="--pd:1.3s"><path class="w" style="stroke-width:3" d="M200 198v12"/></g><path class="spark a" style="animation-duration:1.6s" d="M200 212l-10 6M200 212l10 6M200 212v10"/>`,
  wall: () => `${rainL(10, 40, 34, 10)}<path class="m" d="M10 214H390"/><g class="grow">${[0, 1, 2, 3].map(r => [...Array(9)].map((_, k) => `<rect x="${10 + k * 44 - (r % 2) * 22}" y="${196 - r * 18}" width="44" height="18"/>`).join("")).join("")}</g><g class="late" style="--ld:1.4s">${wire(132)}</g>`,
  searchlight: () => `<path class="m" d="M10 214H390"/><g class="beam" style="transform-origin:312px 72px"><path class="fg" style="fill-opacity:.16" d="M312 72L30 140L60 214Z"/></g><path d="M300 214V80h24V214"/><path d="M290 80h44V66h-44Z"/><circle class="fa" cx="312" cy="72" r="6"/>${wire(196)}${rainL(8, 40, 30, 20)}`,
  mountain: () => `<path class="m" d="M10 214H390"/><path d="M10 190L110 80L170 140L240 50L320 140L390 100"/><path class="m" d="M222 72L240 50L258 72M96 96L110 80L124 96"/><path d="M150 214V176h60V214M140 180L180 150L220 180"/><rect class="glow fg" x="172" y="186" width="16" height="14"/>${[...Array(18)].map((_, k) => `<circle class="snow" style="animation-duration:${(4 + k % 4).toFixed(1)}s;animation-delay:-${(k * .5).toFixed(1)}s" cx="${12 + k * 21}" cy="-4" r="${1.2 + k % 3 * .5}" fill="currentColor" stroke="none"/>`).join("")}`
};
const NODRAW = new Set(["fa","fw","fg","fb","nd","flame","cloche","steam","bubble","wave","tw","spark","snow","glow","float","flk","dark","late","blink","spinm","spinh","pop","drip","burst","flash","heart","warp","rn","unlock","pulse3"]);
const CDEF = {
  aperitivo: c => [["door", c.place], ["toast", "Che la serata abbia inizio."]],
  delitto: () => [["blackout", "Poi, all'improvviso…"], ["body", "Il delitto."]],
  atto: (c, s) => [["cloche", s.course + " in tavola."], ["magnifier", s.title + "."]],
  accuse: () => [["cake", "Arriva il dolce."], ["vote", "È il momento delle accuse."]],
  soluzione: () => [["coffee", "Il caffè è servito."], ["seal", "La busta finale vi aspetta."]]
};

/* ---------- segni grafici ---------- */
const G = (d, cls) => `<svg class="${cls || "glyph"}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const SIGIL = G('<circle cx="12" cy="12" r="10"/><path d="M12 4.6 13.9 10l5.5 2-5.5 2L12 19.4 10.1 14 4.6 12l5.5-2Z"/>');
const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="1"/><path d="M26.6 22.4c0 2.7-1.9 4.6-4.1 4.6s-4.1-1.9-4.1-4.6c0-2.6 4.1-7.8 4.1-7.8s4.1 5.2 4.1 7.8Z" fill="#c8182f"/></svg>`;
const CHEV = '<svg viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 5.5 7 9.5 11 5.5"/></svg>';
const PWT = {
  vision: { l: "Visione", h: "Ti mostra in privato un indizio prima degli altri.", g: '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.6"/>', priv: 1 },
  mind: { l: "Lettura del pensiero", h: "Ti mostra in privato una cosa che sa un altro personaggio.", g: '<path d="M12 12.5a1.4 1.4 0 1 1 1.4-1.6 3.3 3.3 0 1 1-4.6 3.6 5.4 5.4 0 1 1 9-4.4"/><path d="M5 19.5c1.5-1 3-1.5 4-1.5"/>', tg: 1, priv: 1 },
  truth: { l: "Verità", h: "Un altro personaggio risponde sinceramente sì o no su un suo segreto.", g: '<path d="M12 3c1 4 5.2 6 5.2 10.2A5.2 5.2 0 0 1 6.8 13.2c0-2.4 1.4-4 2.4-5 .5 2 1.6 3 2.6 3-.2-3-.9-5.2.2-8.2Z"/>', tg: 1 },
  silence: { l: "Silenzio", h: "Un altro personaggio non può parlare liberamente fino alla portata successiva.", g: '<path d="M4.5 12h15"/><path d="M7.5 8.6c2.8-2.2 6.2-2.2 9 0M7.5 15.4c2.8 2.2 6.2 2.2 9 0"/>', tg: 1 },
  shield: { l: "Protezione", h: "Respinge il prossimo potere usato contro di te. Segreto.", g: '<path d="M12 3 19 6v5c0 4.6-3 8-7 10-4-2-7-5.4-7-10V6Z"/><path d="M9 12l2 2 4-4"/>', sec: 1 },
  double: { l: "Voto doppio", h: "Il tuo voto finale vale doppio. Segreto.", g: '<path d="M3.5 12.5 7.5 16.5 15 8"/><path d="M10.5 15.5l1 1L19 9"/>', sec: 1 },
  reveal: { l: "Rivelazione", h: "Svela subito a tutti un indizio della portata successiva.", g: '<circle cx="12" cy="12" r="3.6"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1"/>' },
  hint: { l: "Guida", h: "Ti mostra in privato un suggerimento su come leggere gli indizi.", g: '<path d="M12 2.8v2.4"/><path d="M8.2 6.6h7.6l-1 3.4H9.2Z"/><path d="M9.2 10c-1.6 1.4-2.4 3.2-2.4 5.2 0 3 2.3 5.6 5.2 5.6s5.2-2.6 5.2-5.6c0-2-.8-3.8-2.4-5.2"/><path d="M12 13.2v3.6"/>', priv: 1 },
  oracle: { l: "Profezia", h: "Ti mostra in privato un indizio che arriverà, a frammenti.", g: '<path d="M2.8 12S6.3 6.5 12 6.5 21.2 12 21.2 12 17.7 17.5 12 17.5 2.8 12 2.8 12Z"/><path d="M12 9.6v4.8M9.6 12h4.8"/><path d="M12 2.5v1.6M5.3 4.6l1 1.2M18.7 4.6l-1 1.2"/>', priv: 1 },
  freeze: { l: "Gelo", h: "Blocca il potere di un altro personaggio in questa portata e nella prossima.", g: '<path d="M12 2.6v18.8M3.9 7.3l16.2 9.4M3.9 16.7l16.2-9.4"/><path d="M9.6 4.4 12 6.6l2.4-2.2M9.6 19.6 12 17.4l2.4 2.2"/>', tg: 1 },
  heal: { l: "Cura", h: "Libera un altro personaggio da silenzi e geli e lo protegge dal prossimo potere.", g: '<path d="M12 20.4s-7.6-4.6-7.6-10.2A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.6 2.6c0 5.6-7.6 10.2-7.6 10.2Z"/><path d="M12 10.6v5M9.5 13.1h5"/>', tg: 1, ally: 1 },
  event: { l: "Evento", h: "Cambia le regole della portata per tutta la tavola: poteri ricaricati, silenzi e geli sciolti.", g: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4l1.8 1.8M16.8 16.8l1.8 1.8M5.4 18.6l1.8-1.8M16.8 7.2l1.8-1.8"/>' },
  bonus: { l: "Prova in più", h: "Aggiunge alla serata una prova che legge tutta la tavola.", g: '<path d="M6.5 3.5h8l3 3v14h-11Z"/><path d="M14.5 3.5v3h3"/><path d="M12 10.6v6M9 13.6h6"/>' },
  dual: { l: "Due volti", h: "Ti mostra due cose che saprebbe un altro personaggio: una è vera, l'altra è falsa.", g: '<circle cx="8.6" cy="12" r="5.2"/><circle cx="15.4" cy="12" r="5.2"/><path d="M7 11h.01M17 11h.01"/>', tg: 1, priv: 1 },
  risk: { l: "Tentazione", h: "Leggi il pensiero di un altro personaggio, ma poi resti ammutolito: lo vedranno tutti.", g: '<circle cx="12" cy="14.4" r="5.6"/><circle cx="12" cy="14.4" r="2.6"/><path d="M12 8.8c0-2.4 1.6-3.4 1-6-2.2 1.4-3.6 3-3 6"/>', tg: 1, priv: 1 },
  link: { l: "Legame", h: "Ti mostra in privato il potere di un altro personaggio e quanti usi gli restano.", g: '<path d="M10.3 13.7a3.6 3.6 0 0 0 5.1 0l3-3a3.6 3.6 0 0 0-5.1-5.1l-1.2 1.2"/><path d="M13.7 10.3a3.6 3.6 0 0 0-5.1 0l-3 3a3.6 3.6 0 0 0 5.1 5.1l1.2-1.2"/>', tg: 1, priv: 1 },
  boost: { l: "Ricarica", h: "Un altro personaggio può usare di nuovo il suo potere in questa portata.", g: '<path d="M9.6 3h4.8M10.4 3v5.4L5.8 17a2.6 2.6 0 0 0 2.3 3.8h7.8a2.6 2.6 0 0 0 2.3-3.8l-4.6-8.6V3"/><path d="M12 17.6v-4.4M10 15l2-2 2 2"/>', tg: 1, ally: 1 },
  redeem: { l: "Riscatto", h: "Ti liberi da silenzi e geli e vedi in privato un indizio della portata successiva. Funziona anche se il tuo potere è gelato.", g: '<path d="M12 20.5V8.5M7.5 12.5 12 8l4.5 4.5"/><path d="M5 4.5h14"/>', priv: 1 },
  luck: { l: "Fortuna", h: "Ti mostra in privato un indizio a caso, tra quelli che la tavola non ha ancora scoperto.", g: '<path d="M12 12c-3.4-1.2-5.6-3.6-3.6-5.6s4.4.2 3.6 5.6c1.2-3.4 3.6-5.6 5.6-3.6s-.2 4.4-5.6 3.6c3.4 1.2 5.6 3.6 3.6 5.6s-4.4-.2-3.6-5.6c-1.2 3.4-3.6 5.6-5.6 3.6s.2-4.4 5.6-3.6Z"/><path d="M12 12c1 3 2.4 5.6 4.6 8.4"/>', priv: 1 },
  free: { l: "Prodigio", h: "Un effetto da recitare: l'app lo annuncia, la tavola lo rispetta.", g: '<path d="M12 3c.8 4.8 4.2 8.2 9 9-4.8.8-8.2 4.2-9 9-.8-4.8-4.2-8.2-9-9 4.8-.8 8.2-4.2 9-9Z"/>' }
};
const pg = t => G((PWT[t] || PWT.free).g);
function powCard(w, left) {
  const T = PWT[w.t] || PWT.free, u = w.u || 1, l = left === undefined ? u : left;
  const how = T.sec ? "segreto" : T.priv ? "privato" : T.ally ? "aiuta un altro" : T.tg ? "su un bersaglio" : "annunciato a tutti";
  return `<div class="pwc"><span class="gi">${pg(w.t)}</span><span class="ty">${esc(T.l)} · ${how}</span><b>${esc(w.n)}</b><p>${esc(w.d)}</p>${w.from ? `<p class="cond">Si sblocca dalla ${w.from === 2 ? "seconda" : "terza"} portata di indagine.</p>` : ""}<span class="uses">${Array.from({ length: u }, (_, k) => `<i class="${k < l ? "on" : ""}"></i>`).join("")}${l === 1 ? "un uso" : l + " usi"} ${l === u ? "" : "rimasti"}</span></div>`;
}

/* ---------- epoche ---------- */
const WORLDS = [
  { k: "mito", n: "Antichità e mito", d: "Banchetti romani, dèi capricciosi e un vulcano che sbuffa.", m: "column", y: "Dal mito al 79 d.C." },
  { k: "rinasc", n: "Dal Rinascimento al Settecento", d: "Botteghe d'artista, pirati ai Caraibi, maschere sul Canal Grande.", m: "mask" },
  { k: "otto", n: "L'Ottocento", d: "Un saloon nel deserto e un castello gotico chiuso dalla neve.", m: "saloon" },
  { k: "nove", n: "Il Novecento", d: "Scavi in Egitto, anni ruggenti, dive, spie e discoteche in Riviera.", m: "radio" },
  { k: "oggi", n: "Oggi", d: "Una trattoria romana, un matrimonio in masseria, un rifugio isolato dalla neve.", m: "phone", y: "I giorni nostri" },
  { k: "altrove", n: "Altri mondi", d: "Regni con tre lune, accademie di magia, stazioni orbitali e supereroi.", m: "planet", y: "Fantasy, futuro, supereroi" }
];
const WI = k => Math.max(0, WORLDS.findIndex(w => w.k === k));
const WN = k => (WORLDS.find(w => w.k === k) || { n: "" }).n;
const isArc = c => !!c.arcano;
const SORTED = CASI.slice().sort((a, b) => WI(a.world) - WI(b.world) || (a.year || 0) - (b.year || 0) || a.title.localeCompare(b.title));
const byWorld = k => SORTED.filter(c => c.world === k);
function wYears(w) { if (w.y) return w.y; const ys = byWorld(w.k).map(c => c.year).filter(y => y > 0); if (!ys.length) return ""; const a = Math.min(...ys), b = Math.max(...ys); return a === b ? String(a) : a + "–" + b; }
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- stato ---------- */
const NIGHT0 = () => ({ step: 0, reached: 0, clues: {}, ballots: {}, closed: false, revealed: false, goals: {}, seen: {}, pw: {}, pwLast: {}, pwLog: [], silenced: {}, shield: {}, double: {}, pwSeen: {}, early: {}, frozen: {}, bon: {}, hintN: 0, evt: {}, tm: null });
function fix(s) { const d = NIGHT0(); for (const k in d) if (s[k] === undefined || s[k] === null) s[k] = d[k]; s.opened = s.opened || {}; if (s.revealed) s.closed=true; return s; }
function fresh() { const n = 16, seed = rseed(); return fix({ cid: CASI[0].id, n, names: SAMPLE.slice(), sample: true, seed, perm: shuffle(n, seed), opened: {} }); }
function load() {
  const s=lget(KEY,null);
  if (!s || !CASI.some(x=>x.id===s.cid) || !Array.isArray(s.names) || !Array.isArray(s.perm)
      || !Number.isInteger(s.n) || s.n<MIN_P || s.n>MAX_P || s.perm.length!==s.n
      || s.perm.slice().sort((a,b)=>a-b).some((v,i)=>v!==i)) return null;
  return fix(s);
}
let S = load() || fresh();
function save() { lset(KEY, S); }
const SND0 = { on: false, vol: .7, music:true, musicV:.34, sfx: true, sfxV: .8, amb: true, ambV: .5 };
let P = Object.assign({ cine: true, fx: true, trans: true, rmode: false, filt: "all", gen: "all", kind: "all", world: "all" }, lget(PREF, {}));
P.snd = Object.assign({}, SND0, P.snd || {});
RMF = !!P.rmode;
let PL = lget(PLAYKEY, {});
const saveP = () => lset(PREF, P), savePL = () => lset(PLAYKEY, PL);
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const fdate = d => { try { return new Date(d + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return d; } };
/* il timer segue l'orologio e si salva in S.tm: resta giusto se la pagina si ricarica o il telefono si blocca */
const T = { left: 0, run: false, step: -1, end: 0 };
function tmSave() { if (T.run) T.end = Date.now() + T.left * 1000; S.tm = { step: T.step, left: T.left, run: T.run, end: T.end }; save(); }
function tmTick() { T.left = Math.max(0, Math.ceil((T.end - Date.now()) / 1000)); if (T.left === 0) { T.run = false; tmSave(); } }
function tmLoad(i, secs) {
  const m = S.tm && S.tm.step === i ? S.tm : null;
  T.step = i; T.run = !!(m && m.run); T.left = m ? m.left : secs; T.end = m ? m.end : 0;
  if (T.run) tmTick();
}
function resetNight() { Object.assign(S, NIGHT0(),{notes:"",distributed:false}); T.step = -1; T.run = false; }
function resetGame() { resetNight(); S.opened = {}; }
let justPlayed = null;
function markPlayed(id) { if (PL[id]) return; PL[id] = { d: today() }; savePL(); justPlayed = id; const c = CASI.find(x => x.id === id); toast("«" + (c ? c.title : id) + "» ora risulta giocata"); }

const C = () => CASI.find(c => c.id === S.cid) || CASI[0];
const ordered = c => c.chars.filter(x => x.core).concat(c.chars.filter(x => !x.core));
/* finiti i nomi della lista, nome e cognome si mescolano: nessun doppione fino a MAX_P giocatori */
function extraName(seed, j) {
  const L = NAMES.length, k = (seed + j * 7) % L, turn = Math.floor(j / L);
  return turn ? NAMES[k].split(" ")[0] + " " + NAMES[(k + turn) % L].split(" ")[1] : NAMES[k];
}
function makeExtra(c, j, seed) {
  const L = c.extra.length, t = c.extra[j % L];
  const pool = c.chars.filter(x => x.core && x.id !== c.ghost).map(x => x.id);
  const r = rng(seed * 31 + j * 17 + 3), picks = [];
  while (picks.length < 3) { const id = pool[Math.floor(r() * pool.length)]; if (!picks.includes(id)) picks.push(id); }
  const fill = s => s.replace(/\{\{r(\d)\}\}/g, (m, k) => "[[" + picks[(+k - 1) % 3] + "]]");
  const round = Math.floor(j / L), xp = c.extraPow && c.extraPow.length ? c.extraPow[j % c.extraPow.length] : null;
  return { id: "x" + j, key: "x" + j, extra: 1, n: extraName(seed, j), r: t.r + (round ? " " + (round + 1) : ""), pub: t.pub, look: "Libero, in tema con l'ambientazione.", sec: t.sec, obj: t.obj.map(fill), know: [], acts: t.acts.map((s,i)=>fill(s)+(i===1?" "+witnessMission(j,picks):"")), pow: xp || undefined };
}
function entry(c, i, seed) { const o = ordered(c); return i < o.length ? Object.assign({ key: o[i].id }, o[i]) : makeExtra(c, i - o.length, seed); }
const pname = p => (S.names[p] || "").trim() || "Giocatore " + (p + 1);
function pmap() { const c = C(), m = {}; S.perm.forEach((ri, p) => { m[entry(c, ri, S.seed).key] = pname(p); }); return m; }
const codeFor = (c, ri, seed) => c.code + String((ri * 37 + seed) % 100).padStart(2, "0") + "-" + seed;
function decode(str) {
  const m = String(str).toUpperCase().replace(/\s/g, "").match(/^([A-Z])(\d{2})-?(\d{3})$/);
  if (!m) return null;
  const c = CASI.find(x => x.code === m[1]); if (!c) return null;
  const seed = +m[3], ri = ((((+m[2] - seed) % 100) + 100) % 100 * 73) % 100;
  return ri < MAX_P ? { c, ri, seed } : null;
}
function nameOf(c, id) { const ch = c.chars.find(x => x.id === id); return ch ? ch.n : id; }
function fmt(t, c, map) { return esc(t).replace(/\[\[(\w+)\]\]/g, (m, id) => '<b class="tk">' + esc(nameOf(c, id)) + "</b>" + (map && map[id] ? ' <span class="pl">(' + esc(map[id]) + ")</span>" : "")).replace(/\n/g, "<br>"); }
const plain = (t, c, map) => String(t || "").replace(/\[\[(\w+)\]\]/g, (m, id) => nameOf(c, id) + (map && map[id] ? " (" + map[id] + ")" : ""));
const narrator = i => (S.seed * 3 + i * 5) % S.n;
function reader(i, j) { let p = (S.seed + i * 7 + j * 3 + 1) % S.n; if (p === narrator(i) && S.n > 1) p = (p + 1) % S.n; return p; }
const suspects = c => S.perm.map(ri => entry(c, ri, S.seed)).filter(e => !e.extra && e.key !== c.ghost);
function tally() { const t = {}; Object.entries(S.ballots).forEach(([p, k]) => { t[k] = (t[k] || 0) + (S.double[p] ? 2 : 1); }); return t; }

/* ---------- ritratti: un busto per ogni personaggio, disegnato dal costume scritto nella sua scheda ---------- */
const BTINT = [[/\bross[oiae]\b/, "#a33a3c"], [/\bverd[ei]\b/, "#47785a"], [/\bblu\b/, "#3d5c9e"], [/azzurr|celeste/, "#78a6cc"], [/\bviola\b/, "#7552a0"], [/\brosa\b/, "#cf8fa0"], [/\boro\b|dorat/, "#c99c48"], [/marron|cuoio|sabbia/, "#7d583c"], [/bianc/, "#cfcabd"], [/grigi/, "#7d8396"], [/\bner[oaie]\b|scur|frac|smoking/, "#30364f"]];
const BHATS = [
  [/bautta|tricorno/, "tricorn"], [/cilindro/, "top"], [/bombetta/, "bowler"], [/colbacco/, "fur"], [/casco|elmo/, "helm"], [/cappello a punta/, "wizard"], [/sonagli|arlecchino/, "jester"],
  [/corona d'alloro|corona di (foglie|vite|asfodeli|spighe|rami)|coroncina di foglie/, "laurel"], [/corona|diadema/, "crown"], [/turbant/, "turban"], [/da chef|da cuoco|cappello alto|cuoco/, "chef"],
  [/bandana|fazzoletto (in testa|rosso)/, "bandana"], [/cappuccio/, "hood"], [/velett|\bvel[oi]\b|mantiglia/, "veil"], [/cloche|cappellino/, "cloche"], [/berretto|coppola|basco|visiera/, "cap"], [/cuffi(a|etta)( storta)?(,|\.|$)/, "bonnet"],
  [/fascia (piumata|nei)|piuma/, "band"], [/capp(ello|ell)|panama|petaso/, "fedora"], [/cuffie/, "phones"]
];
const cardKey = t => t.split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 99991, 7);
function bust(ch) {
  const lk = (ch.look || "").toLowerCase(), k = cardKey(ch.key || ch.id || "x"), has = re => re.test(lk), f = ch.g === "f";
  const tint = BTINT.map(([re, c]) => [lk.search(re), c]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]);
  const cl = tint.length ? tint[0][1] : ["#5b6a99", "#8a6650", "#64806c", "#8d5f73"][k % 4], c2 = (tint.find(x => x[1] !== cl) || [0, "#e2c276"])[1];
  const hr = has(/biond|platino|ossigenat/) ? "#d2a862" : has(/capelli rossi|barba rossa/) ? "#a8522e" : has(/capelli bianchi|barba bianca|argentate/) ? "#c9c5bb" : ["#31221d", "#4b3021", "#6b4529", "#241c22", "#8b8780"][(k >> 3) % (f ? 4 : 5)];
  const sk = ["#ecd2ab", "#dfbd92", "#c99f74", "#f0dcc0"][(k >> 5) % 4], ink = "#171a2b", hat = (BHATS.find(h => has(h[0])) || [0, ""])[1], st = (k >> 2) % 3;
  const loose = f ? has(/capelli (sciolti|lunghi|spettinat|voluminosi)|cotonat/) : has(/capelli lunghi|barba lung|criniera/), H = c => `fill="${c}"`;
  let back = "", hair = "", top = "", face = "", wear = "";
  if (hat !== "hood" && hat !== "veil") {
    if (f) {
      if (loose || st === 1) back = `<path ${H(hr)} d="M34 118C26 84 32 44 60 44S94 84 86 118C76 124 44 124 34 118Z"/>`;
      else if (st === 0) back = `<circle ${H(hr)} cx="60" cy="42" r="11"/>`;
      else back = `<path ${H(hr)} d="M35 92C30 60 40 45 60 45S90 60 85 92Z"/>`;
      hair = `<path ${H(hr)} d="M40 76C37 52 47 46 61 46S84 53 80 76C77 66 72 60 62 58 52 62 43 64 40 76Z"/>`;
    } else hair = has(/spettinat|scompigliat|incolt/) ? `<path ${H(hr)} d="M39 72L33 54 42 53 41 40 52 44 58 33 66 43 77 36 77 47 88 50 81 58 81 72 76 62Q60 54 44 63Z"/>` : [`<path ${H(hr)} d="M40 72C36 52 46 45 61 45S85 52 80 72L76 62Q60 60 48 58L43 64Z"/>`, `<path ${H(hr)} d="M40 74C37 54 47 47 60 47S83 54 80 74L77 63Q70 55 60 55T43 63Z"/>`, `<path ${H(hr)} d="M40 72C36 56 40 42 58 43 74 38 88 48 80 72L76 61Q62 63 50 56L43 63Z"/>`, `<path ${H(hr)} d="M40 78C37 62 41 56 45 54L43 70ZM80 78C83 62 79 56 75 54L77 70ZM46 53Q60 40 74 53 60 47 46 53Z"/>`, `<path ${H(hr)} d="M40 74C36 54 42 38 62 34 80 32 90 44 81 72L77 60Q66 50 50 60L43 64Z"/>`][(k >> 2) % 5];
    if (!f && loose) back = `<path ${H(hr)} d="M38 108C32 78 38 46 60 46S88 78 82 108Z"/>`;
  }
  /* abito */
  wear = `<path ${H(cl)} d="M10 162C13 128 36 116 50 112L60 122 70 112C84 116 107 128 110 162Z"/>`;
  if (has(/frac|smoking|completo|giacca|redingote|tailleur|sposo|cappotto|impermeabile/)) wear += `<path ${H("#ece6d6")} d="M50 112L60 156 70 112 60 120Z"/><path ${H(ink)} fill-opacity=".45" d="M48 112L58 160H44L36 124ZM72 112L62 160H76L84 124Z"/>`;
  if (has(/papillon|frac|smoking/)) wear += `<path ${H(ink)} d="M60 124l-10-5v10ZM60 124l10-5v10Z"/>`;
  else if (has(/cravatta|completo/)) wear += `<path ${H(c2)} d="M57 121h6l3 28-6 7-6-7Z"/>`;
  if (has(/tonaca|talare|collarino|colletto bianco|abate/)) wear += `<path ${H(ink)} fill-opacity=".5" d="M10 162C13 128 36 116 50 112L60 122 70 112C84 116 107 128 110 162Z"/><rect ${H("#f4eede")} x="54" y="113" width="12" height="7" rx="1.5"/>`;
  if (has(/mantello|tabarro|pastrano|scialle|stola|toga|boa/)) wear += `<path ${H(c2)} d="M8 162C10 130 32 116 47 111L56 128Q34 136 30 162ZM112 162C110 130 88 116 73 111L64 128Q86 136 90 162Z"/><circle ${H("#e2c276")} cx="60" cy="129" r="4"/>`;
  if (has(/armatura/)) wear += `<path fill="none" stroke="#e9eef6" stroke-opacity=".6" stroke-width="2.5" d="M24 136Q60 156 96 136M32 126Q60 142 88 126"/>`;
  if (has(/divisa|uniforme|medagli|gradi|alamari|militare/)) wear += `<path ${H("#e2c276")} d="M14 134l20-10 4 7-22 11ZM106 134l-20-10-4 7 22 11Z"/><circle ${H("#e2c276")} cx="80" cy="144" r="3.4"/>`;
  if (has(/grembiule/)) wear += `<path ${H("#e9e2d0")} d="M42 162L46 134H74L78 162Z"/><path stroke="#e9e2d0" stroke-width="3" d="M46 134L42 116M74 134L78 116"/>`;
  if (has(/stelle/)) wear += `<path ${H("#f4e3ad")} d="M30 140l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1ZM90 138l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z"/>`;
  if (has(/perle|collana|giaietto|gioielli/)) wear += `<path fill="none" stroke="#f6efdf" stroke-width="3.6" stroke-linecap="round" stroke-dasharray=".1 5.4" d="M46 115Q60 140 74 115"/>`;
  if (has(/sciarpa|foulard/)) wear += `<path ${H(c2)} d="M42 110Q60 124 78 110V120Q60 134 42 120ZM66 122l12 28-11 3-9-28Z"/>`;
  if (has(/catena d'oro|catene/)) wear += `<path fill="none" stroke="#e2c276" stroke-width="3" stroke-dasharray="5 2" d="M42 118Q60 152 78 118"/>`;
  /* volto */
  if (has(/barba|criniera/)) face += has(/lung|bianca/) ? `<path ${H(hr)} d="M41 74Q42 88 50 88 60 84 70 88 78 88 79 74 84 112 60 134 36 112 41 74Z"/>` : `<path ${H(hr)} d="M41 72Q43 86 51 86 60 82 69 86 77 86 79 72 82 102 60 104 38 102 41 72Z"/>`;
  if (has(/baff/)) face += `<path ${H(hr)} d="M60 83Q51 78 43 86 51 92 60 87 69 92 77 86 69 78 60 83Z"/>`;
  if (has(/maschera|bautta/)) face += `<path ${H(has(/bianca|bautta/) ? "#f4eede" : c2)} d="M39 66Q50 62 60 68 70 62 81 66 82 82 70 81 63 80 60 74 57 80 50 81 38 82 39 66Z"/><path ${H(ink)} d="M45 72q5-4 10 1-5 4-10-1ZM75 72q-5-4-10 1 5 4 10-1Z"/>`;
  else if (has(/monocolo/)) face += `<circle cx="69" cy="72" r="7" fill="#fff" fill-opacity=".25" stroke="${ink}" stroke-width="2"/><path d="M75 76q4 14 0 26" fill="none" stroke="${ink}" stroke-width="1.4"/>`;
  else if (has(/occhiali (scuri|da sole|a specchio)/)) face += `<path ${H(ink)} d="M42 67h36v4q-1 9-9 9-7 0-8-8h-2q-1 8-8 8-8 0-9-9Z"/>`;
  else if (has(/occhial(i|ini)|occhialetto/)) face += `<g fill="#fff" fill-opacity=".22" stroke="${ink}" stroke-width="2"><circle cx="51" cy="73" r="6.5"/><circle cx="69" cy="73" r="6.5"/><path d="M57.5 72h5"/></g>`;
  if (has(/naso rosso/)) face += `<circle ${H("#c8182f")} cx="60" cy="80" r="6"/>`;
  if (has(/orecchini/)) face += `<circle ${H("#e2c276")} cx="39" cy="86" r="4"/><circle ${H("#e2c276")} cx="81" cy="86" r="4"/>`;
  /* cappelli */
  const hc = cl === "#30364f" ? "#444c6e" : cl, tr = "#e2c276";
  top = ({
    tricorn: `<path ${H("#3a4160")} d="M22 58Q38 28 60 32 82 28 98 58 78 50 60 60 42 50 22 58Z"/><path fill="none" stroke="${tr}" stroke-width="2" d="M22 58Q42 50 60 60 78 50 98 58"/>`,
    top: `<path ${H("#3a4160")} d="M42 54L40 14H80L78 54Z"/><rect ${H("#3a4160")} x="28" y="51" width="64" height="7" rx="3.5"/><path ${H(c2)} d="M41.5 44h37l-.5 8H42Z"/>`,
    bowler: `<path ${H("#4a4052")} d="M39 55Q38 28 60 28T81 55Z"/><rect ${H("#4a4052")} x="28" y="52" width="64" height="7" rx="3.5"/>`,
    fur: `<path ${H("#5b4636")} d="M36 60Q32 28 60 28T84 60Q60 52 36 60Z"/>`,
    helm: `<path ${H(has(/colonial/) ? "#d9cba6" : "#9aa5bb")} d="M36 62Q34 28 60 28T84 62Q60 54 36 62Z"/><path fill="none" stroke="${tr}" stroke-width="3" d="M60 28V56"/>${has(/pennacchio/) ? `<path ${H("#a33a3c")} d="M56 30Q50 8 78 12 96 18 94 44 84 24 62 30Z"/>` : ""}`,
    wizard: `<path ${H(hc)} d="M38 56L66 0 72 26 83 56Z"/><path ${H(hc)} d="M22 58q38-14 76 0-38 12-76 0Z"/><path ${H(tr)} d="M39 49q20-6 41 0l2 6q-22-6-45 0Z"/>`,
    jester: `<path ${H("#a33a3c")} d="M40 60Q34 34 14 40 28 20 60 34V58Z"/><path ${H("#c99c48")} d="M80 60Q86 34 106 40 92 20 60 34V58Z"/><circle ${H(tr)} cx="14" cy="42" r="5"/><circle ${H(tr)} cx="106" cy="42" r="5"/>`,
    laurel: `<g ${H("#7fa05c")}>${[0, 1, 2, 3].map(j => `<ellipse cx="${41 + j * 4.5}" cy="${62 - j * 5}" rx="7" ry="3.2" transform="rotate(${-70 + j * 16} ${41 + j * 4.5} ${62 - j * 5})"/><ellipse cx="${79 - j * 4.5}" cy="${62 - j * 5}" rx="7" ry="3.2" transform="rotate(${70 - j * 16} ${79 - j * 4.5} ${62 - j * 5})"/>`).join("")}</g>`,
    crown: `<path ${H(has(/ghiaccio|argento/) ? "#cfe0f2" : tr)} d="M40 54L36 28 50 40 60 22 70 40 84 28 80 54Q60 48 40 54Z"/><circle ${H("#a33a3c")} cx="60" cy="43" r="3.5"/>`,
    turban: `<path ${H(c2)} d="M36 60Q28 28 60 28T84 60Q60 50 36 60Z"/><path fill="none" stroke="${ink}" stroke-opacity=".35" stroke-width="2" d="M38 54Q56 28 80 40M40 42Q64 40 82 56"/><circle ${H(tr)} cx="60" cy="48" r="4.5"/>`,
    chef: `<path ${H("#f1ecdf")} d="M42 56V40Q26 34 34 20 44 10 54 16 62 6 74 14 92 14 88 30 86 38 78 40V56Q60 50 42 56Z"/>`,
    bandana: `<path ${H("#a33a3c")} d="M39 62Q36 40 60 40T81 62Q60 52 39 62ZM80 58l14 8-6 4 4 8-12-12Z"/>`,
    hood: `<path ${H(c2 === "#e2c276" ? cl : c2)} d="M28 122Q20 34 60 30 100 34 92 122 86 116 82 96 88 52 60 50 32 52 38 96 34 116 28 122Z"/>`,
    veil: `<path ${H(has(/nero|lutto|scur/) ? "#4a5070" : "#e6e1d4")} fill-opacity=".94" d="M26 134Q22 40 60 38 98 40 94 134 84 128 80 84 78 58 60 56 42 58 40 84 36 128 26 134Z"/>`,
    cloche: f ? `<path ${H(c2)} d="M36 66Q32 34 60 34T84 66Q60 54 36 66Z"/><path fill="none" stroke="${ink}" stroke-opacity=".45" stroke-width="4" d="M37 58Q60 47 83 58"/>` : `<path ${H(c2)} d="M40 58Q38 36 60 36T80 58Q60 52 40 58ZM74 54q18 0 24 8-14 2-24-2Z"/>`,
    cap: `<path ${H(c2)} d="M34 56Q34 34 62 35 88 36 86 56 60 48 34 56Z"/><path ${H(ink)} fill-opacity=".4" d="M38 56q22-10 46 0-22 6-46 0Z"/>`,
    bonnet: `<path ${H("#f1ecdf")} d="M36 66Q30 32 60 32T84 66Q74 52 60 54 46 52 36 66Z"/>`,
    band: `<path ${H(tr)} d="M39 60Q60 48 81 60V66Q60 54 39 66Z"/><path ${H(c2 === tr ? "#e9dcc4" : c2)} d="M76 58Q66 30 84 10 98 30 82 58Z"/>`,
    fedora: `<path ${H(hc)} d="M41 54L45 30Q60 38 75 30L79 54Z"/><path ${H(hc)} d="M20 57q40-14 80 0-40 12-80 0Z"/><path ${H(ink)} fill-opacity=".5" d="M42 47q18-5 36 0l1 6q-19-5-38 0Z"/>`,
    phones: `<path fill="none" stroke="#8f96aa" stroke-width="5" d="M38 74Q34 38 60 38T82 74"/><rect ${H("#8f96aa")} x="32" y="68" width="10" height="18" rx="5"/><rect ${H("#8f96aa")} x="78" y="68" width="10" height="18" rx="5"/>`
  })[hat] || "";
  /* chi non è umano */
  let skin = sk;
  if (has(/becco/)) { skin = "#4f9a5f"; back = ""; hair = `<path ${H("#a33a3c")} d="M42 62Q34 36 52 40 56 22 66 38 84 34 78 62 60 50 42 62Z"/>`; face = `<circle ${H("#fff")} cx="50" cy="70" r="5"/><circle ${H("#fff")} cx="70" cy="70" r="5"/><circle ${H(ink)} cx="50" cy="70" r="2.4"/><circle ${H(ink)} cx="70" cy="70" r="2.4"/><path ${H("#e2a53c")} d="M51 78Q60 72 69 78 68 96 60 100 58 90 51 78Z"/>`; top = ""; }
  else if (has(/movimenti a scatti/)) { skin = "#a9b4c8"; back = `<path d="M60 48V26" stroke="#a9b4c8" stroke-width="3"/><circle ${H(tr)} cx="60" cy="24" r="5"/>`; hair = `<path ${H("#7d8aa3")} d="M39 60Q40 46 60 46T81 60Z"/>`; face = `<rect ${H(ink)} x="44" y="67" width="32" height="10" rx="5"/><circle ${H("#8fe3ff")} cx="52" cy="72" r="2.6"/><circle ${H("#8fe3ff")} cx="68" cy="72" r="2.6"/>`; top = ""; }
  else if (has(/orecchie da gatto|orecchie finte da lupo/)) top = `<path ${H(hr)} d="M40 60L38 34 55 48ZM80 60L82 34 65 48Z"/><path ${H("#cf8fa0")} d="M43 54L42 42 50 49ZM77 54L78 42 70 49Z"/>`;
  return `<svg class="bust" viewBox="0 0 120 160" aria-hidden="true">${back}<path ${H(skin)} d="M51 88H69V112L60 122 51 112Z"/><path fill="#171a2b" fill-opacity=".22" d="M51 96Q60 104 69 96V101Q60 110 51 101Z"/>${wear}<path ${H(skin)} d="M41 68Q41 48 60 48T79 68Q79 98 60 100 41 98 41 68Z"/>${hair}${face}${top}</svg>`;
}

/* ---------- busta del personaggio ---------- */
function cardHTML(c, e, player, map) {
  const acts = c.steps.filter(s => s.k === "atto"), L = t => fmt(t, c, map);
  return `<div class="chead"><span class="cmono">${bust(e)}</span><div class="chtx"><p class="who">${player ? "Busta di " + esc(player) : "La tua busta"}, «${esc(c.title)}»</p>
  <h2 class="cn">${esc(e.n)}</h2><p class="role">${esc(e.r)}</p></div>${isArc(c) ? `<span class="cbadge pfx-${c.pfx || "arc"}">${SIGIL}Arcano</span>` : ""}</div>
  ${e.killer ? '<div class="stamp">Sei l\'assassino</div>' : ""}
  ${c.ghost === e.key ? '<div class="note">Sei la vittima: giochi da vivo nell\'antipasto, muori nella portata «Il delitto» e poi continui come Fantasma.</div>' : ""}
  ${e.extra ? '<div class="note">Ruolo aggiuntivo: non sei un sospettato e non puoi essere l\'assassino, ma i tuoi obiettivi e le tue domande muovono la serata.</div>' : ""}
  <div class="note">Leggi tutto adesso, con calma. Durante la cena torna qui solo per le azioni della portata in corso.</div>
  <section><h3>Cosa sanno tutti di te</h3><p>${L(e.pub)}</p><p class="small">Questa parte puoi raccontarla ad alta voce all'aperitivo. Costume: ${L(e.look)}</p></section>
  <section class="secret"><h3>Il tuo segreto</h3><p>${L(e.sec)}</p></section>
  ${e.pow ? `<section class="powsec"><h3>Il tuo potere</h3>${powCard(e.pow)}<p class="small" style="margin-top:10px">Si usa dalla scheda «Serata» del telefono della serata: «Usa un potere», poi tocca il tuo nome. Al massimo un potere a portata, dall'antipasto al dolce.</p></section>` : ""}
  ${e.killer && e.killer_info ? `<section class="kill"><h3>Cosa è successo davvero</h3><p>${L(e.killer_info.truth)}</p><h3>Come giocare da assassino</h3><p>${L(e.killer_info.tips)}</p></section>` : ""}
  <section><h3>I tuoi obiettivi</h3><ul>${e.obj.map(o => "<li>" + L(o) + "</li>").join("")}</ul><p class="small">Ogni obiettivo completato vale un punto nella classifica finale.</p></section>
  ${e.know && e.know.length ? `<section><h3>Cosa sai</h3><ul>${e.know.map(o => "<li>" + L(o) + "</li>").join("")}</ul></section>` : ""}
  <section><h3>Le tue azioni, portata per portata</h3>${acts.map((s, i) => `<div class="act"><p class="course">${esc(s.course)}: ${esc(s.title)}</p><p>${L(e.acts[i] || "Improvvisa: fai domande e insegui i tuoi obiettivi.")}</p></div>`).join("")}</section>
  <p class="foot2">Puoi mentire o tacere sui tuoi segreti. Sul delitto (dove eri, cosa hai fatto e visto) ${e.killer ? "puoi mentire: sei l'unico." : "non puoi mentire: al massimo puoi rifiutarti di rispondere."} Se la tua busta ti dà una regola speciale, vale quella. Non mostrare questa busta a nessuno.</p>${c.fan ? `<p class="foot2 fan2">${esc(c.fan)}</p>` : ""}`;
}
function cardText(c, e, player, map) {
  const P2 = t => plain(t, c, map), acts = c.steps.filter(s => s.k === "atto");
  const out = ["BUSTA DI " + player.toUpperCase() + ", «" + c.title + "»", "", e.n + ", " + e.r];
  if (e.killer) out.push("*** SEI L'ASSASSINO ***");
  out.push("", "Cosa sanno tutti di te: " + P2(e.pub), "Costume: " + P2(e.look), "", "Il tuo segreto: " + P2(e.sec));
  if (e.pow) out.push("", "Il tuo potere: " + e.pow.n + " (" + (PWT[e.pow.t] || PWT.free).l + ", " + (e.pow.u === 1 ? "un uso" : e.pow.u + " usi") + "). " + e.pow.d, "Si usa dalla scheda Serata, al massimo uno a portata.");
  if (e.killer && e.killer_info) out.push("", "Cosa è successo davvero: " + P2(e.killer_info.truth), "Come giocare da assassino: " + P2(e.killer_info.tips));
  out.push("", "Obiettivi (1 punto ciascuno):", ...e.obj.map(o => "- " + P2(o)));
  if (e.know && e.know.length) out.push("", "Cosa sai:", ...e.know.map(o => "- " + P2(o)));
  out.push("", "Azioni:", ...acts.map((s, i) => s.course + ": " + P2(e.acts[i] || "Improvvisa.")));
  out.push("", "Puoi mentire sui tuoi segreti; sul delitto mente solo l'assassino.");
  return out.join("\n");
}

const SVM = (m, cls) => `<svg class="ill ${cls || ""}" viewBox="0 0 400 240" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${(MOT[m] || MOT.question)()}</svg>`;

/* ---------- le storie ---------- */
function caseCard(x, c) {
  const pl = PL[x.id], sel = x.id === c.id, arc = isArc(x);
  return `<article class="case ${arc ? "arc" : ""} ${pl ? "played" : ""} ${sel ? "sel" : ""}" style="--acc:${accOf(x)}" data-cid="${x.id}">
    <a class="cl" href="#storia-${x.id}" aria-label="«${esc(x.title)}»: apri la scheda"><div class="cart">${posterOf(x)}</div>
    <div class="cbody"><p class="cmeta"><span>${esc(x.genre || WN(x.world))}</span><span>${esc(x.era)}</span></p><h3 class="ctit">${esc(x.title)}</h3><p class="csub">${esc(x.sub)}</p><p class="fit"></p></div></a>
    <div class="cfoot"><span class="chip">${esc(x.durata)}</span><span class="chip">${x.min}–${x.chars.length} ruoli originali</span>${x.id === "nando" ? '<span class="chip">per cominciare</span>' : ""}
    <button class="heart" data-a="favorite" data-id="${x.id}" aria-pressed="${!!P.saved?.[x.id]}" aria-label="Preferiti · ${esc(x.title)}">${P.saved?.[x.id]?"♥":"♡"}</button><button class="pt" data-a="played" data-id="${x.id}" aria-pressed="${!!pl}" aria-label="${pl ? "Giocata il " + esc(fdate(pl.d)) + ": tocca per segnarla da giocare" : "Segna «" + esc(x.title) + "» come già giocata"}"><span class="box" aria-hidden="true">${pl ? "✓" : ""}</span>${pl ? "Giocata" : "Già giocata?"}</button></div>
    ${arc ? `<span class="badge">${SIGIL}Arcano</span>` : ""}${sel ? '<span class="pick">Scelta</span>' : ""}
    ${pl ? `<span class="stamp2 ${justPlayed === x.id ? "new" : ""}" aria-hidden="true">Giocata<small>${esc(fdate(pl.d))}</small></span>` : ""}</article>`;
}
const passes = x => (P.filt === "all" || (P.filt === "done") === !!PL[x.id]) && (P.kind === "all" || (P.kind === "arc") === isArc(x)) && (P.world === "all" || x.world === P.world);
function vStorie() {
  const c = C(), N = CASI.length, np = CASI.filter(x => PL[x.id]).length, na = CASI.filter(isArc).length;
  if (!["all", "classic", "arc"].includes(P.kind)) P.kind = "all";
  if (P.world !== "all" && !WORLDS.some(w => w.k === P.world)) P.world = "all";
  const list = SORTED.filter(passes);
  const cards = list.map(x => caseCard(x, c)).join("") || `<p class="empty">${P.filt === "done" ? "Nessuna storia giocata con questi filtri, per ora." : "Nessuna storia da giocare con questi filtri: provate a toglierne qualcuno."}</p>`;
  const segs = [["all", "Tutte", N], ["todo", "Da giocare", N - np], ["done", "Già giocate", np]].map(([v, l, k]) => `<button data-a="filt" data-v="${v}" aria-pressed="${P.filt === v}">${l} <i>${k}</i></button>`).join("");
  const kinds = [["all", "Tutti i tipi"], ["classic", "Classiche"], ["arc", SIGIL + "Arcane"]].map(([v, l]) => `<button class="${v === "arc" ? "ka" : ""}" data-a="kind" data-v="${v}" aria-pressed="${P.kind === v}">${l}</button>`).join("");
  const worlds = [{ k: "all", n: "Tutte le epoche" }].concat(WORLDS).map(w => `<button class="gchip" data-a="world" data-v="${w.k}" aria-pressed="${P.world === w.k}">${esc(w.n)}</button>`).join("");
  return `<div class="wrap page"><header class="phead"><h1>Le storie</h1><p class="lead">${N} casi, ${na} con poteri arcani. Trova quello giusto per la tua tavola.</p>
    <div class="pcount"><span>${np} su ${N} già giocate</span><span class="pbar"><span style="width:${Math.round(np / N * 100)}%"></span></span></div></header>
    <div class="fbar ${search.expanded?"expanded":""}">${searchBar()}<button id="filtersBtn" class="btn" data-a="filters" aria-expanded="${search.expanded||false}">Filtri e preferiti <span aria-hidden="true">${search.expanded?"−":"+"}</span></button><div class="frow"><div class="seg" role="group" aria-label="Quali storie mostrare">${segs}</div><div class="seg" role="group" aria-label="Tipo di storia">${kinds}</div><button class="btn" data-a="lucky">Pesca una storia nuova</button></div>
    <div class="gens" role="group" aria-label="Epoca">${worlds}</div></div>
    <div id="found" role="status"></div><div class="cards">${list.length?cards:""}</div></div>`;
}
function vStoria(id) {
  const x = CASI.find(c => c.id === id) || C(), i = SORTED.indexOf(x), prev = SORTED[(i - 1 + SORTED.length) % SORTED.length], next = SORTED[(i + 1) % SORTED.length];
  const core = x.chars.filter(c => c.core), opt = x.chars.filter(c => !c.core), sel = S.cid === x.id, pl = PL[x.id], arc = isArc(x);
  const person = p => `<div class="person"><span class="pface">${bust(p)}</span><b>${esc(p.n)}</b><span class="r">${esc(p.r)}</span><p>${fmt(p.pub, x, null)}</p></div>`;
  const pows = arc ? [...new Map(x.chars.filter(p => p.pow).map(p => [p.pow.n, p.pow])).values()] : [];
  return `<div class="wrap page story ${arc ? "arc" : ""}" style="--acc:${accOf(x)}"><nav class="crumbs" aria-label="Percorso"><a href="#storie">← Tutte le storie</a></nav>
  <section class="shero"><div class="stext"><p class="sw">${arc ? `<span class="badge">${SIGIL}Arcano</span>` : ""}<span class="w1">${esc(WN(x.world))}</span><span class="mute">${esc(x.era)}</span></p>
    <h1>${esc(x.title)}</h1><p class="ssub">${esc(x.sub)}</p>
    <dl class="facts"><div><dt>Luogo</dt><dd>${esc(x.place)}</dd></div><div><dt>Genere</dt><dd>${esc(x.genre || "")}</dd></div><div><dt>Durata</dt><dd>${esc(x.durata)}</dd></div><div><dt>Giocatori</dt><dd>da ${x.min} a ${MAX_P}</dd></div></dl>
    <div class="row">${sel ? `<a class="btn main" href="#prepara">Prepara questa serata <span class="ar">→</span></a>` : `<button class="btn main" data-a="choose" data-id="${x.id}">Gioca questa storia <span class="ar">→</span></button>`}<button class="btn ghost" data-a="intro" data-id="${x.id}"><span aria-hidden="true">▶</span> Introduzione</button><button class="btn" data-a="played" data-id="${x.id}" aria-pressed="${!!pl}">${pl ? "Giocata il " + esc(fdate(pl.d)) : "Segna come già giocata"}</button></div>
    ${pl ? `<p class="warn">L'avete giocata il ${esc(fdate(pl.d))}: chi c'era conosce già la soluzione.</p>` : ""}
    ${x.fan ? `<p class="fan">${esc(x.fan)}</p>` : ""}</div>
    <div class="sart"><div class="arch">${posterOf(x, 1)}</div>${pl ? `<span class="stamp2" aria-hidden="true">Giocata<small>${esc(fdate(pl.d))}</small></span>` : ""}</div></section>
  <section class="sgrid2"><div class="prem"><h2>La premessa</h2><p class="big">${esc(x.premise || x.sub)}</p></div><aside class="tile vict"><h3>La vittima</h3><p class="vn">${esc(x.vittima.nome)}</p><p>${esc(x.vittima.desc)}</p></aside></section>
  ${x.hl ? `<section class="sec"><h2>Cosa vi aspetta</h2><ul class="hls">${x.hl.map(h => `<li>${arc ? SIGIL : G('<path d="M12 3c2.6 4 5 6.6 5 10a5 5 0 0 1-10 0c0-3.4 2.4-6 5-10Z"/>')}<span>${esc(h)}</span></li>`).join("")}</ul></section>` : ""}
  ${arc ? `<section class="sec"><h2>I poteri in gioco</h2><p class="lead">${esc(x.powers || "")}</p><div class="pows">${pows.map(w => `<span class="pchip">${pg(w.t)}${esc(w.n)} <small>${esc((PWT[w.t] || PWT.free).l)}</small></span>`).join("")}</div><p class="small">Chi ha quale potere lo scopre solo aprendo la propria busta. Le regole dei poteri sono in «Come si gioca».</p></section>` : ""}
  <section class="sec"><h2>I personaggi</h2><p class="lead">Nomi e ruoli sono pubblici, come in un invito. Segreti, obiettivi e il nome dell'assassino restano nelle buste.</p>
    <div class="people">${core.map(person).join("")}</div>
    ${opt.length ? `<h3 class="optt">Con più di ${x.min} giocatori entrano anche</h3><div class="people opt">${opt.map(person).join("")}</div>` : ""}
    <p class="small" style="margin-top:14px">Oltre ${x.chars.length} giocatori l'app crea ruoli aggiuntivi in tema, con segreto, obiettivi e azioni.</p></section>
  <section class="sec"><h2>Per l'invito</h2><div class="inv"><div class="tile"><h3>Dress code</h3><p>${esc(x.dress)}</p></div><div class="tile"><h3>Menù consigliato</h3><p>${esc(x.menu)}</p></div></div></section>
  <nav class="pn" aria-label="Altre storie"><a href="#storia-${prev.id}"><small>Storia precedente</small><b>${esc(prev.title)}</b></a><a href="#storia-${next.id}"><small>Storia successiva</small><b>${esc(next.title)}</b></a></nav></div>`;
}

/* ---------- prepara ---------- */
function vPrepara() {
  const c = C(), U = ordered(c).length, n = S.n, opened = Object.keys(S.opened).length;
  const names = Array.from({ length: n }, (_, p) => `<label>${p + 1}<input data-name="${p}" value="${esc(S.names[p] || "")}" placeholder="Giocatore ${p + 1}" aria-label="Nome giocatore ${p + 1}"></label>`).join("");
  const note = n < c.min ? `<p class="warn">«${esc(c.title)}» richiede almeno ${c.min} giocatori: sotto questo numero mancherebbero personaggi necessari alla soluzione. Aggiungete giocatori o scegliete un'altra storia.</p>`
    : n > U ? `<p class="hint">La storia ha ${U} personaggi: ${n - U} ${n - U === 1 ? "giocatore riceverà" : "giocatori riceveranno"} un ruolo aggiuntivo creato dall'app, con segreto, obiettivi e azioni${isArc(c) ? ", e anche un potere" : ""}. Non sono sospettati, ma giocano come tutti.</p>`
    : `<p class="hint">In gioco ${n} personaggi su ${U}. Quelli necessari alla soluzione entrano sempre; gli altri si aggiungono in ordine.</p>`;
  return `<div class="wrap page"><header class="phead"><h1>Prepara la serata</h1><p class="lead">Dite quanti siete, scrivete i nomi e lasciate che l'app distribuisca i personaggi. Chi prepara vede solo nomi e ruoli, mai segreti o colpevole: può giocare come tutti.</p></header>
    ${recoveryTile()}<section class="tile chosen" style="--acc:${accOf(c)}"><div class="ca">${posterOf(c)}</div><div><p class="sw">${isArc(c) ? `<span class="badge">${SIGIL}Arcano</span>` : ""}<span class="w1" style="color:var(--acc)">La storia scelta</span><span class="mute">${esc(c.era)}</span></p><h2>${esc(c.title)}</h2><p class="mute" style="margin:6px 0 0">${esc(c.sub)}</p><div class="row"><a class="btn sm" href="#storia-${c.id}">Leggi la scheda</a><a class="btn sm" href="#storie">Cambia storia</a></div></div></section>
    ${PL[c.id] ? `<p class="warn">Avete già giocato «${esc(c.title)}» il ${esc(fdate(PL[c.id].d))}: chi c'era conosce la soluzione. Se il gruppo è lo stesso, scegliete un'altra storia.</p>` : ""}
    ${opened ? `<p class="warn">${opened === 1 ? "Una busta è già stata aperta" : opened + " buste sono già state aperte"}. Se cambiate storia, numero di giocatori o ruoli, i personaggi cambiano e le buste vanno riaperte.</p>` : ""}
    <div class="setup" id="giocatori"><div class="tile"><h3>Quanti siete</h3>
      <div class="stepper"><button data-a="n" data-d="-1" aria-label="Un giocatore in meno">−</button><input id="nIn" type="number" min="${MIN_P}" max="${MAX_P}" value="${n}" aria-label="Numero di giocatori"><button data-a="n" data-d="1" aria-label="Un giocatore in più">+</button><span class="small">per questa storia da ${c.min} a ${MAX_P}</span></div>
      ${note}${S.sample ? '<p class="small">Nomi di esempio: sostituiteli con i vostri.</p>' : ""}<p id="duplicates" class="warn" role="status" hidden></p><div class="names">${names}</div></div>
    <div class="tile"><label class="tempo">Ritmo dei timer<select id="pace">${[[.75,"Rapido · −25%"],[1,"Classico"],[1.25,"Disteso · +25%"]].map(([n,t])=>'<option value="'+n+'" '+((S.pace||1)===n?"selected":"")+'>'+t+'</option>').join("")}</select></label><p class="small">Si applica alle prossime portate.</p><h3>Chi interpreta chi</h3><p class="small">Estrazione casuale. Potete rimescolare o scambiare a mano, per esempio per adattare i ruoli maschili e femminili, ma fatelo prima di aprire le buste.</p>
      <div class="assign" id="assign">${assignHTML()}</div>
      <div class="row" style="margin-top:16px"><button class="btn" data-a="shuffle">Rimescola i ruoli</button><a class="btn main" href="#buste">Vai alle buste <span class="ar">→</span></a></div></div></div>
    <section class="sec"><h2>Per l'invito</h2><div class="info"><div class="tile"><h3>La vittima</h3><p><b>${esc(c.vittima.nome)}</b>. ${esc(c.vittima.desc)}</p></div><div class="tile"><h3>Dress code</h3><p>${esc(c.dress)}</p></div><div class="tile"><h3>Menù consigliato</h3><p>${esc(c.menu)}</p></div></div></section></div>`;
}
function assignHTML() {
  const c = C(), opts = Array.from({ length: S.n }, (_, i) => entry(c, i, S.seed));
  return S.perm.map((ri, p) => `<label><span>${esc(pname(p))}</span><select data-swap="${p}" aria-label="Personaggio di ${esc(pname(p))}">${opts.map((e, i) => `<option value="${i}" ${i === ri ? "selected" : ""}>${esc(e.n)}, ${esc(e.r)}</option>`).join("")}</select></label>`).join("");
}


/* ---------- home: il libro dei misteri ---------- */
const REALMS = [
  { k: "dimore", n: "Castelli e dimore storiche", d: "Un conte che dorme in una bara, un Capodanno sul lago di Como, un matrimonio in masseria, un festival al Grand Hotel di Portofino.", ids: ["castello", "villa", "nozze", "porto"] },
  { k: "citta", n: "Città misteriose", d: "Il Carnevale di Venezia, una bottega fiorentina del Quattrocento, Pompei prima dell'eruzione, un teatro di Ravenna dove si recita Dante, una trattoria di Trastevere.", ids: ["venezia", "firenze", "pompei", "canto", "nando"] },
  { k: "noir", n: "Notti noir", d: "Berlino la notte del Muro, la Roma della dolce vita, una discoteca in Riviera, un gala di supereroi nella Milano del futuro.", ids: ["berlino", "dolcevita", "rimini", "vigilanti"] },
  { k: "isolati", n: "Luoghi isolati", d: "Un rifugio chiuso dalla bufera, una stazione in orbita attorno a Titano, un battello sul Nilo, un saloon nel deserto, una taverna di pirati.", ids: ["rifugio", "titano", "luxor", "west", "tortuga"] },
  { k: "magia", n: "Regni del mito e della magia", d: "Un banchetto sull'Olimpo, un regno con tre lune, un'accademia di maghi, un circo di prodigi, e tre omaggi: una rocca tra le montagne, un castello in primavera, una scuola di magia.", ids: ["olimpo", "lune", "arcanta", "circo", "giuramento", "inverno", "incantesimo"] }
].map(r => Object.assign(r, { list: r.ids.map(id => CASI.find(c => c.id === id)).filter(Boolean) }));
const GOLD2 = "#f1c86f", CHAMP = "#f4e6c3";
const sv = (inner, cls) => `<svg class="${cls || "wsv"}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
/* ---------- home: i mondi del viaggio ----------
   REGOLE DI STILE, uguali in ogni quadro
   linea: nessun contorno; le forme sono ritagli di carta con un filo di luce sul lato verso la fonte
   colore: una sola famiglia di tinte per mondo, più l'oro delle luci accese e il rosso del filo
   luce: una sola fonte, bassa e dietro il soggetto; ciò che è vicino è più scuro
   macchina: sempre in avanti, mai uno stacco; ogni mondo ha un varco e nel varco si vede già il mondo dopo
   Una scena è un elenco di piani [profondità, disegno] in uno spazio 1600x900 con margine; profondità 1 è il piano del varco. */
const PAL = {
  dimore: { top: "#1d0620", mid: "#8e1f3b", hz: "#ff9a5a", glow: "#ffd9a0", far: "#8a2746", far2: "#5e1636", body: "#2c0a22", near: "#16040f", lit: "#ffb27a", ink: "#1a0512" },
  citta: { top: "#05212c", mid: "#17666c", hz: "#ffc98a", glow: "#ffe9c2", far: "#3f8f8a", far2: "#1f6468", body: "#0b3a42", near: "#03161c", lit: "#ffd7a0", ink: "#031a21" },
  noir: { top: "#07080d", mid: "#1c2230", hz: "#5a4a3a", glow: "#ffb53d", far: "#252c3c", far2: "#1a2030", body: "#10141f", near: "#05060a", lit: "#ffc766", ink: "#07080d" },
  isolati: { top: "#2f5f97", mid: "#8dbbe0", hz: "#ffd9cf", glow: "#fff4ea", far: "#a9c8e4", far2: "#6f9cc7", body: "#2b4f7a", near: "#12294a", lit: "#ffffff", ink: "#132c4e" },
  magia: { top: "#12063a", mid: "#5a2aa0", hz: "#ff86b4", glow: "#ffe0f0", far: "#7a45bd", far2: "#4d2590", body: "#241058", near: "#0e0530", lit: "#ffb3d6", ink: "#14073a" },
  tavola: { top: "#17050d", mid: "#4a0e1c", hz: "#a3392e", glow: "#ffd08a", far: "#5c1322", far2: "#3c0b17", body: "#260710", near: "#0d0307", lit: "#ffc98a", ink: "#16050b" }
};
const wDefs = (u, P) => `<defs><linearGradient id="${u}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.top}"/><stop offset=".45" stop-color="${P.mid}"/><stop offset=".74" stop-color="${P.hz}"/><stop offset="1" stop-color="${P.hz}"/></linearGradient><radialGradient id="${u}gl"><stop offset="0" stop-color="${P.glow}" stop-opacity=".95"/><stop offset=".25" stop-color="${P.glow}" stop-opacity=".4"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient><radialGradient id="${u}la"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".85"/><stop offset=".3" stop-color="#ffbf5e" stop-opacity=".32"/><stop offset="1" stop-color="#ffbf5e" stop-opacity="0"/></radialGradient><linearGradient id="${u}hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.hz}" stop-opacity="0"/><stop offset="1" stop-color="${P.hz}" stop-opacity=".55"/></linearGradient><linearGradient id="${u}bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.far2}"/><stop offset="1" stop-color="${P.body}"/></linearGradient><linearGradient id="${u}nr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.body}"/><stop offset="1" stop-color="${P.near}"/></linearGradient></defs>`;
const wSky = (u, st) => `<rect x="-300" y="-200" width="2200" height="1300" fill="url(#${u}sk)"/>${st || ""}`;
const wStars = (n, seed, y1, c) => { const r = rng(seed); return R_(n, i => `<circle ${i % 6 ? "" : `class="tw2" style="animation-delay:-${(r() * 4).toFixed(1)}s"`} cx="${(r() * 2200 - 300).toFixed(0)}" cy="${(r() * (y1 + 200) - 200).toFixed(0)}" r="${(.7 + r() * 1.9).toFixed(1)}" fill="${c}" opacity="${(.3 + r() * .7).toFixed(2)}"/>`); };
const wRidge = (seed, y, amp, step, c, lit, u) => { const r = rng(seed); let d = "M-300 1100", l = "", px = -300, py = y; for (let x = -300; x <= 1960; x += step * (.6 + r() * .8)) { const yy = y + (r() - .5) * amp * 2; d += `L${x.toFixed(0)} ${yy.toFixed(0)}`; if (lit && yy < py) { l += `M${x.toFixed(0)} ${yy.toFixed(0)}L${(x + step * .5).toFixed(0)} ${(yy + amp * .75).toFixed(0)}L${(x + step * .06).toFixed(0)} ${(yy + amp * 1.1).toFixed(0)}L${(x - step * .08).toFixed(0)} ${(yy + amp * .5).toFixed(0)}Z`; } px = x; py = yy; } return `<path d="${d}V1100Z" fill="${c}"/>${lit ? `<path d="${l}" fill="${lit}" opacity=".32"/>` : ""}`; };
const wArch = (x, y, w, h) => `M${n1(x - w / 2)} ${y}V${n1(y - h + w / 2)}A${w / 2} ${w / 2} 0 0 1 ${n1(x + w / 2)} ${n1(y - h + w / 2)}V${y}Z`;
const wWin = (x, y, w, h, on, i) => `<path ${on && i % 5 === 0 ? 'class="flk2"' : ""} d="${wArch(x, y, w, h)}" fill="${on || "#000"}" ${on ? "" : 'opacity=".28"'}/>`;
const wPine = (x, y, h, c, lit) => { const w = h * .42; let d = "", l = ""; for (let t = 0; t < 5; t++) { const a = y - h + t * h * .17, b = a + h * .3, ww = w * (.3 + t * .175); d += `M${n1(x)} ${n1(a)}L${n1(x + ww)} ${n1(b)}L${n1(x + ww * .3)} ${n1(b - h * .035)}L${n1(x)} ${n1(b + h * .02)}L${n1(x - ww * .3)} ${n1(b - h * .035)}L${n1(x - ww)} ${n1(b)}Z`; if (lit) l += `M${n1(x)} ${n1(a)}L${n1(x + ww)} ${n1(b)}L${n1(x + ww * .42)} ${n1(b - h * .1)}Z`; } return `<path d="${d}M${n1(x - h * .02)} ${y}h${n1(h * .04)}v${n1(-h * .2)}h${n1(-h * .04)}Z" fill="${c}"/>${lit ? `<path d="${l}" fill="${lit}"/>` : ""}`; };
const wWood = (seed, n, x0, x1, y, h, c, lit) => { const r = rng(seed); return R_(n, () => wPine(x0 + r() * (x1 - x0), y + r() * h * .22, h * (.6 + r() * .6), c, lit)); };
const wThr = d => `<path class="thr" pathLength="1" d="${d}"/>`;
const wLamp = (u, x, y, k = 1) => `<circle class="flk2" cx="${x}" cy="${y}" r="${70 * k}" fill="url(#${u}la)"/><path d="M${x - 7 * k} ${y - 9 * k}h${14 * k}l3 ${18 * k}h${-20 * k}Z" fill="#ffe2a0"/>`;

/* 1. il castello al tramonto. Varco: il portone */
function scDimore(u) {
  const P = PAL.dimore, st = `url(#${u}bd)`;
  const tw = (x, w, t, b, f, rh) => `<path d="M${x - w / 2} ${b}V${t}H${x + w / 2}V${b}Z" fill="${st}"/><path d="M${x + (f > 0 ? w / 2 - 5 : -w / 2)} ${t}h5V${b}h-5Z" fill="${P.lit}" opacity=".75"/><path d="M${x - w / 2 - 7} ${t}h${w + 14}v-13h${-(w + 14)}Z" fill="${P.body}"/>${rh ? `<path d="M${x - w / 2 - 11} ${t - 12}L${x} ${t - rh}L${x + w / 2 + 11} ${t - 12}Z" fill="${P.body}"/><path d="M${x} ${t - rh}L${x + f * (w / 2 + 11)} ${t - 12}h${-f * 9}Z" fill="${P.lit}" opacity=".8"/><path d="M${x} ${t - rh}v-30l26 9-26 9" fill="#d5283f" stroke="${P.body}" stroke-width="2"/>` : R_(Math.floor(w / 18), i => `<path d="M${x - w / 2 + 2 + i * 18} ${t - 13}v-14h10v14Z" fill="${P.body}"/>`)}`;
  const wd = [[700, 420], [700, 470], [860, 318], [860, 362], [828, 420], [892, 420], [1024, 402], [1024, 452], [1024, 502], [770, 480], [950, 480], [640, 500], [1085, 520], [770, 432], [950, 432]];
  return [
    [.1, wDefs(u, P) + wSky(u, wStars(70, 3, 200, P.glow)) + `<circle cx="880" cy="430" r="640" fill="url(#${u}gl)"/><circle cx="880" cy="410" r="238" fill="${P.glow}"/><circle cx="880" cy="410" r="238" fill="${P.hz}" opacity=".25"/>${[[300, 210, 420], [1080, 300, 560], [560, 500, 700], [-100, 330, 380], [1250, 170, 460]].map(([x, y, w]) => `<path d="M${x} ${y}q${w * .2}-22 ${w * .42}-6t${w * .58} 6q${-w * .3} 16 ${-w * .55} 10t${-w * .45}-10Z" fill="${P.mid}" opacity=".6"/>`).join("")}`],
    [.24, wRidge(11, 540, 70, 150, P.far, P.lit) + `<rect x="-300" y="430" width="2200" height="330" fill="url(#${u}hz)"/>${R_(7, i => `<path class="flap" style="animation-delay:-${i * .17}s" d="M${1120 + i * 46} ${230 + (i * 37) % 90}q9-12 18 0q9-12 18 0q-9-3-18 6q-9-9-18-6Z" fill="${P.ink}"/>`)}`],
    [.5, wRidge(23, 620, 46, 120, P.far2) + `<rect x="-300" y="540" width="2200" height="200" fill="url(#${u}hz)" opacity=".7"/>` + wWood(4, 26, -280, 560, 700, 120, P.far2) + wWood(6, 26, 1160, 1880, 700, 120, P.far2)],
    [1, `<path d="M300 1100C420 900 520 760 610 690L640 640H1100L1150 700C1240 780 1330 900 1420 1100Z" fill="${P.body}"/><path d="M1100 640L1150 700C1240 780 1330 900 1420 1100H1330C1240 900 1160 790 1070 700Z" fill="${P.lit}" opacity=".16"/>
      ${tw(640, 54, 470, 660, 1, 120)}${tw(1085, 58, 488, 660, -1, 112)}<path d="M620 560H1110V660H620Z" fill="${st}"/>${R_(26, i => `<path d="M${622 + i * 19} 560v-13h11v13Z" fill="${P.body}"/>`)}${tw(700, 74, 384, 660, 1, 170)}${tw(1024, 78, 366, 660, -1, 164)}
      <path d="M744 660V446H976V660Z" fill="${st}"/>${R_(12, i => `<path d="M${746 + i * 19.4} 446v-13h11v13Z" fill="${P.body}"/>`)}${tw(860, 108, 286, 470, 1, 200)}
      <circle cx="860" cy="524" r="30" fill="${P.body}"/><circle cx="860" cy="524" r="24" fill="#ffd27a"/><path d="M860 500v48M836 524h48M843 507l34 34M877 507l-34 34" stroke="${P.body}" stroke-width="4"/>
      ${wd.map(([x, y], i) => wWin(x, y, 13, 26, i === 6 ? "#ff3b4e" : i % 4 === 3 ? "" : "#ffd27a", i)).join("")}<circle cx="1024" cy="388" r="46" fill="#ff3b4e" opacity=".22"/>
      <path d="${wArch(860, 662, 112, 122)}" fill="${P.ink}"/><path d="${wArch(860, 662, 96, 108)}" fill="#ffcf8a"/>
      <path d="M812 660h96L1010 1100H640Z" fill="${P.lit}" opacity=".34"/><path d="M812 660h12L700 1100h-60ZM896 660h12l102 440h-60Z" fill="${P.near}" opacity=".35"/>${wThr("M760 1090C930 1000 700 900 850 820S820 720 860 664")}${wLamp(u, 798, 640, .7)}${wLamp(u, 922, 640, .7)}`],
    [1.55, wWood(8, 20, -280, 500, 900, 260, P.near, "") + wWood(12, 20, 1180, 1880, 900, 260, P.near, "") + `<g transform="translate(1010 850)"><path d="M-70 0V-54Q-66-84-30-86H40Q74-84 78-54V0Q4 16-70 0Z" fill="${P.near}"/><path d="M78-54V0l-8 2V-54Q66-78 40-82V-86Q74-84 78-54Z" fill="${P.lit}"/><path d="M-50-66H-4V-34H-50ZM12-66H56V-34H12Z" fill="#ffd27a"/><circle cx="16" cy="-46" r="9" fill="${P.near}"/><path d="M4-34q12-16 24 0Z" fill="${P.near}"/><g class="whl" fill="none" stroke="${P.near}" stroke-width="7"><circle cx="-48" cy="8" r="27"/><circle cx="54" cy="8" r="27"/><path d="M-48-19V35M-75 8H-21M54-19V35M27 8H81" stroke-width="4"/></g>${wLamp(u, 92, -50, .8)}</g>`],
    [2.6, `<path d="M-300 1100V900C-60 840 140 900 330 950 640 1010 1000 1000 1250 940 1480 890 1700 880 1900 900V1100Z" fill="${P.near}"/>
      <path d="M-300-200H-60C-30 60-60 260 0 420 30 500 10 640 60 780 80 860 130 940 200 1000H-300Z" fill="${P.near}"/><path d="M-40 60C120 40 180-30 300-60 220 30 130 90 0 110M0 330C130 300 170 210 280 190 350 178 400 120 440 60 420 170 370 210 300 226 210 250 170 350 30 400M250 196c30 40 80 50 130 40-50 30-110 20-150-14M160 24c40 30 90 30 150 10-50 40-110 40-170 12" fill="${P.near}"/><path d="M-6 420C24 500 6 640 56 780c18 74 60 150 120 200-80-40-150-140-166-220C-18 640 0 500-6 420ZM30 400C170 350 210 250 300 226" fill="none" stroke="${P.lit}" stroke-width="3" opacity=".7"/>
      ${[[318, -30], [400, 118], [330, 232]].map(([x, y]) => `<path d="M${x} ${y}q-12-26 4-34 4-10 14-6l14 2-10 8q12 16-2 34l10 16-16-8Z" fill="${P.near}"/>`).join("")}
      <g transform="translate(1330 1000)"><path d="M-104 100C-96-60-84-190-48-262-60-300-40-330-8-340 0-392-18-408 8-438 46-440 60-404 48-352 84-336 98-306 92-268 130-190 150-60 168 100Z" fill="${P.near}"/><path d="M-8-340C-60-332-76-300-48-262L10-232 60-262C98-300 84-330 48-352Z" fill="#7c1230"/><path d="M8-438C-6-424-10-404-4-384-8-360 4-346 18-344 40-346 50-364 48-384 54-418 40-440 8-438Z" fill="#e9c6a6"/><path d="M4-392C-8-424 0-446 26-446 54-446 58-420 50-392 46-416 40-420 28-416 16-424 8-416 4-392Z" fill="${P.near}"/><path d="M-104 100C-96-60-84-190-48-262" fill="none" stroke="${P.lit}" stroke-width="5"/><path d="M-60-150C-120-160-150-200-150-236l16-8C-124-210-100-190-52-196Z" fill="${P.near}"/><path d="M-158-246l24-10 6 16-22 12Z" fill="#e9c6a6"/><path d="M-176-300l34 4-8 30-8 2Z" fill="#fff" opacity=".35"/><path d="M-174-290l30 4-6 18-8 2Z" fill="#c0172e"/><path d="M-154-266l-4 28" stroke="#fff" stroke-opacity=".6" stroke-width="3"/></g>`]
  ];
}
/* 2. Venezia nell'ora verde. Varco: l'arco del ponte */
function scCitta(u) {
  const P = PAL.citta, r = rng(33);
  const pal = (f, x0, x1, t0, t1, b0, b1, cols, rows, seed) => { /* facciata in prospettiva, dal vicino x0 al lontano x1 */
    const q = rng(seed), X = a => x0 + (x1 - x0) * a, T = a => t0 + (t1 - t0) * a, B = a => b0 + (b1 - b0) * a; let w = "", bal = "";
    for (let c = 0; c < cols; c++) for (let j = 0; j < rows; j++) { const a = (c + .24) / cols, b = (c + .76) / cols, v0 = (j + .2) / rows, v1 = (j + .78) / rows, y = (a, v) => T(a) + (B(a) - T(a)) * v, on = q() > .45; w += `<path ${on && (c + j) % 4 === 0 ? 'class="flk2"' : ""} d="M${n1(X(a))} ${n1(y(a, v1))}V${n1(y(a, v0 + .12))}Q${n1(X((a + b) / 2))} ${n1(y((a + b) / 2, v0 - .1))} ${n1(X(b))} ${n1(y(b, v0 + .12))}V${n1(y(b, v1))}Z" fill="${on ? "#ffd38a" : P.ink}"/>`; if (j < rows - 1) bal += `<path d="M${n1(X(a - .04))} ${n1(y(a, v1))}L${n1(X(b + .02))} ${n1(y(b, v1))}V${n1(y(b, v1 + .05))}L${n1(X(a - .04))} ${n1(y(a, v1 + .05))}Z" fill="${P.lit}" opacity=".55"/>`; }
    return `<path d="M${x0} ${b0}V${t0}L${x1} ${t1}V${b1}Z" fill="url(#${u}bd)"/>${w}${bal}<path d="M${x0} ${t0}L${x1} ${t1}v-12L${x0} ${t0 - 18}Z" fill="${P.lit}" opacity=".6"/><path d="M${x1} ${t1}h${-f * 5}V${b1}h${f * 5}Z" fill="${P.lit}" opacity=".7"/>`; };
  return [
    [.1, wDefs(u, P) + wSky(u, wStars(40, 7, 120, P.glow)) + `<circle cx="830" cy="560" r="620" fill="url(#${u}gl)"/><path d="M1020 150a62 62 0 1 0 40 108 74 74 0 0 1-40-108Z" fill="${P.glow}"/>${[[380, 260, 420], [900, 330, 520], [600, 420, 620]].map(([x, y, w]) => `<path d="M${x} ${y}q${w * .25}-18 ${w * .5}-4t${w * .5} 4q${-w * .3} 14 ${-w * .55} 8t${-w * .45}-8Z" fill="${P.glow}" opacity=".28"/>`).join("")}`],
    [.26, `<path d="M640 640V500H700V470Q770 360 840 470V500H900V640ZM762 398h16v-34h-16ZM764 364h12l-6-26ZM905 640V500q34-54 68 0V640ZM600 640V520q24-38 48 0V640Z" fill="${P.far}"/><path d="M770 392Q842 400 842 470V500H900V640H880V508H820V474Q812 420 770 392Z" fill="${P.lit}" opacity=".5"/><path d="M1010 640V300h38V640ZM1004 300h50v-10h-50ZM1010 290v-36h38v36ZM1008 254L1029 190L1050 254Z" fill="${P.far}"/><path d="M1040 300h8V640h-8Z" fill="${P.lit}" opacity=".6"/><rect x="-300" y="480" width="2200" height="180" fill="url(#${u}hz)"/>`],
    [.62, `<path d="M-300 300H471V1100H-300ZM1149 280H1900V1100H1149Z" fill="${P.body}"/>` + pal(1, 470, 690, 330, 440, 760, 690, 5, 4, 5) + pal(-1, 1150, 940, 300, 430, 770, 690, 5, 4, 9)],
    [1, `<path d="M-300 700H1900V1100H-300Z" fill="${P.body}"/><path d="M640 700H980L1300 1100H300Z" fill="${P.hz}" opacity=".5"/>${R_(26, i => { const y = 712 + i * 14, w = 30 + r() * 120 + i * 5; return `<rect class="shim" style="animation-delay:-${(r() * 4).toFixed(1)}s" x="${(810 + (r() - .5) * (170 + i * 26) - w / 2).toFixed(0)}" y="${y}" width="${w.toFixed(0)}" height="${n1(2 + i * .22)}" rx="2" fill="${i % 3 ? P.glow : "#ffc271"}" opacity="${(.3 + r() * .5).toFixed(2)}"/>`; })}
      <path fill-rule="evenodd" d="M520 760V640C600 630 680 560 760 540H860C940 560 1020 630 1100 640V760ZM${810 - 118} 762V706A118 104 0 0 1 ${810 + 118} 706V762Z" fill="url(#${u}bd)"/><path d="M520 640C600 630 680 560 760 540H860C940 560 1020 630 1100 640V626C1020 616 940 546 864 526H756C680 546 600 616 520 626Z" fill="${P.lit}" opacity=".85"/>${R_(19, i => { const a = i / 18, x = 540 + a * 540, y = x < 760 ? 632 - (x - 540) / 220 * 100 : x > 860 ? 532 + (x - 860) / 220 * 100 : 530; return `<path d="M${n1(x - 5)} ${n1(y + 2)}h10v-24h-10Z" fill="${P.body}"/>`; })}<path d="M530 608C605 598 690 530 758 506H862C930 530 1015 598 1090 608" fill="none" stroke="${P.body}" stroke-width="9"/>
      <path d="M692 762V706A118 104 0 0 1 928 706V762" fill="none" stroke="${P.lit}" stroke-width="7" opacity=".9"/><path d="M698 760V706A112 98 0 0 1 922 706V760Z" fill="${P.ink}"/>${wLamp(u, 756, 494, .8)}${wLamp(u, 864, 494, .8)}
      <g fill="${P.ink}"><path d="M806 520c-2-26 0-44 8-52-8-10-4-26 8-26s16 16 8 26c10 8 12 26 10 52Z"/><path d="M800 452l22-18 22 18-22 6Z"/></g><circle cx="821" cy="452" r="5" fill="#fff"/>${wThr("M560 1090C760 1040 1010 960 860 880S770 800 812 764")}`],
    [1.6, pal(1, -300, 430, -120, 250, 1040, 850, 6, 5, 15) + pal(-1, 1900, 1210, -160, 220, 1040, 850, 6, 5, 19) + `<path d="M-300 1040L430 850V876L-300 1080ZM1900 1040L1210 850V876L1900 1080Z" fill="${P.near}"/>
      <g class="gond2" transform="translate(620 880)"><path d="M-270-36C-250 0-200 26-60 30 90 34 190 18 262-34l22-66c6-4 14 2 12 10l-12 62c-30 48-120 82-250 84C-140 58-250 30-290-26Z" fill="${P.near}"/><path d="M-270-36C-250 0-200 26-60 30 90 34 190 18 262-34" fill="none" stroke="${P.lit}" stroke-width="4"/><path d="M-60 26V-20q50-34 104 0V28Z" fill="#8d1f38"/><path d="M-60-20q50-34 104 0v10q-52-30-104 0Z" fill="#c43a52"/><g><path d="M-190 6C-196-70-190-120-172-146-160-160-128-160-118-144-102-112-108-60-112 10Z" fill="${P.near}"/><path d="M-182-100h72M-184-76h74M-184-52h74M-182-28h72" stroke="#efe5cf" stroke-width="7"/><path d="M-160-158q14-40 30 0-4 20-16 20t-14-20Z" fill="#fffaf0"/><path d="M-156-166h22l-20 22Z" fill="${P.near}"/><path d="M-184-176l40-14 40 14-6 8h-70Z" fill="${P.near}"/><path d="M-172-178h54v5h-54Z" fill="#c43a52"/><path d="M-124-130C-92-110-76-96-60-76l-10 8c-26-14-50-26-66-40Z" fill="${P.near}"/><path d="M-30-190L-128 110" stroke="${P.near}" stroke-width="8" stroke-linecap="round"/></g>${wLamp(u, 262, -52, .9)}</g>`],
    [2.8, `<g>${[[90, 300, 58], [210, 420, 46], [1450, 330, 60]].map(([x, y, w]) => `<path d="M${x} 1100V${y}h${w}V1100Z" fill="#f1e2c4"/>${R_(9, i => `<path d="M${x} ${y + 50 + i * 100}l${w}-44v46l${-w} 44Z" fill="#a81f39"/>`)}<path d="M${x} 1100V${y}h${w * .62}V1100Z" fill="${P.near}" opacity=".62"/><path d="M${x - 8} ${y}h${w + 16}v-16h${-(w + 16)}ZM${x + w / 2 - 18} ${y - 16}q18-46 36 0Z" fill="#e0b25a"/>`).join("")}</g><g class="bobm" transform="translate(1110 960) rotate(-12)"><path d="M-74-20C-50-58 50-58 74-20 78 30 50 74 0 86-50 74-78 30-74-20Z" fill="#fffaf0"/><path d="M0-50C40-52 62-40 74-20 78 30 50 74 0 86Z" fill="#cfdcd4"/><path d="M-54-4q24-22 42 4-22 18-42-4ZM54-4q-24-22-42 4 22 18 42-4Z" fill="${P.ink}"/><path d="M-30 46q30 16 60 0" fill="none" stroke="#a81f39" stroke-width="5" stroke-linecap="round"/><path d="M-120 62q50 22 120 24t120-24" fill="none" stroke="${P.glow}" stroke-width="4" opacity=".8"/></g>`]
  ];
}
/* 3. la notte sotto la pioggia. Varco: la palla di vetro in vetrina */
function scNoir(u) {
  const P = PAL.noir, r = rng(55);
  const bld = (x, w, t, seed, c) => { const q = rng(seed); return `<path d="M${x} 820V${t}h${w}V820Z" fill="${c}"/>${R_(Math.floor(w / 26), i => R_(Math.floor((780 - t) / 40), j => q() > .7 ? `<rect x="${x + 9 + i * 26}" y="${t + 18 + j * 40}" width="11" height="17" fill="${P.lit}" opacity="${(.35 + q() * .6).toFixed(2)}"/>` : ""))}`; };
  const cat = `<path d="M0 0C-4-22 4-36 16-38L14-52l10 7 9-7-1 15c9 5 10 17 5 25q8 6 8 12h-46c-16 0-20-16-14-26" fill="${P.ink}"/>`;
  return [
    [.1, wDefs(u, P) + wSky(u, "") + `<path class="beamA" d="M420 760L120-200H420Z" fill="${P.glow}" opacity=".1"/><path class="beamB" d="M1240 760L1180-200H1520Z" fill="${P.glow}" opacity=".1"/><circle cx="800" cy="640" r="560" fill="url(#${u}gl)" opacity=".5"/>`],
    [.26, R_(17, i => bld(-300 + i * 132, 96 + r() * 40, 300 + r() * 210, 60 + i, P.far)) + `<path d="M1050 820V250l14-90 14 90V820Z" fill="${P.far}"/><circle cx="1064" cy="270" r="26" fill="${P.far}"/><path d="M1040 262h48" stroke="${P.lit}" stroke-width="4"/><circle class="tw2" cx="1064" cy="156" r="6" fill="#ff4b4b"/>`],
    [.6, `<path d="M-300 1100V180L420 330V1100ZM1900 1100V140L1190 320V1100Z" fill="${P.far2}"/>${R_(6, i => R_(7, j => { const x = 60 + i * 60, t = 250 + x * .21, y = t + 40 + j * 66; return r() > .55 ? `<path d="M${x} ${n1(y)}l26 5v32l-26-3Z" fill="${P.lit}" opacity="${(.4 + r() * .55).toFixed(2)}"/>` : `<path d="M${x} ${n1(y)}l26 5v32l-26-3Z" fill="${P.ink}"/>`; }))}${R_(6, i => R_(7, j => { const x = 1230 + i * 60, y = 340 - (x - 1190) * .25 + 34 + j * 66; return r() > .55 ? `<path d="M${x} ${n1(y)}l26-6v32l-26 6Z" fill="${P.lit}" opacity="${(.4 + r() * .55).toFixed(2)}"/>` : `<path d="M${x} ${n1(y)}l26-6v32l-26 6Z" fill="${P.ink}"/>`; }))}
      <g class="neon"><path d="M1196 250h70v330h-70Z" fill="${P.ink}" stroke="#ff4d5e" stroke-width="5"/>${"HOTEL".split("").map((c, i) => `<text x="1231" y="${308 + i * 58}" text-anchor="middle" font-family="Hanken Grotesk,Arial,sans-serif" font-weight="800" font-size="48" fill="#ff7683">${c}</text>`).join("")}</g><circle cx="1231" cy="420" r="230" fill="#ff4d5e" opacity=".08"/>`],
    [1, `<path d="M-300 800H1900V1100H-300Z" fill="${P.body}"/><path d="M520 800V330H1080V800Z" fill="${P.body}"/><path d="M506 330h588v-22H506ZM520 352h560v8H520Z" fill="${P.far}"/>${R_(5, i => `<path d="M${556 + i * 104} 380h56v88h-56Z" fill="${i === 3 ? P.lit : P.ink}"/><path d="M${584 + i * 104} 380v88M${556 + i * 104} 424h56" stroke="${P.body}" stroke-width="5"/>`)}
      <path d="M548 500H1052V800H548Z" fill="${P.ink}"/><path d="M620 556H980V726H620Z" fill="#ffb743"/><path d="M620 556H980V640H620Z" fill="#ffd98a"/><path d="M620 726H980V800H620Z" fill="#241a14"/><path d="M640 742H790V786H640ZM810 742H960V786H810Z" fill="#33251b"/><path d="M548 506H1052L1078 560H522Z" fill="#8d1a2c"/>${R_(10, i => i % 2 ? "" : `<path d="M${548 + i * 50.4} 506h50.4l5.2 54h-55.6Z" fill="#e9dcc0"/>`)}<text x="800" y="494" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-weight="600" font-size="46" fill="#ffd98a">Antichità</text>
      <path d="M620 700H980V712H620Z" fill="#5b3414"/><g fill="#5b2f0e"><path d="M650 700v-60h34v60ZM646 640h42l-21-26Z"/><path d="M930 700c-20-20-20-60 0-74 20 14 20 54 0 74Zm-6-76h12v-14h-12Z"/><path d="M702 700v-30q12-20 24 0v30Z"/><path d="M880 700q-4-34 8-40t12 40Z"/></g><circle cx="667" cy="658" r="11" fill="#ffe7b4"/><path d="M667 650v8l6 4" stroke="#5b2f0e" stroke-width="2.4" fill="none"/>
      <path d="M764 702h72l-9-19h-54Z" fill="#4a1a10"/><circle cx="800" cy="648" r="70" fill="${P.glow}" opacity=".35"/><circle cx="800" cy="648" r="43" fill="#cfe6fa"/>
      <path d="M620 800H980L1180 1100H420Z" fill="#ffb743" opacity=".3"/>${R_(22, i => { const w = 40 + r() * 160; return `<rect class="shim" style="animation-delay:-${(r() * 4).toFixed(1)}s" x="${(800 + (r() - .5) * (360 + i * 24) - w / 2).toFixed(0)}" y="${812 + i * 13}" width="${w.toFixed(0)}" height="4" rx="2" fill="${i % 4 ? "#ffc766" : "#ff4d5e"}" opacity="${(.2 + r() * .5).toFixed(2)}"/>`; })}${wThr("M470 1090C640 1060 990 1010 900 920S790 800 800 694")}`],
    [1.6, `<g transform="translate(1130 800)"><path d="M-10 80V-300H150V80ZM-22-300h184v-26H-22Z" fill="#7b1424"/><path d="M150-300v380h-14v-380Z" fill="#c33a44"/><path d="M12-262H128V40H12Z" fill="#ffd98a"/><path d="M12-262H128V-110H12Z" fill="#ffe9bd" opacity=".7"/><path d="M70-262V40M12-160H128M12-60H128" stroke="#7b1424" stroke-width="7"/><text x="70" y="-304" text-anchor="middle" font-family="Hanken Grotesk,Arial,sans-serif" font-weight="800" font-size="19" fill="#ffe9bd">TELEFONO</text><path d="M86-200h30v56H86Z" fill="${P.ink}"/><g class="recv"><path d="M100-150c-18 60 14 80-2 128" fill="none" stroke="${P.ink}" stroke-width="4"/><path d="M80-26q18-14 36 0v14h-10v-8h-16v8H80Z" fill="${P.ink}"/></g></g><path d="M1080 890h220l90 210H1020Z" fill="#ffd98a" opacity=".14"/>
      <g transform="translate(250 890)"><path d="M-250 10V-40C-220-66-160-70-104-74L-40-128C20-146 130-146 184-122L244-70C310-62 336-50 344-26V10Z" fill="${P.near}"/><path d="M-24-122C24-134 120-136 172-116l44 44H-84Z" fill="#2b3a52"/><path d="M70-130v58" stroke="${P.near}" stroke-width="10"/><path d="M-104-74L-40-128C20-146 130-146 184-122L244-70" fill="none" stroke="${P.lit}" stroke-width="4" opacity=".8"/><circle cx="-140" cy="12" r="42" fill="#000"/><circle cx="-140" cy="12" r="18" fill="#4a5468"/><circle cx="230" cy="12" r="42" fill="#000"/><circle cx="230" cy="12" r="18" fill="#4a5468"/><path d="M336-46l420-60v170L340-20Z" fill="#ffd98a" opacity=".16"/>${wLamp(u, 334, -32, 1)}</g><g transform="translate(1040 806) scale(1.2)">${cat}<path d="M14-24h3M24-24h3" stroke="#ffd98a" stroke-width="3"/></g>`],
    [2.8, `<g transform="translate(1290 1010)"><path d="M-300-330C-280-500-120-590 20-600 180-590 310-500 330-330 290-366 240-366 206-330 166-366 116-366 82-330 46-366-6-366-44-330-84-366-130-366-166-330-206-366-262-366-300-330Z" fill="${P.near}"/><path d="M20-600C-120-590-280-500-300-330c10-120 130-240 320-262" fill="none" stroke="${P.lit}" stroke-width="5" opacity=".9"/><path d="M18-600V-140" stroke="#2c3446" stroke-width="8"/><path d="M-120 100C-124-40-110-130-70-180L-20-212H60L112-180C150-130 160-40 164 100Z" fill="${P.near}"/><path d="M-120 100C-124-40-110-130-70-180L-20-212" fill="none" stroke="${P.lit}" stroke-width="5"/><path d="M-26-212l46 50 44-50 24 26-40 60-26-30-26 30-46-60Z" fill="#1b2130"/><ellipse cx="20" cy="-256" rx="36" ry="44" fill="#c79a72"/><path d="M20-300c24 4 38 20 36 48-2 24-16 40-36 40Z" fill="${P.near}" opacity=".7"/><path d="M-60-280C-20-300 60-300 100-280 96-264-56-264-60-280ZM-26-290C-26-340-10-350 20-342 50-350 68-340 66-290Z" fill="#141926"/><path d="M-26-296h92v12h-92Z" fill="#8d1a2c"/><path d="M-60-280C-20-300 60-300 100-280" fill="none" stroke="${P.lit}" stroke-width="3"/></g><path d="M-60 1100V-200H10V1100Z" fill="${P.near}"/><path d="M10-200h7V1100h-7Z" fill="${P.lit}" opacity=".5"/>`]
  ];
}
/* 4. il rifugio nella neve, l'unica scena chiara. Varco: la porta */
function scIsolati(u) {
  const P = PAL.isolati;
  const peak = (x, y, w, h) => `<path d="M${x - w} ${y}L${x} ${y - h}L${x + w} ${y}Z" fill="${P.far2}"/><path d="M${x} ${y - h}L${x + w} ${y}H${x + w * .1}L${x + w * .22} ${y - h * .4}L${x - w * .04} ${y - h * .56}Z" fill="#ffe9e2"/><path d="M${x} ${y - h}L${x - w * .34} ${y - h * .66}L${x - w * .16} ${y - h * .6}L${x - w * .1} ${y - h * .48}L${x + w * .04} ${y - h * .62}L${x + w * .14} ${y - h * .5}L${x + w * .3} ${y - h * .7}Z" fill="#fff"/>`;
  return [
    [.1, wDefs(u, P) + wSky(u, "") + `<circle cx="960" cy="440" r="520" fill="url(#${u}gl)"/><circle cx="960" cy="400" r="66" fill="#fff"/>${[[260, 180, 460], [1050, 250, 540], [560, 330, 640], [-160, 290, 340]].map(([x, y, w]) => `<path d="M${x} ${y}q${w * .2}-24 ${w * .42}-6t${w * .58} 6q${-w * .3} 18 ${-w * .55} 10t${-w * .45}-10Z" fill="#fff" opacity=".45"/>`).join("")}`],
    [.24, peak(180, 720, 460, 420) + peak(1420, 720, 480, 460) + peak(1080, 720, 300, 250) + peak(620, 720, 360, 330) + `<rect x="-300" y="500" width="2200" height="260" fill="url(#${u}hz)"/>`],
    [.5, `<path d="M-300 1100V690C0 640 300 660 620 690S1300 640 1900 680V1100Z" fill="#c9ddf0"/>` + wWood(41, 34, -280, 620, 730, 130, "#5583b0", "#e9f3fc") + wWood(43, 34, 1000, 1880, 730, 130, "#5583b0", "#e9f3fc")],
    [1, `<path d="M-300 1100V800C100 720 480 716 800 722S1500 720 1900 800V1100Z" fill="#eef5fc"/><path d="M-300 1100V830C160 790 420 900 700 940S1400 900 1900 960V1100Z" fill="#bfd6ec"/>
      <g class="smk">${R_(4, i => `<circle class="smoke" style="animation-delay:-${i}s" cx="924" cy="500" r="${14 + i * 3}" fill="#fff" opacity=".6"/>`)}</g><path d="M904 580V506h40v80Z" fill="#6b4632"/><path d="M898 506h52v-14h-52Z" fill="#fff"/>
      <path d="M664 736V596L800 500L936 596V736Z" fill="#7a4d33"/><path d="M800 500L936 596V736H880V560Z" fill="#a86d45"/>${R_(8, i => `<path d="M${668} ${612 + i * 17}H932" stroke="#4d2d1c" stroke-width="3" opacity=".6"/>`)}<path d="M622 618L800 478L978 618L960 634L800 512L640 634Z" fill="#fff"/><path d="M800 478L978 618L960 634L800 512Z" fill="#dbe8f5"/><path d="M640 634q6 26 12 0M690 596q5 22 10-6M910 596q5 22 10 4M940 620q6 26 12 8" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
      <circle cx="800" cy="572" r="17" fill="#4d2d1c"/><circle cx="800" cy="572" r="12" fill="#ffd27a"/>${[[690, 634], [866, 634]].map(([x, y]) => `<path d="M${x - 5} ${y - 5}h54v52h-54Z" fill="#4d2d1c"/><path d="M${x} ${y}h44v42h-44Z" fill="#ffc45e"/><path d="M${x + 22} ${y}v42M${x} ${y + 21}h44" stroke="#4d2d1c" stroke-width="4"/><path d="M${x - 8} ${y + 46}h60v9h-60Z" fill="#fff"/>`).join("")}
      <path d="M764 738V634h72V738Z" fill="#3c2114"/><path d="M770 738V640h60V738Z" fill="#b56bff"/><path d="M770 738h60l70 120H690Z" fill="#b56bff" opacity=".28"/><path d="M836 640l26 12v90l-26-4Z" fill="#7a3f23"/>
      ${R_(13, i => `<ellipse cx="${n1(800 + (i % 2 ? 9 + i : -9 - i) + Math.sin(i * .5) * i * 5)}" cy="${n1(752 + i * i * 1.75 + i * 3)}" rx="${n1(4 + i * .9)}" ry="${n1(2.5 + i * .55)}" fill="#7da3c8"/>`)}${wThr("M640 1095C880 1060 960 960 850 890S780 800 800 742")}`],
    [1.55, wWood(47, 15, -280, 520, 960, 330, P.body, "#dcebf8") + wWood(49, 15, 1130, 1880, 960, 330, P.body, "#dcebf8") + `<path d="M-300 1100V950C0 900 300 960 560 1000S1100 1010 1300 960 1700 910 1900 940V1100Z" fill="#f8fbff"/><g transform="translate(1090 960)"><path d="M-90 0H70Q104 0 106-30M-66-4l8-34H46l10 34" fill="none" stroke="#6a2a22" stroke-width="10" stroke-linecap="round"/><path d="M-70-40H60v-12H-70Z" fill="#a8402f"/><path d="M-40-52h60v-40h-60Z" fill="#c8162b"/><path d="M-14-52v-40h9v40ZM-40-74h60v-8h-60Z" fill="#ffe2a0"/></g>`],
    [2.8, wPine(60, 1130, 900, P.near, "#eaf4fd") + wPine(1540, 1140, 980, P.near, "#eaf4fd") + wPine(300, 1180, 560, P.near, "#eaf4fd") + `<path d="M-300 1100V1010C-40 960 260 1000 520 1050S1200 1060 1900 990V1100Z" fill="#fff"/>`]
  ];
}
/* 5. il regno impossibile. Varco: l'ingresso del tendone */
function scMagia(u) {
  const P = PAL.magia, r = rng(99);
  const isle = (x, y, k, top) => `<g class="isle" style="animation-delay:-${n1(x / 170)}s"><g transform="translate(${x} ${y}) scale(${k})"><path d="M-150 0C-120 60-80 70-60 130-40 180-20 190 0 250 14 190 50 170 66 110 96 80 130 50 152 0Z" fill="${P.body}"/><path d="M0 250C14 190 50 170 66 110 96 80 130 50 152 0H60C50 90 20 150 0 250Z" fill="${P.lit}" opacity=".5"/><path d="M-154 2C-110-30 110-30 156 2 100 22-100 22-154 2Z" fill="#3fae9a"/><path d="M0-22C70-24 130-14 156 2 120 16 60 18 20 18Z" fill="#a6f0cf" opacity=".6"/>${top}</g></g>`;
  const temple = `<g><path d="M-92-18h184v-12H-92ZM-80-30h160v-10H-80Z" fill="#fff3f8"/>${R_(6, i => `<path d="M${-74 + i * 27} -40v-74h14v74Z" fill="${i > 2 ? "#ffe3ef" : "#c9a6e8"}"/>`)}<path d="M-88-114H88v-14H-88ZM-88-128L0-176L88-128Z" fill="#fff3f8"/><path d="M-60-132L0-164 60-132Z" fill="#c9a6e8"/></g>`;
  const cst = `<g fill="${P.far2}"><path d="M-70-14V-90h40v76ZM30-14V-104h40v90ZM-30-14V-140h60v126Z"/><path d="M-78-90L-50-150-22-90ZM22-104L50-170 78-104ZM-40-140L0-226 40-140Z" fill="#ff86b4"/><path d="M0-226L40-140H14ZM50-170L78-104H60ZM-50-150L-22-90H-40Z" fill="#ffd0e4"/></g>${[[-50, -40], [50, -46], [0, -70], [0, -30]].map(([x, y]) => `<path d="${wArch(x, y, 12, 24)}" fill="#ffe2a0"/>`).join("")}`;
  return [
    [.1, wDefs(u, P) + wSky(u, wStars(170, 17, 560, "#fff")) + `<circle cx="800" cy="640" r="700" fill="url(#${u}gl)" opacity=".7"/>${[[620, 150, 58, "#ffe6b0"], [1010, 90, 34, "#b8f2ff"], [1200, 240, 90, "#ffb3d6"]].map(([x, y, q, c]) => `<circle cx="${x}" cy="${y}" r="${q * 2.4}" fill="${c}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${q}" fill="${c}"/><circle cx="${x - q * .3}" cy="${y + q * .2}" r="${q * .2}" fill="#000" opacity=".1"/><circle cx="${x + q * .35}" cy="${y - q * .3}" r="${q * .12}" fill="#000" opacity=".1"/>`).join("")}<g stroke="#fff" stroke-opacity=".5" fill="#fff"><path d="M300 60L390 130 370 230 470 250 540 180 390 130" fill="none" stroke-width="1.6"/>${[[300, 60], [390, 130], [370, 230], [470, 250], [540, 180]].map(([x, y]) => `<path d="${starP(9, .3, 4)}" transform="translate(${x} ${y})"/>`).join("")}</g>`],
    [.28, isle(1330, 420, .8, temple) + isle(330, 450, .62, cst) + isle(1010, 330, .34, cst) + wRidge(71, 650, 40, 170, P.far) + `<rect x="-300" y="520" width="2200" height="200" fill="url(#${u}hz)"/>`],
    [.55, wRidge(77, 710, 26, 140, P.far2) + `<path d="M330 760V420h70V760ZM318 420h94v-18h-94Z" fill="${P.far2}"/><path d="M322 402L365 250L408 402Z" fill="${P.body}"/><path d="M365 250L408 402H380ZM392 420h8v340h-8Z" fill="${P.lit}" opacity=".8"/><path d="${wArch(364, 500, 22, 44)}" fill="#ffe2a0"/><path d="${wArch(364, 600, 22, 44)}" fill="#ffe2a0"/>`],
    [1, `<path d="M-300 1100V790C100 740 500 760 800 766S1500 730 1900 790V1100Z" fill="${P.body}"/>
      <path d="M540 780C560 690 600 640 640 610H960C1000 640 1040 690 1060 780Z" fill="#c8265a"/>${R_(8, i => i % 2 ? "" : `<path d="M${n1(640 + i * 40)} 610h40L${n1(540 + (i + 1) * 65)} 780h-65Z" fill="#ffe6d6"/>`)}<path d="M610 616C690 560 760 500 800 430C840 500 910 560 990 616Z" fill="#a3174a"/>${R_(8, i => i % 2 ? "" : `<path d="M${n1(610 + i * 47.5)} 616C${n1(690 + i * 26)} 560 ${n1(766 + i * 8)} 500 800 430C${n1(768 + i * 10)} 510 ${n1(706 + i * 28)} 560 ${n1(657.5 + i * 47.5)} 616Z" fill="#ffe6d6"/>`)}${R_(10, i => `<path d="M${600 + i * 40} 612h40q-20 34-40 0Z" fill="${i % 2 ? "#ffd27a" : "#7a1038"}"/>`)}<path d="M800 430v-60l44 15-44 15" fill="#ffd27a" stroke="#ffd27a" stroke-width="3"/>
      <path d="${wArch(800, 782, 118, 140)}" fill="#7a1038"/><path d="${wArch(800, 782, 104, 130)}" fill="#ffcf8a"/><path d="M748 782V700q4-34 40-46-22 60-30 128ZM852 782V700q-4-34-40-46 22 60 30 128Z" fill="#a3174a"/>${R_(21, i => { const t = i / 20; return `<circle ${i % 3 ? "" : 'class="tw2"'} cx="${n1(500 + t * 600)}" cy="${n1(640 - Math.sin(t * Math.PI) * -46 - (t < .5 ? t : 1 - t) * 120)}" r="6" fill="#ffe2a0"/>`; })}
      <path d="M748 782h104l130 318H620Z" fill="#ffcf8a" opacity=".32"/>${wThr("M980 1095C700 1050 640 970 780 900S820 830 800 784")}`],
    [1.6, `<path d="M-300 1100V880C-40 840 200 880 430 940S1100 960 1300 900 1700 850 1900 880V1100Z" fill="url(#${u}nr)"/>${R_(12, i => { const x = r() * 2000 - 200, y = 420 + r() * 460; return `<g class="lant" style="animation-duration:${(9 + r() * 8).toFixed(1)}s;animation-delay:-${(r() * 12).toFixed(1)}s"><circle cx="${n1(x)}" cy="${n1(y)}" r="46" fill="url(#${u}la)"/><path d="M${n1(x - 11)} ${n1(y - 14)}h22l4 26h-30Z" fill="#ffd27a"/></g>`; })}${[[430, 930, 1], [1190, 920, 1.2], [1260, 930, .8], [350, 940, .7]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 0C-10-60-12-90-6-120H8C14-90 10-60 16 0Z" fill="#e9c6ff"/><path d="M-80-110C-70-190 70-190 82-110 40-94-40-94-80-110Z" fill="#ff5f96"/><path d="M0-170C50-172 76-150 82-110 60-102 36-98 14-97Z" fill="#ffa7c6"/><circle cx="-34" cy="-134" r="11" fill="#fff"/><circle cx="16" cy="-146" r="14" fill="#fff"/><circle cx="50" cy="-118" r="8" fill="#fff"/></g>`).join("")}`],
    [2.8, `<g transform="translate(1340 1010)"><path d="M-130 110C-120-70-96-180-54-236L70-236C116-180 140-70 156 110Z" fill="${P.near}"/><path d="M-130 110C-120-70-96-180-54-236" fill="none" stroke="${P.lit}" stroke-width="6"/>${[[-60, -90], [20, -40], [70, -130], [-20, -170], [90, 20], [-80, 30]].map(([x, y]) => `<path d="${starP(11, .4, 5)}" transform="translate(${x} ${y})" fill="#ffd27a"/>`).join("")}<ellipse cx="6" cy="-272" rx="38" ry="44" fill="#e2b996"/><path d="M-32-262C-36-190-20-150 4-128 30-150 50-190 46-262 20-236-10-236-32-262Z" fill="#fff"/><path d="M4-128C30-150 50-190 46-262 30-244 16-240 6-240Z" fill="#cdb8e8"/><path d="M-86-296C-40-318 60-318 104-296 60-276-40-276-86-296Z" fill="#3a1b86"/><path d="M-46-302C-30-380 0-440 66-486 50-420 60-360 60-302 30-290-20-290-46-302Z" fill="#3a1b86"/><path d="M-46-302C-30-380 0-440 66-486" fill="none" stroke="${P.lit}" stroke-width="5"/><path d="M-150-420L-120 110" stroke="#6b3f1d" stroke-width="13" stroke-linecap="round"/><circle class="tw2" cx="-152" cy="-440" r="120" fill="url(#${u}la)"/><path d="${starP(34, .42, 6)}" transform="translate(-152 -440)" fill="#fff"/><path d="M-60-190C-110-170-130-150-146-120l18 18C-100-120-70-130-40-140Z" fill="${P.near}"/></g>
      ${[[40, 1100, 1.2, -8], [150, 1100, .9, 10], [-60, 1100, 1.5, -16]].map(([x, y, k, a]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-46 0L-34-250 0-330 38-240 48 0Z" fill="#6a37d6"/><path d="M0-330L38-240 48 0H6Z" fill="#b79aff"/><path d="M-34-250L0-330 6 0H-10Z" fill="#8c5cf0"/></g>`).join("")}`]
  ];
}
/* 6. dentro il tendone: la vostra tavola, un posto vuoto e una busta */
function scTavola(u) {
  const P = PAL.tavola, gs = [["villa", "beatrice"], ["berlino", "hans"], ["porto", "vanda"], ["incantesimo", "mcgranitt"], ["tortuga", "bones"], ["circo", "bubu"]];
  const cnd = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><circle class="flk2" cy="-86" r="150" fill="url(#${u}la)"/><path d="M-9-56h18V0H-9Z" fill="#fff3dc"/><path class="iflame" d="M0-100C12-82 10-68 0-58-10-68-12-82 0-100Z" fill="#ffd27a"/><path d="M-30 0h60l-8 12h-44ZM-5 12h10v24h-10ZM-26 36h52l6 10h-64Z" fill="#d8a548"/></g>`;
  return [
    [.12, wDefs(u, P) + `<rect x="-300" y="-200" width="2200" height="1300" fill="${P.body}"/>${R_(24, i => `<path d="M800-260L${-420 + i * 104} 1100h52Z" fill="${i % 2 ? P.far : P.far2}"/><path d="M800-260L${-368 + i * 104} 1100h52Z" fill="${P.body}"/>`)}<circle cx="800" cy="470" r="700" fill="url(#${u}gl)" opacity=".55"/>`],
    [.35, `<g class="sway" transform="translate(0 -50)"><path d="M800-300V120" stroke="#b98a3d" stroke-width="6"/><path d="M600 170Q800 290 1000 170M650 150Q800 230 950 150" fill="none" stroke="#d8a548" stroke-width="9"/><path d="M770 120h60l14 90h-88Z" fill="#d8a548"/>${[600, 700, 800, 900, 1000].map((x, i) => cnd(x, [170, 214, 226, 214, 170][i], .62)).join("")}</g>`],
    [.75, gs.map((g, i) => { const x = [330, 510, 660, 940, 1090, 1270][i], k = [1.7, 1.45, 1.22, 1.22, 1.45, 1.7][i], y = [420, 440, 456, 456, 440, 420][i]; return `<svg x="${x - 60 * k}" y="${y}" width="${120 * k}" height="${160 * k}" viewBox="0 0 120 160">${castSvg(g).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>`; }).join("") + `<path d="M744 700V500Q800 430 856 500V700Z" fill="#5c1322"/><path d="M744 700V500Q800 430 856 500V700" fill="none" stroke="#d8a548" stroke-width="8"/><path d="M764 690V512Q800 466 836 512V690Z" fill="#7d1c30"/><path d="M800 540v40M780 560h40" stroke="#d8a548" stroke-width="0"/>`],
    [1, `<path d="M420 660H1180L1640 1100H-40Z" fill="#f3e6cf"/><path d="M420 660H1180L1204 684H396Z" fill="#fffaf0"/><path d="M700 660H900L1010 1100H590Z" fill="#8d1a2c"/><path d="M700 660h8L604 1100h-14ZM892 660h8l110 440h-14Z" fill="#d8a548"/>${[[520, 730, .8], [400, 830, 1.1], [1080, 730, .8], [1200, 830, 1.1]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="6" rx="86" ry="27" fill="#000" opacity=".2"/><ellipse rx="84" ry="26" fill="#fff"/><ellipse rx="84" ry="26" fill="none" stroke="#d8a548" stroke-width="4"/><ellipse rx="54" ry="16" fill="#efe3cf"/></g>`).join("")}${cnd(640, 720, .9)}${cnd(960, 720, .9)}`],
    [1.25, `<g transform="translate(800 880)"><ellipse cy="14" rx="330" ry="96" fill="#000" opacity=".28"/><ellipse rx="320" ry="92" fill="#fff"/><ellipse rx="320" ry="92" fill="none" stroke="#d8a548" stroke-width="7"/><ellipse rx="220" ry="60" fill="#f3e9da"/></g>`]
  ];
}
const SCN6 = { dimore: scDimore, citta: scCitta, noir: scNoir, isolati: scIsolati, magia: scMagia, tavola: scTavola };
/* lo stesso quadro, fermo e in un solo disegno: per le porte del libro e le pagine finali */
const SCN = k => `<svg class="wsv" viewBox="300 60 1000 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCN6[k]("s" + (++SCNU)).slice(0, -1).map(l => l[1]).join("")}</svg>`;
let SCNU = 0;
/* varco di ogni mondo: centro e forma, nelle stesse unità del disegno; S è quanto bisogna ingrandire per attraversarlo */
const GATES = [
  { x: 860, y: 612, w: 96, h: 108, k: "arch", S: 21 },
  { x: 810, y: 684, w: 224, h: 152, k: "arch", S: 11 },
  { x: 800, y: 648, w: 86, h: 86, k: "round", S: 23 },
  { x: 800, y: 689, w: 60, h: 98, k: "rect", S: 29 },
  { x: 800, y: 717, w: 104, h: 130, k: "arch", S: 19 }
];

/* personaggi veri, presi dalle storie: sulle carte c'è solo il mestiere */
const CAST = [["villa", "beatrice", "La contessa"], ["berlino", "hans", "Il commissario"], ["porto", "vanda", "La diva"], ["castello", "grigore", "Il maggiordomo"], ["incantesimo", "mcgranitt", "La maga"], ["tortuga", "bones", "Il nostromo"], ["circo", "bubu", "Il clown"]];
const castSvg = c => { const s = CASI.find(x => x.id === c[0]), ch = s && s.chars.find(x => x.id === c[1]); return bust(ch || { id: c[1], look: "" }); };

const COVER = `<svg viewBox="0 0 300 420" aria-hidden="true"><g fill="none" stroke="#e2c276" stroke-width="1.4"><rect x="16" y="16" width="268" height="388" rx="6"/><rect x="26" y="26" width="248" height="368" rx="3" stroke-opacity=".55"/>
<path d="M26 60a34 34 0 0 0 34-34M274 60a34 34 0 0 1-34-34M26 360a34 34 0 0 1 34 34M274 360a34 34 0 0 0-34 34"/><circle cx="150" cy="176" r="62"/><circle cx="150" cy="176" r="52" stroke-opacity=".5"/>
<path d="M150 106v-16M150 262v-16M80 176H64M236 176h-16M101 127l-11-11M210 236l-11-11M101 225l-11 11M210 116l-11 11" stroke-opacity=".7"/></g>
<path d="M150 138a38 38 0 1 0 26 66 30 30 0 1 1-26-66Z" fill="#e2c276"/><path d="M128 170c0 9-6 16-13 16 4-4 6-10 6-16" fill="#e2c276"/>
<g fill="#e2c276" font-family="Cormorant Garamond,Georgia,serif" text-anchor="middle"><text x="150" y="300" font-size="30" font-style="italic">Il libro</text><text x="150" y="332" font-size="30" font-style="italic">dei misteri</text><text x="150" y="362" font-size="13" opacity=".8">${numIt(CASI.length)} storie da giocare a tavola</text></g></svg>`;
function endpaper() { const r = rng(8); let s = "", l = ""; const pts = Array.from({ length: 26 }, () => [20 + r() * 260, 30 + r() * 300]); pts.forEach(([x, y], i) => { s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1 + r() * 2.2).toFixed(1)}" fill="#e2c276"/>`; if (i % 3 && i > 0) l += `M${pts[i - 1][0].toFixed(0)} ${pts[i - 1][1].toFixed(0)}L${x.toFixed(0)} ${y.toFixed(0)}`; });
  return `<svg viewBox="0 0 300 420" aria-hidden="true"><path d="${l}" stroke="#e2c276" stroke-opacity=".35" fill="none"/>${s}<g fill="#e2c276" font-family="Cormorant Garamond,Georgia,serif" text-anchor="middle"><text x="150" y="372" font-size="24" font-style="italic">Ex libris</text><text x="150" y="394" font-size="11" opacity=".8">di chi stasera apparecchia la tavola</text></g></svg>`; }
const PAGE_TXT = "Chi apre questo libro accetta un invito. C'è una tavola apparecchiata, un ospite che non arriverà al dolce e una busta per ciascuno, con un nome, un segreto e qualcosa da nascondere. " + numIt(CASI.length).replace(/^./, ch => ch.toUpperCase()) + " storie aspettano tra queste pagine: scegliete la vostra.";
function pageText() { let n = 0; return PAGE_TXT.split(" ").map((w, i) => i % 3 === 1 ? `<span class="wdn">${Array.from(w).map(ch => `<span class="flt" data-i="${n++}">${esc(ch)}</span>`).join("")}</span>` : `<span class="wdn fd">${esc(w)}</span>`).join(" "); }
const POPS = [
  [.42, .4, `<svg viewBox="0 0 480 170" preserveAspectRatio="none" aria-hidden="true"><path d="M0 170V120L60 96 110 118 170 70 230 110 300 60 360 104 420 84 480 118V170Z" fill="#6e8196"/><path d="M190 170V98h100v72ZM176 76h28v94h-28ZM276 70h28v100h-28ZM228 60h24v38h-24Z" fill="#354768"/><path d="M172 78l18-40 18 40ZM272 72l18-42 18 42ZM224 62l16-44 16 44Z" fill="#b7473c"/><path d="M0 120L60 96 110 118 170 70 230 110 300 60 360 104 420 84 480 118" fill="none" stroke="#b59456" stroke-width="1.5"/><g fill="#ffdb84"><rect x="210" y="110" width="8" height="12" rx="4"/><rect x="262" y="110" width="8" height="12" rx="4"/><rect x="186" y="96" width="7" height="11" rx="3"/><rect x="286" y="90" width="7" height="11" rx="3"/><rect x="236" y="74" width="7" height="11" rx="3"/></g></svg>`],
  [.64, .3, `<svg viewBox="0 0 480 130" preserveAspectRatio="none" aria-hidden="true"><path d="M0 130V70L30 30 60 70 70 40 100 80 120 50 150 90V130ZM330 130V90L360 50 380 80 410 36 440 74 460 44 480 80V130Z" fill="#24434a"/><path d="M0 70L30 30 60 70 70 40 100 80 120 50 150 90M330 90L360 50 380 80 410 36 440 74 460 44 480 80" fill="none" stroke="#b59456" stroke-width="1.5"/><path d="M183 130V96a57 57 0 0 1 114 0v34h-28V96a29 29 0 0 0-58 0v34Z" fill="#a34a3a" stroke="#b59456" stroke-width="1.5"/></svg>`],
  [.84, .2, `<svg viewBox="0 0 480 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90V54Q120 30 240 50T480 46V90Z" fill="#1f2c40"/><path d="M0 54Q120 30 240 50T480 46" fill="none" stroke="#b59456" stroke-width="1.5"/><g fill="#a8854a"><path d="M150 50V18h4v32ZM326 48V16h4v32Z"/></g><rect x="146" y="8" width="12" height="12" rx="2" fill="#ffdb84"/><rect x="322" y="6" width="12" height="12" rx="2" fill="#ffdb84"/></svg>`]
];
const BOOK = .2, WKEY = ["dimore", "citta", "noir", "isolati", "magia", "tavola"];
const WIN = [[.2, .355], [.355, .5], [.5, .645], [.645, .785], [.785, .915], [.915, 1]];
const CH = [["Il libro", 0], ["Castelli", .2], ["Città", .355], ["Noir", .5], ["Isolati", .645], ["Magia", .785], ["La tavola", .915]];
const MCAPS = [[.042, .108, "bot", "Aprite piano", "Le parole non restano sulla carta."], [.115, .175, "bot", "Entrate", "Oltre il cancello vi aspettano cinque mondi."]];
/* in ogni mondo c'è qualcosa che non torna: sta anche nel disegno */
const GND = ["#2c0a22", "#0b3a42", "#10141f", "#dbe8f5", "#241058", "#3c0b17"];
const ODD = ["Una sola finestra brucia di rosso.", "Una maschera galleggia, e nessuno la cerca.", "La cornetta dondola ancora.", "Le impronte entrano. Nessuna esce.", "L'ingresso è aperto. Vi stavano aspettando."];

function vHome() {
  const N = CASI.length, arcs = SORTED.filter(isArc), nc = N - arcs.length;
  const caps = MCAPS.map(c => `<div class="mcap ${c[2]}" data-a0="${c[0]}" data-a1="${c[1]}"><p class="mk">${c[3]}</p><p class="mt">${c[4]}</p></div>`).join("")
    + REALMS.map((r, i) => `<div class="mcap tl w-${r.k}" data-a0="${(WIN[i][0] + (i ? .006 : .012)).toFixed(3)}" data-a1="${lerp(WIN[i][0], WIN[i][1], .62).toFixed(3)}"><h2 class="mh">${esc(r.n)}</h2><p class="mt2">${ODD[i]}</p><div class="mchips">${r.list.map(c => `<a href="#storia-${c.id}">${esc(c.title)}</a>`).join("")}</div></div>`).join("")
    + `<div class="mcap bot tav" data-a0=".921" data-a1=".947"><p class="mt">Un posto è vuoto. Sulla busta c'è il vostro nome.</p></div>`;
  const sample = (CASI.find(c => c.id === "olimpo") || arcs[0] || {}).chars, sp = sample && sample.find(x => x.pow && x.pow.t === "vision");
  return `<section class="mb" id="mb"><div class="mstage"><div class="lamplight" aria-hidden="true"></div>
    <canvas class="mdust" id="mdB" aria-hidden="true"></canvas><div class="mglow" id="mglow" aria-hidden="true"></div>
    <div class="worlds" aria-hidden="true">${WKEY.map((k, i) => { const L = SCN6[k]("w" + i), pl = l => `<div class="pl" data-d="${l[0]}"><svg class="wsv" viewBox="-300 -200 2200 1300">${l[1]}</svg></div>`; return `<div class="wb" data-i="${i}" style="z-index:${i};display:none;background:linear-gradient(${PAL[k].top} 50%,${GND[i]} 50%)">${L.filter(l => l[0] <= 1).map(pl).join("")}</div><div class="wfr" data-i="${i}" style="z-index:${20 - i};display:none">${L.filter(l => l[0] > 1).map(pl).join("")}</div>`; }).join("")}</div>
    <div class="mgrain" aria-hidden="true"></div><div class="mdark" id="mdark" aria-hidden="true"></div>
    <div class="env6" id="env6" aria-hidden="true"><i class="e-bk"></i><i class="e-fr"></i><i class="e-fl" id="eflap"><b></b><b></b></i><span class="e-wx" id="ewax"><svg viewBox="0 0 80 80"><path d="M40 3C54 1 60 10 68 17S79 32 77 43 70 60 62 67 49 78 38 77 20 73 13 65 2 50 3 39 9 20 17 13 29 4 40 3Z" fill="#a3142a"/><path d="M40 3C54 1 60 10 68 17S79 32 77 43 70 60 62 67c8-14 10-30 2-42S50 8 40 3Z" fill="#d43a4e" opacity=".7"/><circle cx="40" cy="40" r="24" fill="#8a0f22"/><path d="M42 23a17 17 0 1 0 11 29 14 14 0 1 1-11-29Z" fill="#f0b9a8"/></svg></span></div>
    <div class="bkw" id="bkw" aria-hidden="true"><div class="book" id="book"><div class="bk-back"></div><div class="bk-edge er"></div><div class="bk-edge eb"></div><div class="bk-edge et"></div>
      <div class="bk-page"><p class="ptext"><span class="dc">C</span>${pageText().replace(/^<span class="wdn fd">Chi/, '<span class="wdn fd">hi')}</p></div><div class="bk-gut"></div>
      ${POPS.map((q, i) => `<div class="pop" data-i="${i}" style="--y:${q[0]};--h:${q[1]}">${q[2]}</div>`).join("")}
      <div class="bk-cover" id="cover"><div class="cf">${COVER}</div><div class="ci">${endpaper()}</div></div></div></div>
    <canvas class="mdust" id="mdF" aria-hidden="true"></canvas>
    <div class="pgs" id="pgs">${REALMS.map((r, i) => `<button class="pgc" data-a="goto" data-t="porta-${r.k}" data-j="${i}"><span class="pwin">${SCN(r.k)}</span><span class="pn2">${esc(r.n)}</span></button>`).join("")}</div>
    <div class="mtitle" id="mtitle"><div class="folio">Gioco investigativo da tavola</div><h1>Cena <i>con</i><br>delitto</h1><p>Un invito, un segreto per ogni ospite.<br>Tra voi si nasconde l’assassino.</p>
    <div class="metrics">${N} storie <b>✦</b> 8–40 persone <b>✦</b> Senza master</div>
    <div class="row"><a class="btn main" href="${started()?"#serata":"#storie"}">${started()?"Riprendi la serata":"Scegli una storia"} <span class="ar">→</span></a>${started()?'<a class="btn" href="#storie">Le storie</a>':'<button class="btn" data-a="mbgo" data-p=".157">Apri il libro</button>'}</div>
    <p class="hint2"><i></i>Scorri per sfogliare il libro</p></div>
    <div class="mcaps" id="mcaps">${caps}</div>
    <div class="fin6" id="fin6"><div><h2>Siete invitati</h2><p>Cinque mondi, una sola tavola. Scegliete dove sarà servita la cena.</p></div><div class="row"><button class="btn main" data-a="goto" data-t="porte">Entra in un mondo <span class="ar">↓</span></button><a class="btn" href="#storie">Tutte le storie</a></div></div>
    <nav class="rail" aria-label="Capitoli del libro">${CH.map((c, i) => `<button data-a="mbgo" data-p="${c[1] + .01}" data-c="${i}" aria-label="${c[0]}"><i></i><span>${c[0]}</span></button>`).join("")}</nav>
    <div class="turns" hidden><button data-a="turn" data-dir="-1" aria-label="Pagina precedente">←</button><span></span><button data-a="turn" data-dir="1" aria-label="Pagina successiva">→</button></div>
    <button class="mskip" id="mskip" data-a="goto" data-t="porte">Salta il viaggio <span aria-hidden="true">↓</span></button></div></section>
  <section class="band porte" id="porte"><div class="wrap"><div class="hhead"><h2>Le porte del libro</h2><p class="lead">Cinque mondi, ${N} storie. Ognuna si gioca una sola volta con lo stesso gruppo: scegliete quella che vi somiglia e aprite la sua scheda.</p></div>
    <div class="pgrid">${REALMS.map((r, i) => `<article class="porta" id="porta-${r.k}"><div class="parch">${SCN(r.k)}</div><div class="pbody"><p class="pk">${r.list.length} storie</p><h3>${esc(r.n)}</h3><p class="pd">${esc(r.d)}</p><ul class="plist">${r.list.map(c => `<li><a href="#storia-${c.id}"><span>${esc(c.title)}</span>${isArc(c) ? `<em class="ab">${SIGIL}Arcano</em>` : ""}<small>${esc(c.era)}</small></a></li>`).join("")}</ul></div></article>`).join("")}
    <article class="porta all"><div class="pbody"><h3>Tutte le storie, una dopo l'altra</h3><p class="pd">Filtrate per epoca, per tipo o per quelle che non avete ancora giocato. Se non sapete decidere, lasciate scegliere al libro.</p><div class="row"><a class="btn main" href="#storie">Sfoglia il catalogo <span class="ar">→</span></a><button class="btn" data-a="lucky">Pesca una storia</button></div></div></article></div></div></section>
  ${ceHTML()}
  <section class="band modes"><div class="wrap"><h2>Due modi di giocare</h2><div class="mgrid">
    <article class="mode"><div class="mvis">${posterOf(CASI.find(c => c.id === "villa") || SORTED[0])}</div><h3>Classici</h3><p>Il giallo come si deve. Ognuno ha un segreto da difendere, solo l'assassino può mentire sul delitto, gli indizi arrivano portata dopo portata finché il quadro non torna.</p><p class="small">${nc} storie, dall'antica Roma alla Guerra fredda.</p><button class="btn" data-a="nav-kind" data-v="classic">Le storie classiche <span class="ar">→</span></button></article>
    <article class="mode arc"><h3>${SIGIL}Arcani</h3><p>Le stesse regole, più un potere a testa. Una visione anticipa un indizio, una lettura del pensiero ruba un ricordo, un silenzio toglie la parola al sospettato più loquace.</p>${sp ? powCard(sp.pow) : ""}<ul><li>Ogni personaggio ha un potere, scritto nella sua busta.</li><li>Al massimo uno per portata, con usi contati.</li><li>Alcuni effetti si annunciano, altri restano segreti.</li></ul><button class="btn arc" data-a="nav-kind" data-v="arc">Le storie Arcane <span class="ar">→</span></button></article></div></div></section>
  <section class="band fin"><div class="wrap fgrid"><div><h2>Entrate in un mondo</h2><p>Leggete le schede, guardate i personaggi, poi preparate le buste: bastano dieci minuti.</p></div><div class="row"><a class="btn main" href="#storie">Vedi tutte le storie <span class="ar">→</span></a><button class="btn" data-a="lucky">Pesca una storia</button></div></div></section>`;
}

/* ---------- home: la serata raccontata a tavola ----------
   Una sezione che resta ferma mentre si scorre: la stessa tavola, vista dall'alto, attraversa tutta la cena.
   ceSet(p) riceve l'avanzamento 0..1 e disegna sempre lo stesso fotogramma per lo stesso p, avanti e indietro. */
const CEN = [
  ["Le buste", "A ogni posto, una busta", "Scegliete una storia e dite quanti siete. A ognuno tocca un personaggio, con un segreto da difendere, degli obiettivi e qualcosa da fare a ogni portata."],
  ["Aperitivo", "Si brinda e ci si presenta", "Ognuno entra nella parte. L'app dice di volta in volta chi legge ad alta voce: non serve un master, gioca anche chi ha preparato la serata."],
  ["Il delitto", "La luce va via", "Quando torna, chi vi ha invitati non risponde più. L'assassino siede a tavola con voi, ed è l'unico che può mentire sul delitto."],
  ["Antipasto, primo, secondo", "Ogni piatto porta un indizio", "Si svelano uno alla volta e li legge sempre qualcuno di diverso. Tra un boccone e l'altro si interroga chi siede accanto."],
  ["Dolce", "Si vota in segreto", "Il telefono fa il giro della tavola. Ognuno accusa un personaggio, e nessuno vede i voti finché non li avete dati tutti."],
  ["Caffè", "Si spezza l'ultimo sigillo", "La busta finale dice chi è stato, perché e come. Poi la classifica: tre punti a chi ha indovinato, cinque all'assassino se l'ha fatta franca."]
];
const CEW = [0, .15, .31, .46, .72, .86, 1];
const CEG = [["castello", "ilona"], ["villa", "max"], ["porto", "vanda"], ["venezia", "zanetto"], ["berlino", "margaret"], ["luxor", "falconer"], ["circo", "bubu"], ["west", "dolly"]];
let CE = null;
function ceGeo(mob) { return mob ? { W: 640, H: 780, cx: 320, cy: 392, rx: 196, ry: 262, ox: 264, oy: 338, r: 45 } : { W: 1000, H: 780, cx: 500, cy: 404, rx: 345, ry: 212, ox: 434, oy: 330, r: 52 }; }
function ceSvg(mob) {
  const G0 = ceGeo(mob), { W, H, cx, cy, rx, ry, ox, oy, r } = G0, seats = Array.from({ length: 9 }, (_, i) => { const a = (-90 + i * 40) * Math.PI / 180; return { c: Math.cos(a), s: Math.sin(a), a }; });
  const guest = CEG.map(([sid, id]) => { const c = CASI.find(x => x.id === sid); return c && c.chars.find(x => x.id === id); });
  const food = (k, inner) => `<g class="cf c${k}">${inner}</g>`;
  const rr = rng(31), pasta = Array.from({ length: 5 }, (_, i) => `<ellipse rx="${13 - i * 2.2}" ry="${9 - i * 1.6}" transform="rotate(${i * 38})" fill="none" stroke="${i % 2 ? "#e8c77c" : "#d8ae57"}" stroke-width="2.2"/>`).join("");
  const plate = food(3, `<g class="fa1"><circle cx="-6" cy="-3" r="4" fill="#7b8b46"/><circle cx="5" cy="-5" r="3.4" fill="#5d6e37"/><path d="M-10 5q9-7 19 0-9 6-19 0Z" fill="#c4574a"/><circle cx="8" cy="3" r="3" fill="#efe2bd"/></g><g class="fa2">${pasta}<circle r="3" cx="2" cy="-2" fill="#a33a3c"/></g><g class="fa3"><path d="M-13 1C-12-9 4-12 11-5 16 2 6 9-3 8-9 8-13 6-13 1Z" fill="#7a4028"/><path d="M-7-1q6-5 12-2" stroke="#b0714a" stroke-width="2" fill="none"/><path d="M5 9l10-3M4 12l9 0" stroke="#6f8a45" stroke-width="2.4" stroke-linecap="round"/></g>`)
    + food(4, `<path d="M-13 7L13-3 4 11Z" fill="#6b3a2a"/><path d="M-13 7L13-3 12-7-13 2Z" fill="#f0dfc0"/><circle cx="8" cy="-8" r="3.6" fill="#b8142c"/>`)
    + food(5, `<circle r="11" fill="#efe5cf"/><circle r="8" fill="#3d231a"/><path d="M11-4q8 1 7 6-2 4-8 2" fill="none" stroke="#efe5cf" stroke-width="3"/>`);
  let sets = "", busts = "", envs = "", vots = "", chairs = "";
  seats.forEach((q, i) => {
    const px = cx + q.c * rx * .73, py = cy + q.s * ry * .73, bx = cx + q.c * ox, by = cy + q.s * oy, gx = px + (-q.s) * 34 + q.c * -6, gy = py + q.c * 30 + q.s * -10;
    chairs += `<ellipse cx="${(cx + q.c * rx * 1.05).toFixed(1)}" cy="${(cy + q.s * ry * 1.06).toFixed(1)}" rx="36" ry="30" fill="#7d1c30" stroke="#d8a548" stroke-width="3"/>`;
    sets += `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(1.16)"><ellipse cy="5" rx="29" ry="22" fill="#000" opacity=".28"/><ellipse rx="28" ry="22" fill="#efe6d2"/><ellipse rx="28" ry="22" fill="none" stroke="#d9bd7c" stroke-width="1.6"/><ellipse rx="20" ry="15" fill="#f8f2e4"/>${plate}</g>
      <g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(q.a * 180 / Math.PI - 90).toFixed(1)})"><path d="M-40-10V12M-43-10v6h6v-6M40-10V12" stroke="#8b7a60" stroke-width="2.4" stroke-linecap="round" fill="none"/></g>
      <g class="gl" transform="translate(${gx.toFixed(1)} ${gy.toFixed(1)})"><circle r="9.5" fill="#cfd8f0" fill-opacity=".18" stroke="#b9a27a" stroke-opacity=".9" stroke-width="1.4"/><circle class="wine" r="7" fill="${i ? "#8d1730" : "#5e0d20"}"/><path d="M-4-4q3-3 6-1" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" fill="none"/></g>`;
    const inner = i ? bust(guest[i - 1] || { id: "x" + i, look: "" }) : `<svg viewBox="0 0 120 160"><g fill="#ecd9ae"><path d="M10 162C13 128 36 116 50 112L60 122 70 112C84 116 107 128 110 162Z"/><path d="M41 68Q41 48 60 48T79 68Q79 98 60 100 41 98 41 68Z"/></g><path d="M42 54L40 14H80L78 54Z" fill="#d6be88"/><rect x="28" y="51" width="64" height="7" rx="3.5" fill="#d6be88"/><path d="M60 124l-10-5v10ZM60 124l10-5v10Z" fill="#171a2b"/></svg>`;
    busts += `<g class="cb${i ? "" : " host"}" data-i="${i}" transform="translate(${bx.toFixed(1)} ${by.toFixed(1)})"><g class="cbi"><circle class="ha" r="${r + 12}" fill="url(#ceH)"/><circle r="${r}" fill="${i ? ["#a3294a", "#1f6f74", "#c9832f", "#3f6fa8", "#6b3fa6", "#8a2746", "#2f7f6a"][i % 7] : "#3c0b17"}"/><g clip-path="url(#ceC)">${inner.replace("<svg ", `<svg x="${-r * 1.12}" y="${-r * 1.28}" width="${r * 2.24}" height="${r * 2.987}" `)}</g><circle class="rg" r="${r}" fill="none" stroke="#e2bd6e" stroke-width="2.4"/></g></g>`;
    if (i) envs += `<g class="cv" data-x="${px.toFixed(1)}" data-y="${py.toFixed(1)}" data-r="${((rr() - .5) * 16).toFixed(1)}"><path d="M-25-16H25V16H-25Z" fill="#000" opacity=".25" transform="translate(2 5)"/><path d="M-25-16H25V16H-25Z" fill="#8d1a2c" stroke="#d8a548"/><path d="M-25-16L0 4 25-16" fill="#a82a3e" stroke="#d8a548"/><circle cy="3" r="6.4" fill="#e6bb5e"/><circle cy="3" r="3.8" fill="none" stroke="#8a5a1c" stroke-width="1"/></g>`;
    if (i) vots += `<g class="vt" data-i="${i}" data-x="${px.toFixed(1)}" data-y="${py.toFixed(1)}"><circle r="10" fill="#b8142c" stroke="#ee7a89" stroke-width="1.6"/><path d="M-4 0l3 3 5-6" fill="none" stroke="#fbe3e6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  });
  const cp = mob ? [[-62, -86], [66, -4], [-52, 92]] : [[-150, -14], [2, 58], [152, -14]], lab = ["Antipasto", "Primo", "Secondo"];
  const clues = cp.map(([x, y], j) => `<g class="cc" data-j="${j}" data-x="${cx + x}" data-y="${cy + y}" data-r="${[-7, 4, 8][j]}"><rect x="-41" y="-27" width="82" height="56" rx="3" fill="#000" opacity=".3" transform="translate(2 5)"/><rect x="-41" y="-27" width="82" height="56" rx="3" fill="#5c1322" stroke="#d8a548" stroke-width="1.5"/><text y="-9" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="17" font-weight="600" fill="#ffe2a8">${lab[j]}</text><path d="M-28 3H28M-28 11H20M-28 19H${[24, 8, 16][j]}" stroke="#c98d7a" stroke-width="2.4" stroke-linecap="round"/><circle cy="-27" r="4.6" fill="#b8142c"/></g>`).join("");
  const at = i => [cx + seats[i].c * (ox - r * .96), cy + seats[i].s * (oy - r * .96)], pt = (a, b) => `M${a[0].toFixed(0)} ${a[1].toFixed(0)}L${b[0].toFixed(0)} ${b[1].toFixed(0)}`, c0 = cp.map(([x, y]) => [cx + x, cy + y - 27]);
  const thr = [[at(7), c0[0]], [c0[0], c0[1]], [c0[1], at(4)], [c0[1], c0[2]], [c0[2], at(2)]].map(([a, b], j) => `<path class="th" data-j="${j}" pathLength="1" d="${pt(a, b)}"/>`).join("");
  const hx = cx, hy = cy - ry * .73;
  return `<svg class="cesv" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>
    <clipPath id="ceC"><circle r="${r - 1}"/></clipPath><radialGradient id="ceH"><stop offset=".6" stop-color="#f1c86f" stop-opacity=".55"/><stop offset="1" stop-color="#f1c86f" stop-opacity="0"/></radialGradient>
    <radialGradient id="ceL"><stop offset="0" stop-color="#ffd98a" stop-opacity=".62"/><stop offset=".45" stop-color="#f1b95a" stop-opacity=".2"/><stop offset="1" stop-color="#f1b95a" stop-opacity="0"/></radialGradient>
    <radialGradient id="ceT" cx=".5" cy=".42"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#f1e2c6"/><stop offset="1" stop-color="#d2b78c"/></radialGradient>
    <radialGradient id="ceS"><stop offset="0" stop-color="#fff0c8" stop-opacity=".5"/><stop offset=".7" stop-color="#fff0c8" stop-opacity=".2"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="${cx}" cy="${cy + 26}" rx="${rx * 1.12}" ry="${ry * 1.13}" fill="#000" opacity=".45"/>${chairs}
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#ceT)" stroke="#8a6231" stroke-width="7"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx * .965}" ry="${ry * .955}" fill="none" stroke="#a81f39" stroke-width="3"/><ellipse cx="${cx}" cy="${cy}" rx="${rx * .94}" ry="${ry * .925}" fill="none" stroke="#a81f39" stroke-opacity=".7" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx * .47}" ry="${ry * .47}" fill="none" stroke="#a81f39" stroke-opacity=".35" stroke-width="1.6"/>
    <path class="spill" d="M${hx + 32} ${hy + 6}c22-6 40 6 38 22 18 4 20 22 4 28-4 16-30 18-40 4-20 4-34-10-26-24-8-16 6-32 24-30Z" fill="#7d0f22" style="transform-origin:${hx + 32}px ${hy + 8}px"/>
    ${sets}<g class="cand" transform="translate(${cx} ${cy})"><ellipse cy="6" rx="26" ry="17" fill="#000" opacity=".3"/><ellipse rx="24" ry="16" fill="#8d6d30"/><ellipse cy="-2" rx="19" ry="12" fill="#e2bd6e"/><path d="M-6-4V-34h12V-4q-6 4-12 0Z" fill="#f4ecd8"/><path class="flm" d="M0-62C7-51 8-46 6-40 4-35-4-35-6-40-8-46-5-50 0-62Z" fill="#ffd27a"/><path class="flm" d="M0-52C3-46 4-43 3-40 1-37-1-37-3-40-4-43-2-46 0-52Z" fill="#fff6dc"/></g>
    <ellipse class="cel" cx="${cx}" cy="${cy - 30}" rx="${rx * 1.25}" ry="${ry * 1.5}" fill="url(#ceL)"/>
    ${busts}<g class="ths" fill="none" stroke="#d5283f" stroke-width="2.6">${thr}</g>${clues}${envs}${vots}
    <rect class="blk" x="-4000" y="-2000" width="9000" height="5000" fill="#02030a"/>
    <ellipse class="spt" rx="${r * 2.1}" ry="${r * 2.1}" fill="url(#ceS)"/>
    <g class="fin"><path d="M-74-46H74V50H-74Z" fill="#000" opacity=".35" transform="translate(4 10)"/><path d="M-74-46H74V50H-74Z" fill="#cdb98e"/><path class="flb" d="M-74-46L0-104 74-46Z" fill="#d9c69c" stroke="#c5a96b" stroke-width="1.4"/><g class="let"><rect x="-62" y="-52" width="124" height="96" rx="2" fill="#fffaf0"/><text y="-24" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="25" font-style="italic" fill="#3b2a1a">È stato…</text><path d="M-44-6H44M-44 6H30" stroke="#b9a680" stroke-width="3" stroke-linecap="round"/></g><path d="M-74-46L0 10 74-46V50H-74Z" fill="#f3e8d0" stroke="#c5a96b" stroke-width="1.4"/><path d="M-74 50L-14 0M74 50L14 0" stroke="#c5a96b" stroke-width="1.4"/><path class="flp" d="M-74-46L0 14 74-46Z" fill="#e6d6b2" stroke="#c5a96b" stroke-width="1.4"/><g class="se1"><path d="M0-10a17 17 0 0 0 0 34l-4-9 5-7-5-8Z" fill="#b8142c"/></g><g class="se2"><path d="M0-10a17 17 0 0 1 0 34l-4-9 5-7-5-8Z" fill="#a31127"/></g></g></svg>`;
}
const ceHTML = () => `<section class="cena" id="come" aria-labelledby="ce-h"><div class="cest"><svg class="cedr" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${R_(24, i => `<path d="M800-260L${-420 + i * 104} 1100h52Z" fill="${i % 2 ? "#5c1322" : "#3c0b17"}"/>`)}</svg><div class="wrap cew"><div class="cetx"><h2 id="ce-h">Una cena, dall'inizio alla fine</h2><p class="lead">Da ${MIN_P} a ${MAX_P} persone, circa due ore e mezza. Servono una tavola, una cena vera e un telefono.</p>
  <ol class="celi">${CEN.map((c, i) => `<li data-i="${i}"><button data-a="cego" data-i="${i}"><span>${c[0]}</span></button><div class="ceb"><div><h3>${c[1]}</h3><p>${c[2]}</p></div></div></li>`).join("")}</ol></div><div class="cevi" id="cevi"></div></div></div></section>`;
function ceInit() {
  if (CE) { cancelAnimationFrame(CE.raf); if (CE.io) CE.io.disconnect(); } CE = null;
  const box = document.querySelector(".cena"); if (!box) return;
  CE = { box, raf: 0, cur: -1, vis: false, mob: null, st: -1, li: [...box.querySelectorAll(".celi li")] };
  ceSize();
  if (RM() || !("IntersectionObserver" in window)) { box.classList.add("still"); ceSet(.66); return; }
  CE.io = new IntersectionObserver(es => { if (!CE) return; CE.vis = es[0].isIntersecting; if (CE.vis && !CE.raf) CE.raf = requestAnimationFrame(ceLoop); }); CE.io.observe(box);
}
function ceSize() {
  if (!CE) return; const mob = innerWidth < 860; if (mob === CE.mob) return; CE.mob = mob;
  const v = document.getElementById("cevi"); v.innerHTML = ceSvg(mob);
  const q = s => v.querySelector(s), qa = s => [...v.querySelectorAll(s)], num = e => Object.assign({ el: e }, Object.fromEntries(["x", "y", "r", "i", "j"].map(k => [k, +e.dataset[k] || 0])));
  Object.assign(CE, { G: ceGeo(mob), sv: q("svg"), cv: qa(".cv").map(num), cb: qa(".cb"), wine: qa(".wine"), cc: qa(".cc").map(num), th: qa(".th"), vt: qa(".vt").map(num), blk: q(".blk"), spill: q(".spill"), cel: q(".cel"), flm: qa(".flm"), spt: q(".spt"), fin: q(".fin"), flp: q(".flp"), flb: q(".flb"), let: q(".let"), se1: q(".se1"), se2: q(".se2") });
  if (CE.cur >= 0) ceSet(CE.cur);
}
function ceLoop() {
  CE.raf = 0; if (!CE || !CE.vis) return;
  const r = CE.box.getBoundingClientRect(), span = r.height - innerHeight, to = clamp(-r.top / Math.max(1, span));
  const nx = CE.cur < 0 ? to : CE.cur + (to - CE.cur) * .16, done = Math.abs(to - nx) < .0004;
  if (nx !== CE.cur) ceSet(done ? to : nx);
  CE.raf = requestAnimationFrame(ceLoop);
}
function ceSet(p) {
  const M = CE, G0 = M.G, { cx, cy, rx, ry, ox, oy, r } = G0, k = (a, b) => clamp((p - a) / (b - a)); M.cur = p;
  let st = 0; for (let i = 0; i < 6; i++) if (p >= CEW[i]) st = i;
  if (st !== M.st) { M.st = st; M.box.dataset.st = st; M.li.forEach((l, i) => { l.classList.toggle("on", i === st); l.classList.toggle("done", i < st); const b = l.firstElementChild; if (i === st) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); }); }
  M.box.dataset.f = p < .545 ? 1 : p < .635 ? 2 : 3;
  M.box.style.setProperty("--cp", p.toFixed(4));
  /* buste: dal centro a ogni posto, poi si aprono e spariscono in mano a chi siede */
  M.cv.forEach((e, i) => { const u = E.o(k(.012 + i * .011, .075 + i * .011)), o = E.io(k(.155 + i * .006, .2 + i * .006)), x = lerp(cx, e.x, u), y = lerp(cy - 40, e.y, u) - Math.sin(u * Math.PI) * 60 - o * 26; e.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(e.r + (1 - u) * 200).toFixed(1)}) scale(${(lerp(.3, 1, u) * (1 - o * .3)).toFixed(3)})`); e.el.style.opacity = (Math.min(1, u * 3) * (1 - o)).toFixed(3); });
  /* ospiti */
  const gone = E.io(k(.335, .35)), acc = k(.74, .84);
  M.cb.forEach((e, i) => { const u = E.o(k(i ? .16 + i * .009 : .02, i ? .215 + i * .009 : .07)), inn = e.firstElementChild, h = !i; e.style.opacity = u.toFixed(3); const tilt = h ? gone * 16 : 0, toast = Math.sin(k(.25, .3) * Math.PI) * 6; inn.setAttribute("transform", `translate(0 ${((1 - u) * 26 - toast + (h ? gone * 8 : 0)).toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(${lerp(.7, 1, u).toFixed(3)})`); e.classList.toggle("dead", h && gone > .5); const hot = (i === 7 || i === 4 || i === 2) && p > .5 && p < .72 || (i === 4 || i === 7) && acc > .4 && p < .86; e.classList.toggle("hot", hot); });
  M.wine.forEach((e, i) => e.setAttribute("r", (7 * E.o(k(.2 + i * .004, .24 + i * .004)) * (i ? 1 - .55 * k(.46, .86) : 1 - gone)).toFixed(2)));
  /* buio, candela, vino */
  const dark = E.io(k(.315, .335)) * (1 - E.io(k(.37, .405))), flick = Math.max(1 - dark * 1.05, 0), night = E.io(k(.865, .9)) * .58;
  M.blk.style.opacity = Math.max(dark * .97, night).toFixed(3); M.cel.style.opacity = (flick * (1 - night * .5)).toFixed(3); M.flm.forEach(e => { e.style.opacity = flick > .1 ? 1 : 0; });
  M.spill.style.transform = `scale(${E.o(k(.34, .46)).toFixed(3)})`;
  /* indizi e filo rosso */
  const clr = E.io(k(.715, .745));
  M.cc.forEach((e, j) => { const u = E.o(k(.465 + j * .085, .505 + j * .085)); e.el.setAttribute("transform", `translate(${e.x} ${(e.y - (1 - u) * 90).toFixed(1)}) rotate(${(e.r + (1 - u) * 24).toFixed(1)}) scale(${lerp(1.7, 1, u).toFixed(3)})`); e.el.style.opacity = (Math.min(1, u * 2) * (1 - clr)).toFixed(3); });
  M.th.forEach((e, j) => { const a = [.505, .59, .61, .675, .69][j]; e.style.strokeDashoffset = (1 - k(a, a + .028)).toFixed(3); e.style.opacity = (k(a, a + .004) * (1 - clr)).toFixed(3); });
  /* voti: ogni sigillo parte da chi vota e finisce davanti a chi viene accusato */
  M.vt.forEach((e, i) => { const u = E.io(k(.745 + i * .01, .79 + i * .01)), t = i === 6 ? 4 : i === 3 || i === 1 || i === 4 ? 7 : 4, a = (-90 + (t === e.i ? 11 - t : t) * 40) * Math.PI / 180, n = i % 4, tx = cx + Math.cos(a) * ox * .985 + (n - 1.5) * 21, ty = cy + Math.sin(a) * oy + r * .82 + (n % 2) * 5; e.el.setAttribute("transform", `translate(${lerp(e.x, tx, u).toFixed(1)} ${(lerp(e.y, ty, u) - Math.sin(u * Math.PI) * 46).toFixed(1)}) scale(${lerp(.4, 1, Math.min(1, u * 2)).toFixed(3)})`); e.el.style.opacity = (k(.74 + i * .01, .752 + i * .01) * (1 - E.io(k(.862, .885)))).toFixed(3); });
  /* busta finale: il fascio di luce passa su ogni ospite, poi si ferma sulla busta */
  const f0 = E.o(k(.87, .905)), brk = E.io(k(.925, .955)), sw2 = k(.875, .965), ang = (-50 + sw2 * 320) * Math.PI / 180, home = E.io(k(.955, .985));
  M.fin.setAttribute("transform", `translate(${cx} ${(cy + 14 + (1 - f0) * 90).toFixed(1)}) scale(${(lerp(.3, mobS(M.mob), f0)).toFixed(3)})`); M.fin.style.opacity = f0.toFixed(3);
  M.se1.setAttribute("transform", `translate(${(-26 * brk).toFixed(1)} ${(22 * brk * brk).toFixed(1)}) rotate(${(-38 * brk).toFixed(1)})`); M.se2.setAttribute("transform", `translate(${(26 * brk).toFixed(1)} ${(28 * brk * brk).toFixed(1)}) rotate(${(44 * brk).toFixed(1)})`); M.se1.style.opacity = M.se2.style.opacity = (1 - k(.95, .97)).toFixed(3);
const fo = E.io(k(.945, .97)); M.flp.setAttribute("transform", `translate(0 ${(-46 * Math.min(1, fo * 2)).toFixed(1)}) scale(1 ${Math.max(0, 1 - fo * 2).toFixed(3)})`); M.flb.setAttribute("transform", `translate(0 ${(-46 * (1 - clamp(fo * 2 - 1))).toFixed(1)}) scale(1 ${clamp(fo * 2 - 1).toFixed(3)})`); M.let.setAttribute("transform", `translate(0 ${(-58 * E.o(k(.965, .995))).toFixed(1)})`);
  M.spt.style.opacity = (k(.872, .885)).toFixed(3); M.spt.setAttribute("transform", `translate(${lerp(cx + Math.cos(ang) * ox, cx, home).toFixed(1)} ${lerp(cy + Math.sin(ang) * oy, cy - 20, home).toFixed(1)}) scale(${lerp(1, 1.9, home).toFixed(3)})`);
}
const mobS = m => m ? 1.25 : 1.4;
function ceGo(i) { if (!CE) return; const r = CE.box.getBoundingClientRect(), m = [.1, .27, .43, .69, .845, .998][i]; if (CE.box.classList.contains("still")) { ceSet(m); return; } scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * m, behavior: "smooth" }); }
addEventListener("resize", () => ceSize());

/* motore della scena */
let MB = null;
const BW = 300, BH = 420, BT = 26;
function mbInit() {
  const box = document.getElementById("mb"); if (MB && MB.raf) cancelAnimationFrame(MB.raf); MB = null; if (!box) return;
  const q = s => box.querySelector(s), qa = s => [...box.querySelectorAll(s)];
  MB = { box, st: q(".mstage"), bkw: q("#bkw"), book: q("#book"), cover: q("#cover"), gut: q(".bk-gut"), glow: q("#mglow"), pops: qa(".pop"), dark: q("#mdark"), wds: q(".worlds"), env: q("#env6"), flap: q("#eflap"), wax: q("#ewax"), pgs: qa(".pgc"), title: q("#mtitle"), fin: q("#fin6"), caw: q("#mcaps"), caps: qa(".mcap"), rail: qa(".rail button"), skip: q("#mskip"),
    fl: qa(".flt"), fd: qa(".fd"), cvB: q("#mdB"), cvF: q("#mdF"), last: 0, raf: 0, parts: [], wx: [], W: 0, H: 0, mx: 0, my: 0, px: 0, py: 0, wi: -1, flow: 0 };
  MB.wl = WKEY.map((_, i) => { const B = q(`.wb[data-i="${i}"]`), F = q(`.wfr[data-i="${i}"]`); return { B, F, on: false, thr: B.querySelector(".thr"), L: [...B.querySelectorAll(".pl"), ...F.querySelectorAll(".pl")].map(el => ({ el, d: +el.dataset.d })) }; });
  const r = rng(4242);
  MB.vec = MB.fl.map(() => ({ x: (r() - .5) * 520, y: -120 - r() * 380, z: 120 + r() * 420, rot: (r() - .5) * 220, d: r() * .55 }));
  mbSize();
  for (let i = 0; i < 22; i++) MB.parts.push({ o: 1, a: r() * 6.28, rr: .75 + r() * .55, sp: .00018 + r() * .00032, yo: (r() - .5) * .5, s: .6 + r() * 1.8, ph: r() * 6.28 });
  for (let i = 0; i < (innerWidth < 760 ? 32 : 60); i++) MB.parts.push({ o: 0, x: r(), y: r(), z: .3 + r() * .9, vy: -(.000012 + r() * .00004), vx: (r() - .5) * .00001, s: .4 + r() * 1.5, ph: r() * 6.28 });
  for (let i = 0; i < 140; i++) MB.wx.push({ x: r(), y: r(), z: .35 + r() * 1.2, ph: r() * 6.28 });
  if (RM()) { mbSet(0, 0); mbDraw(0, 0); return; }
  MB.raf = requestAnimationFrame(mbLoop);
}
addEventListener("pointermove", e => { if (MB && e.pointerType === "mouse") { MB.px = .5 - e.clientX / innerWidth; MB.py = .5 - e.clientY / innerHeight; } }, { passive: true });
function mbSize() {
  if (!MB) return;
  const d = Math.min(innerWidth < 760 ? 1.5 : 2, devicePixelRatio || 1); MB.W = MB.st.clientWidth; MB.H = MB.st.clientHeight;
  [MB.cvB, MB.cvF].forEach(c => { c.width = Math.round(MB.W * d); c.height = Math.round(MB.H * d); c.getContext("2d").setTransform(d, 0, 0, d, 0, 0); });
}
function mbP() { const r = MB.box.getBoundingClientRect(), span = r.height - innerHeight; return { p: span > 0 ? clamp(-r.top / span) : 0, vis: r.bottom > 0 && r.top < innerHeight }; }
function mbLoop(now) {
  if (!MB || cur !== "home") { if (MB) MB.raf = 0; return; }
  MB.raf = requestAnimationFrame(mbLoop);
  if (document.hidden) return;
  const { p, vis } = mbP(); if (!vis) return;
  const dt = MB.last ? Math.min(60, now - MB.last) : 16; MB.last = now;
  /* lo scorrimento a scatti della rotella diventa un movimento continuo di macchina */
  MB.sp = MB.sp === undefined || Math.abs(p - MB.sp) > .12 ? p : MB.sp + (p - MB.sp) * (1 - Math.exp(-dt / 90));
  MB.mx += (MB.px - MB.mx) * .05; MB.my += (MB.py - MB.my) * .05;
  mbSet(MB.sp, now); mbDraw(MB.sp, now, dt); auHome(MB.sp);
}
const E = { o: t => 1 - (1 - t) ** 3, io: t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2, s: t => t * t * (3 - 2 * t) };
const lerp = (a, b, t) => a + (b - a) * t;
function mbSet(p, now) {
  const M = MB, vw = M.W || innerWidth, vh = M.H || innerHeight, mob = vw <= 760, t = now || 0, seg = (a, b) => clamp((p - a) / (b - a));
  /* il libro occupa il primo tratto: i suoi tempi sono scritti sulla vecchia durata di .345 */
  const pb = p * .345 / BOOK, k = (a, b) => clamp((pb - a) / (b - a)), inn = p < BOOK + .01;
  const sc = Math.min(vh * (mob ? .39 : .57) / BH, vw * (mob ? .6 : .34) / BW), so = Math.min(vh * .6 / BH, vw * (mob ? .72 : .8) / (2 * BW));
  const a1 = E.io(k(.05, .11)), op = E.io(k(.09, .16)), a3 = E.io(k(.185, .23)), dv = E.io(k(.285, .345));
  let tx = lerp(mob && vh>500 ? 0 : vw * .165, 0, a1), ty = lerp(mob && vh>500 ? vh * .2 : vh * .035, 0, a1), s = lerp(sc, so, op), rx = lerp(lerp(21, 6, a1), 60, a3), ry = lerp(-17, -4, a1) * (1 - op), rz = lerp(-5, 0, a1);
  ty += lerp(0, vh * .03, a3); s *= lerp(1, 1.06, a3) * lerp(1, 4.6, dv); ty += lerp(0, vh * .55, dv); rx -= 18 * dv;
  const bob = Math.sin(t / 1300) * 3 * (1 - k(.16, .2)), sway = Math.sin(t / 2100) * .65 * (1 - op), bop = 1 - k(.318, .34);
  M.bkw.style.visibility = bop > .002 ? "" : "hidden"; M.glow.style.opacity = ((.5 + .5 * k(.1, .17)) * (1 - k(.3, .35))).toFixed(3);
  if (inn || M.inn) {
    M.bkw.style.opacity = bop.toFixed(3);
    M.bkw.style.transform = `translate(${tx.toFixed(1)}px,${(ty + bob).toFixed(1)}px) scale(${s.toFixed(4)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${(rz + sway).toFixed(2)}deg)`;
    M.book.style.transform = `translateX(${(-BW / 2 * (1 - op)).toFixed(1)}px)`;
    M.cover.style.transform = `translateZ(${BT / 2 + 1}px) rotateY(${(-178 * op).toFixed(2)}deg)`;
    M.gut.style.opacity = (k(.1, .15) * (1 - k(.3, .34))).toFixed(3);
    M.glow.style.transform = `translate(${tx.toFixed(0)}px,${ty.toFixed(0)}px) scale(${(1 + .5 * k(.1, .2)).toFixed(3)})`;
    const lt = k(.11, .215);
    M.fl.forEach((el, i) => { const v = M.vec[i], u = E.o(clamp((lt - v.d * .6) / .4)); el.style.transform = u ? `translate3d(${(v.x * u).toFixed(1)}px,${(v.y * u).toFixed(1)}px,${(v.z * u).toFixed(1)}px) rotate(${(v.rot * u).toFixed(1)}deg)` : ""; el.style.opacity = (1 - u * u).toFixed(3); });
    M.fd.forEach((el, i) => { el.style.opacity = (1 - clamp((lt - i / M.fd.length * .5) / .35)).toFixed(3); });
    M.pops.forEach((el, i) => { const u = E.o(k(.205 + i * .018, .262 + i * .018)); el.style.opacity = k(.19, .205).toFixed(3); el.style.transform = `translateZ(${BT / 2 + 2 + i * 2}px) rotateX(${(-92 * u).toFixed(2)}deg)`; });
  }
  M.inn = inn;
  /* i mondi, in un'unica ripresa in avanti. La camera percorre t (da 0 a 1 c'è il piano del varco): un piano a profondità d cresce di 1/(1-t*d) e,
     quando t*d arriva a 1, è alle nostre spalle. Dentro il varco il mondo seguente è già lì, piccolo, e cresce fino a riempire lo schermo. */
  const U = Math.max(vw / 1600, vh / 900), cxs = vw / 2, cys = vh / 2;
  let base = null, clip = "none", cur6 = -1, flow = 0;
  for (let i = 0; i < 6; i++) {
    const w = M.wl[i], [a, b] = WIN[i]; let show = false, bs = 1, bx = 0, by = 0, cl = "none", op1 = 1;
    if (i === 0 && p > BOOK * .84 && p <= b) { const v = E.io(k(.292, .35)); show = true; bs = lerp(.42, 1, v); by = lerp(vh * .1, 0, v); op1 = k(.295, .322); cl = v >= 1 ? "none" : `inset(${((1 - v) * 30).toFixed(2)}% ${((1 - v) * 28).toFixed(2)}% ${((1 - v) * 22).toFixed(2)}% round ${(240 * (1 - v)).toFixed(0)}px ${(240 * (1 - v)).toFixed(0)}px 8px 8px)`; }
    else if (base) { show = true; ({ bs, bx, by } = base); cl = clip; }
    else if (p > a && p <= b) show = true;
    base = null;
    if (w.on !== show) { w.on = show; w.B.style.display = w.F.style.display = show ? "" : "none"; }
    if (!show) continue;
    const u = seg(a, b), g = GATES[i], last = i === 5; if (p > a) { cur6 = i; }
    /* passo lento mentre si legge, poi la spinta attraverso il varco */
    const q = last ? 0 : .1 * E.s(clamp(u / .56)) + .9 * E.s(clamp((u - .5) / .5)) ** 1.35, Z = last ? 1 + .16 * E.s(u) : Math.pow(g.S, q), tt = 1 - 1 / Z, m = last ? 0 : 1 - (1 - q) ** 2.4;
    const gx = last ? 800 : g.x, gy = last ? 640 : g.y, Gx = cxs + (gx - 800) * U, Gy = cys + (gy - 450) * U, Px = lerp(Gx, cxs, m), Py = lerp(Gy, cys, m); if (p > a) flow = q;
    [w.B, w.F].forEach(e => { e.style.clipPath = cl; e.style.opacity = op1.toFixed(3); });
    w.L.forEach(l => {
      const den = 1 - tt * l.d; if (den < .16) { if (!l.off) { l.off = true; l.el.style.visibility = "hidden"; } return; } if (l.off) { l.off = false; l.el.style.visibility = ""; }
      const z = 1 / den, X = Px + (0 - gx) * U * z, Y = Py + (0 - gy) * U * z, sway2 = (Math.sin(t / 4200 + i) * 5 + M.mx * 14) * l.d * (1 - m) * (bs > .9 ? 1 : 0);
      l.el.style.transform = `translate(${(cxs + bx + (X + sway2 - cxs) * bs).toFixed(2)}px,${(cys + by + (Y + M.my * 7 * l.d * (1 - m) - cys) * bs).toFixed(2)}px) scale(${(U * z * bs).toFixed(5)})`;
      l.el.style.opacity = last && l.d === .35 ? (1 - clamp((u - .42) / .12)).toFixed(3) : den < .5 ? clamp((den - .16) / .34).toFixed(3) : 1;
    });
    if (w.thr) w.thr.style.strokeDashoffset = (1 - E.s(clamp((u - .1) / .5))).toFixed(4);
    if (!last && q > .004) {
      const gw = g.w * U * Z / 2, gh = g.h * U * Z / 2, L = Px - gw, T = Py - gh, R = vw - Px - gw, D = vh - Py - gh, rd = g.k === "rect" ? "0" : g.k === "round" ? "50%" : `${gw.toFixed(1)}px ${gw.toFixed(1)}px 0 0`;
      base = { bs: Math.max(Z / g.S, .02), bx: Px - cxs, by: Py - cys }; clip = g.k === "round" ? `circle(${gw.toFixed(1)}px at ${Px.toFixed(1)}px ${Py.toFixed(1)}px)` : `inset(${T.toFixed(1)}px ${R.toFixed(1)}px ${D.toFixed(1)}px ${L.toFixed(1)}px round ${rd})`;
      if (gw * .72 > vw && gh > vh) clip = "none";
    }
  }
  M.wi = cur6; M.flow = flow; M.wds.style.zIndex = p < WIN[0][0] + .03 ? 9 : 3;
  const pal = cur6 >= 0 ? PAL[WKEY[cur6]] : null; if (M.pi !== cur6) { M.pi = cur6; M.caw.style.setProperty("--ink", pal ? pal.ink : "#03050f"); M.st.dataset.w = cur6; }
  /* la busta sulla tavola: si apre e ne escono i cinque inviti */
  const u6 = seg(WIN[5][0], 1), vis6 = p > WIN[5][0] - .004; M.env.style.visibility = vis6 ? "visible" : "hidden";
  if (vis6) {
    const ew = Math.min(vw * (mob ? .62 : .27), 400), wdrop = E.o(seg(WIN[5][0] - .004, WIN[5][0] + .03)), f = E.io(clamp((u6 - .34) / .2)), y = lerp(vh * .33, vh * .3, E.io(clamp((u6 - .28) / .3)));
    M.env.style.width = ew.toFixed(0) + "px"; M.env.style.opacity = wdrop.toFixed(3);
    M.env.style.transform = `translate(-50%,-50%) translateY(${(y + (1 - wdrop) * -60).toFixed(1)}px) scale(${lerp(.62, 1, E.s(clamp((u6 - .12) / .24))).toFixed(3)}) rotate(${lerp(-5, 0, E.s(clamp(u6 / .3))).toFixed(2)}deg)`;
    M.flap.style.transform = `rotateX(${(180 * f).toFixed(1)}deg)`; M.flap.style.zIndex = f > .5 ? 0 : 3;
    const br = E.o(clamp((u6 - .26) / .1)); M.wax.style.opacity = (1 - clamp((u6 - .32) / .06)).toFixed(3); M.wax.style.transform = `translate(-50%,-50%) scale(${(1 + .16 * Math.sin(br * Math.PI)).toFixed(3)}) rotate(${(-12 * br).toFixed(1)}deg)`;
  }
  const short = vh < 520 && vw > vh, pw = mob ? Math.min(vw * .25, 120) : Math.min(Math.max(vw * .12, 112), 168, short ? vh * .24 : 999);
  M.pgs.forEach((el, j) => {
    const u = E.o(clamp((u6 - .5 - j * .05) / .26)); let x, y; if (mob) { const row = j < 3 ? 0 : 1, col = row ? j - 3 - .5 : j - 1; x = col * pw * 1.12; y = -vh * .13 + row * (pw * 1.2 + 74); } else { x = (j - 2) * pw * 1.16; y = (short ? vh * .02 : -vh * .015) + Math.abs(j - 2) * (short ? 6 : 12); }
    el.style.width = pw.toFixed(0) + "px"; el.style.visibility = u > 0 ? "visible" : "hidden"; el.style.opacity = Math.min(1, u * 2).toFixed(3); el.style.pointerEvents = u > .9 ? "auto" : "none";
    el.style.transform = `translate(-50%,-50%) translate(${(x * u).toFixed(1)}px,${(lerp(vh * .26, y, u) - Math.sin(u * Math.PI) * vh * .1).toFixed(1)}px) rotate(${((j - 2) * 3 * u).toFixed(2)}deg) scale(${lerp(.25, 1, u).toFixed(3)})`;
  });
  /* testi */
  const tf = seg(.012, .036); M.title.style.opacity = (1 - tf).toFixed(3); M.title.style.transform = `translateY(${(-30 * tf).toFixed(1)}px)`; M.title.style.visibility = tf >= 1 ? "hidden" : "";
  const fo = clamp((u6 - .48) / .2); M.fin.style.opacity = fo.toFixed(3); M.fin.style.visibility = fo > 0 ? "visible" : "hidden"; M.fin.style.transform = `translateY(${((1 - fo) * 20).toFixed(1)}px)`; M.dark.style.opacity = (.62 * fo).toFixed(3);
  M.caps.forEach(c => { const on = p >= +c.dataset.a0 && p < +c.dataset.a1; if (on !== c.classList.contains("on")) c.classList.toggle("on", on); });
  let ci = 0; CH.forEach((c, i) => { if (p >= c[1]) ci = i; }); M.rail.forEach((b, i) => b.classList.toggle("on", i === ci));
  const nav=M.turns||(M.turns=M.box.querySelector(".turns"));
  nav.hidden=RM()||p<.032||p>.953;
  if(!nav.hidden) {
    const n=pageIndex(p);
    if(nav.dataset.page!==String(n)){nav.dataset.page=n;nav.querySelector("span").textContent=pages[n][0]}
  }
  M.skip.style.opacity = p > .93 ? 0 : 1; M.skip.style.pointerEvents = p > .93 ? "none" : "";
  M.bk = { x: vw / 2 + tx, y: vh / 2 + ty + bob, w: BW * s, h: BH * s };
}
/* polvere, brace, pioggia, neve: un solo sistema di particelle che cambia materia con il mondo e corre incontro quando si attraversa un varco */
const WTH = [
  { c: "#ffb36a", n: 46, vx: .00003, vy: -.00006, s: 1.7, wob: 1 }, { c: "#ffe9c2", n: 30, vx: .00002, vy: -.00002, s: 1.5, wob: 1 },
  { c: "#a9bcd8", n: 130, vx: -.00016, vy: .00125, s: 1.2, rain: 1 }, { c: "#ffffff", n: 110, vx: -.00005, vy: .00011, s: 2.6, wob: 1 },
  { c: "#ffd6ea", n: 70, vx: .00001, vy: -.00005, s: 2, wob: 1, star: 1 }, { c: "#ffd08a", n: 40, vx: .00001, vy: -.00004, s: 1.5, wob: 1 }
];
function mbDraw(p, now, dt) {
  const M = MB, gB = M.cvB.getContext("2d"), gF = M.cvF.getContext("2d"), W = M.W, H = M.H, bk = M.bk || { x: W / 2, y: H / 2, w: 200, h: 280 };
  gB.clearRect(0, 0, W, H); gF.clearRect(0, 0, W, H); if (!P.fx) return;
  const pb = p * .345 / BOOK, k = (a, b) => clamp((pb - a) / (b - a)), orb = 1 - k(.15, .24), disp = k(.12, .24), dust = (.45 + .55 * k(.1, .2)) * (1 - k(.3, .345));
  if (pb < .36) for (const q of M.parts) {
    const tw = .45 + .55 * Math.abs(Math.sin(now / 900 + q.ph)); let x, y, g = gB, al, sz = q.s;
    if (q.o) {
      if (orb <= .01) continue; q.a += q.sp * dt * (1 + disp * 2);
      const R = Math.max(bk.w, 140) * .95 * q.rr * (1 + disp * 1.8), cs = Math.cos(q.a), sn = Math.sin(q.a);
      x = bk.x + cs * R; y = bk.y + sn * R * .3 + q.yo * bk.h * .7 - disp * 60 * q.rr; g = sn > 0 ? gF : gB; al = orb * tw * (sn > 0 ? .95 : .55); sz *= sn > 0 ? 1.25 : .85;
    } else { q.y += q.vy * dt; q.x += q.vx * dt; if (q.y < -.02) { q.y = 1.02; q.x = Math.random(); } x = ((q.x % 1) + 1) % 1 * W; y = q.y * H; al = dust * tw * .55 * q.z; sz *= q.z; }
    g.globalAlpha = al * .22; g.fillStyle = "#f1c86f"; g.beginPath(); g.arc(x, y, sz * 3.2, 0, 6.29); g.fill();
    g.globalAlpha = al; g.fillStyle = "#fff1cf"; g.beginPath(); g.arc(x, y, sz, 0, 6.29); g.fill();
  }
  if (M.wi >= 0) {
    const w = WTH[M.wi], v = M.vel = (M.vel || 0) * .86 + clamp((M.flow - (M.fl0 || 0)) * (M.wi === M.wl0 ? 1 : 0), -.05, .05) * .14 * 60 / Math.max(8, dt), n = Math.round(w.n * (W < 760 ? .55 : 1)); M.fl0 = M.flow; M.wl0 = M.wi;
    const al0 = k(.33, .36), rush = v * dt * .02;
    gF.fillStyle = gF.strokeStyle = w.c; gF.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const q = M.wx[i], z = q.z; q.x += w.vx * dt * z + (w.wob ? Math.sin(now / 1700 + q.ph) * .00003 * dt : 0) + (q.x - .5) * rush * z; q.y += w.vy * dt * z + (q.y - .5) * rush * z;
      if (q.x < -.05 || q.x > 1.05 || q.y < -.06 || q.y > 1.06) { if (Math.abs(rush) > .004) { q.x = .35 + Math.random() * .3; q.y = .35 + Math.random() * .3; } else { q.x = Math.random(); q.y = w.vy > 0 ? -.05 : 1.05; } }
      const x = q.x * W, y = q.y * H, r = w.s * z * (.7 + .3 * Math.sin(now / 700 + q.ph));
      gF.globalAlpha = al0 * Math.min(.95, .3 + z * .42);
      if (w.rain) { gF.lineWidth = z * 1.1; gF.globalAlpha *= .5; gF.beginPath(); gF.moveTo(x, y); gF.lineTo(x + 3.5 * z, y - 30 * z); gF.stroke(); }
      else if (w.star) { gF.beginPath(); for (let a = 0; a < 8; a++) { const rr = a % 2 ? r * .5 : r * 2.2, an = a * Math.PI / 4; gF.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } gF.fill(); }
      else { gF.beginPath(); gF.arc(x, y, r, 0, 6.29); gF.fill(); }
    }
  }
  gB.globalAlpha = 1; gF.globalAlpha = 1;
}
const pages=[["Copertina",0],["Prologo",.086],["Il pop-up",.157],...CH.slice(1).map(([name,v])=>[name,v+.034]),["Invito",.993]];
function pageIndex(p){return pages.reduce((best,row,i)=>Math.abs(p-row[1])<Math.abs(p-pages[best][1])?i:best,0)}
function turn(dir){
 if(!MB||RM())return;
 const idx=pageIndex(mbP().p);
 mbGo(pages[Math.max(0,Math.min(pages.length-1,idx+dir))][1]);
}
document.addEventListener("keydown",e=>{
 if(!MB||RM()||!mbP().vis||!ov.hidden||menu.classList.contains("open")||!document.getElementById("setp").hidden||e.target.closest("input,textarea,select")||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turn(e.key==="ArrowLeft"?-1:1)}
});
function mbGo(f) { if (!MB) return; const r = MB.box.getBoundingClientRect(), span = r.height - innerHeight; scrollTo({ top: scrollY + r.top + span * f, behavior: RM() ? "auto" : "smooth" }); }

/* ---------- introduzione cinematografica di ogni storia ----------
   Un solo componente (playIntro) e una configurazione per storia (INTRO).
   Ogni scena è fatta di strati (cielo, lontano, medio, vicino) disegnati in SVG 1600x900
   con il punto focale al centro: su schermi verticali il quadro occupa la parte alta
   e i testi scendono in basso, così niente si taglia o si sovrappone. */
const IR = seed => { let s = (seed % 2147483646) + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const n1 = v => Math.round(v * 10) / 10;
const R_ = (n, f) => Array.from({ length: n }, (_, j) => f(j)).join("");

/* --- cielo --- */
function lSky(o, P, u) {
  const r = IR(o.seed || 7), top = o.top || P.top, bot = o.bot || P.bot;
  let s = `<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".72" stop-color="${bot}"/><stop offset="1" stop-color="${o.hz || bot}"/></linearGradient><radialGradient id="${u}h"><stop offset="0" stop-color="${P.glow}" stop-opacity=".5"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient><radialGradient id="${u}w"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#${u}s)"/>`;
  if (o.stars) s += R_(o.stars, () => `<circle class="itw" cx="${n1(r() * 1600)}" cy="${n1(r() * 600)}" r="${n1(.6 + r() * 1.5)}" fill="#fff" opacity="${(.25 + r() * .6).toFixed(2)}" style="--d:${(r() * 5).toFixed(1)}s"/>`);
  if (o.sun) { const [x, y, R] = o.sun; s += `<circle cx="${x}" cy="${y}" r="${R * 6}" fill="url(#${u}h)"/><circle cx="${x}" cy="${y}" r="${R}" fill="${P.glow}" opacity=".85"/>`; }
  (o.moons || []).forEach(([x, y, R, col, cres]) => { s += `<circle cx="${x}" cy="${y}" r="${R * 4.5}" fill="url(#${u}w)" opacity=".5"/><circle cx="${x}" cy="${y}" r="${R}" fill="${col || "#f2ead6"}"/>${cres ? `<circle cx="${x + R * .42}" cy="${y - R * .2}" r="${R * .92}" fill="${top}"/>` : ""}`; });
  if (o.planet) { const [x, y, R] = o.planet; s += `<circle cx="${x}" cy="${y}" r="${R * 1.6}" fill="url(#${u}h)"/><circle cx="${x}" cy="${y}" r="${R}" fill="${P.far}"/><path d="M${x - R} ${y}a${R} ${R} 0 0 0 ${R * 2} 0" fill="#000" opacity=".35"/>${R_(4, j => `<path d="M${x - R * .96} ${y - R * .3 + j * R * .2}h${R * 1.92}" stroke="${P.glow}" stroke-opacity=".12" stroke-width="${R * .07}"/>`)}<ellipse cx="${x}" cy="${y}" rx="${R * 2.1}" ry="${R * .42}" fill="none" stroke="${P.glow}" stroke-opacity=".55" stroke-width="${R * .09}" transform="rotate(-14 ${x} ${y})"/>`; }
  if (o.clouds) s += R_(o.clouds, j => `<ellipse class="icl" cx="${n1(r() * 1600)}" cy="${n1(80 + r() * 380)}" rx="${n1(160 + r() * 260)}" ry="${n1(18 + r() * 34)}" fill="${o.cloud || "#fff"}" opacity="${(.04 + r() * .07).toFixed(2)}" style="--d:${(-r() * 40).toFixed(1)}s"/>`);
  if (o.storm) s += R_(7, j => `<ellipse cx="${j * 260 - 40}" cy="${60 + (j % 3) * 50}" rx="300" ry="90" fill="#000" opacity=".35"/>`) + `<path class="ibolt" d="M1180 0l-40 150 50 6-70 190 40 4-60 170" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`;
  return s;
}

/* alone all'orizzonte: stacca le sagome scure dal cielo */
const iHaze = (P, u) => `<defs><radialGradient id="${u}z"><stop offset="0" stop-color="${P.glow}" stop-opacity=".42"/><stop offset=".5" stop-color="${P.glow}" stop-opacity=".14"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient></defs><ellipse cx="800" cy="640" rx="1050" ry="430" fill="url(#${u}z)"/>`;
/* --- lontano: montagne, colline, mare, città, dune, nuvole, foresta --- */
function lFar(k, o, P, u) {
  const r = IR(o.seed || 3), y = o.y || 640, col = o.col || P.far;
  if (k === "mountains") {
    const range = (yb, amp, c, snow, seed) => { const q = IR(seed); let x = -40, lx = -40, ly = yb, d = `M-40 900L-40 ${yb}`, caps = ""; while (x < 1660) { const w = 170 + q() * 240, h = amp * (.5 + q() * .5), px = x + w / 2, py = yb - h; const ex = x + w, ey = yb - q() * amp * .2, on = (tx, ty, f) => n1(px + (tx - px) * f) + " " + n1(py + (ty - py) * f); d += `L${n1(px)} ${n1(py)}L${n1(ex)} ${n1(ey)}`; if (snow) caps += `<path d="M${n1(px)} ${n1(py)}L${on(lx, ly, .27)}L${n1(px - w * .06)} ${n1(py + h * .21)}L${n1(px - w * .01)} ${n1(py + h * .27)}L${n1(px + w * .05)} ${n1(py + h * .2)}L${on(ex, ey, .27)}Z" fill="${snow}"/>`; x = ex; lx = ex; ly = ey; } return `<path d="${d}L1660 900Z" fill="${c}"/>${caps}`; };
    return range(y - 60, o.amp || 300, o.back || col, o.snow && o.snowB, (o.seed || 3) + 9) + range(y, (o.amp || 300) * .7, col, o.snow, o.seed || 3);
  }
  if (k === "volcano") return `<path d="M200 900L640 ${y - 330}h300l440 ${330 + 900 - y}Z" fill="${col}"/><path d="M640 ${y - 330}q150 30 300 0" fill="none" stroke="${P.glow}" stroke-width="5" opacity=".8"/>${R_(5, j => `<circle class="ismk" cx="${790 + (j - 2) * 40}" cy="${y - 380 - j * 46}" r="${60 + j * 22}" fill="#3a302c" opacity=".55" style="--d:${j * -1.4}s"/>`)}<circle cx="790" cy="${y - 330}" r="160" fill="url(#${u}fh)"/>`;
  if (k === "hills") return `<path d="M-40 900V${y}Q200 ${y - 90} 460 ${y - 30}T980 ${y - 50}T1660 ${y - 20}V900Z" fill="${o.back || col}" opacity=".75"/><path d="M-40 900V${y + 40}Q300 ${y - 30} 700 ${y + 20}T1660 ${y}V900Z" fill="${col}"/>`;
  if (k === "sea") return `<rect y="${y}" width="1600" height="${900 - y}" fill="${col}"/>${R_(16, j => `<path class="ishm" d="M${n1(r() * 1500)} ${n1(y + 12 + j * 14)}h${n1(40 + r() * 120)}" stroke="${P.glow}" stroke-opacity="${(.12 + r() * .2).toFixed(2)}" stroke-width="2" style="--d:${(-r() * 6).toFixed(1)}s"/>`)}`;
  if (k === "dunes") return `<path d="M-40 900V${y - 20}Q300 ${y - 110} 620 ${y - 40}T1200 ${y - 60}T1660 ${y - 30}V900Z" fill="${o.back || col}" opacity=".7"/>${o.pyr ? `<path d="M520 ${y - 20}L700 ${y - 250}L880 ${y - 20}Z" fill="${col}"/><path d="M700 ${y - 250}L880 ${y - 20}H760Z" fill="#000" opacity=".18"/><path d="M900 ${y}L1010 ${y - 150}L1120 ${y}Z" fill="${col}"/>` : ""}<path d="M-40 900V${y + 30}Q400 ${y - 40} 900 ${y + 20}T1660 ${y + 10}V900Z" fill="${col}"/>`;
  if (k === "clouds") return R_(9, j => `<ellipse class="icl" cx="${j * 200 - 20}" cy="${y + (j % 2) * 30}" rx="${200 + (j % 3) * 60}" ry="${60 + (j % 2) * 24}" fill="${col}" opacity=".9" style="--d:${-j * 3}s"/>`);
  if (k === "city") { let s = "", x = -20; while (x < 1620) { const w = 40 + r() * 90, h = (o.h || 160) * (.4 + r() * .9); s += `<rect x="${n1(x)}" y="${n1(y - h)}" width="${n1(w)}" height="${n1(h + 900 - y)}" fill="${col}"/>`; if (o.dome && x > 1000 && x < 1120) s += `<path d="M${n1(x)} ${n1(y - h)}a${n1(w / 2)} ${n1(w / 2)} 0 0 1 ${n1(w)} 0Z" fill="${col}"/>`; if (o.lit) s += R_(Math.floor(h / 40), j => r() < .35 ? `<rect class="iwin" x="${n1(x + 8 + r() * (w - 20))}" y="${n1(y - h + 14 + j * 36)}" width="6" height="9" fill="${P.win}" style="--d:${(r() * 6).toFixed(1)}s"/>` : ""); x += w + 4; } return s; }
  if (k === "forest") { let s = ""; for (let x = -30; x < 1640; x += 26 + r() * 30) { const h = 120 + r() * 140; s += `<path d="M${n1(x)} ${y + 20}L${n1(x + 22)} ${n1(y - h)}L${n1(x + 44)} ${y + 20}Z" fill="${col}"/>`; if (o.snow) s += `<path d="M${n1(x + 22)} ${n1(y - h)}l-5 ${n1(h * .16)}h10Z" fill="${o.snow}" opacity=".45"/>`; } return s + `<rect y="${y + 10}" width="1600" height="${890 - y}" fill="${col}"/>`; }
  return "";
}

/* --- elementi ricorrenti --- */
const iWin = (x, y, w, h, P, arch, d) => arch ? `<path class="iwin" d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}Z" fill="${P.win}" style="--d:${d || 0}s"/>` : `<rect class="iwin" x="${x}" y="${y}" width="${w}" height="${h}" fill="${P.win}" style="--d:${d || 0}s"/>`;
const iPine = (x, y, h, col, snow) => `<path d="M${x} ${y}l${-h * .28} 0 ${h * .2}-${h * .32}h${-h * .1}l${h * .18}-${h * .3}h${-h * .08}L${x} ${y - h}l${h * .18} ${h * .32}h${-h * .08}l${h * .18} ${h * .3}h${-h * .1}l${h * .2} ${h * .32}Z" fill="${col}"/>${snow ? `<path d="M${x} ${y - h}l${h * .1} ${h * .18}h${-h * .2}Z" fill="${snow}"/>` : ""}<rect x="${x - 5}" y="${y}" width="10" height="${h * .12}" fill="${col}"/>`;
const iPalm = (x, y, h, col) => `<path d="M${x} ${y}q${h * .08}-${h * .5} ${-h * .04}-${h}" stroke="${col}" stroke-width="${h * .05}" fill="none"/>${R_(6, j => { const a = -2.6 + j * .45, ex = x - h * .04 + Math.cos(a) * h * .42, ey = y - h + Math.sin(a) * h * .42 + h * .12; return `<path d="M${n1(x - h * .04)} ${y - h}Q${n1((x - h * .04 + ex) / 2)} ${n1(y - h - h * .16)} ${n1(ex)} ${n1(ey)}" stroke="${col}" stroke-width="${n1(h * .035)}" fill="none" stroke-linecap="round"/>`; })}`;
const iTree = (x, y, h, col) => `<path d="M${x - 5} ${y}V${y - h * .5}h10V${y}Z" fill="${col}"/><ellipse cx="${x}" cy="${y - h * .66}" rx="${h * .34}" ry="${h * .3}" fill="${col}"/><ellipse cx="${x - h * .2}" cy="${y - h * .52}" rx="${h * .2}" ry="${h * .17}" fill="${col}"/><ellipse cx="${x + h * .22}" cy="${y - h * .55}" rx="${h * .2}" ry="${h * .17}" fill="${col}"/>`;
const iDead = (x, y, h, col) => `<path d="M${x} ${y}V${y - h}M${x} ${y - h * .5}l${-h * .3}-${h * .28}M${x} ${y - h * .7}l${h * .26}-${h * .24}M${x - h * .18} ${y - h * .64}l-${h * .1}-${h * .2}M${x} ${y - h}l${-h * .12}-${h * .14}" stroke="${col}" stroke-width="${h * .04}" fill="none" stroke-linecap="round"/>`;
const iLamp = (x, y, h, P) => `<path d="M${x} ${y}V${y - h}" stroke="${P.near}" stroke-width="6"/><circle cx="${x}" cy="${y - h - 10}" r="40" fill="${P.glow}" opacity=".16"/><rect x="${x - 10}" y="${y - h - 22}" width="20" height="24" rx="3" fill="${P.win}"/>`;

/* --- medio: i luoghi della storia --- */
const MIDS = {
  castle(o, P) {
    const b = o.y || 690, col = o.col || P.mid, T = o.towers || [[-300, 70, 250, 1], [-160, 96, 360, 1], [0, 150, 450, 1], [150, 96, 330, 0], [290, 70, 240, 1]], cx = 800 + (o.dx || 0);
    let s = o.cliff ? `<path d="M${cx - 520} 900Q${cx - 460} ${b + 20} ${cx - 360} ${b}H${cx + 380}Q${cx + 470} ${b + 40} ${cx + 560} 900Z" fill="${o.cliffCol || P.near}"/>` : "";
    s += `<rect x="${cx - 330}" y="${b - 150}" width="660" height="150" fill="${col}"/><path d="M${cx - 330} ${b - 150}${R_(22, j => `h15v-14h15v14`)}" fill="${col}"/>`;
    T.forEach(([dx, w, h, spire], j) => {
      const x = cx + dx, t = b - h;
      s += `<rect x="${x - w / 2}" y="${t}" width="${w}" height="${h}" fill="${col}"/>`;
      s += spire ? `<path d="M${x - w / 2 - 8} ${t}L${x} ${t - w * 1.35}L${x + w / 2 + 8} ${t}Z" fill="${col}"/>${o.snow ? `<path d="M${x} ${t - w * 1.35}l${w * .22} ${w * .4}h${-w * .44}Z" fill="${o.snow}"/>` : ""}${o.flags ? `<path d="M${x} ${t - w * 1.35}v-40l34 10-34 10" fill="${P.glow}" stroke="${P.glow}" stroke-width="2"/>` : ""}` : `<path d="M${x - w / 2 - 6} ${t}${R_(Math.floor((w + 12) / 18), () => `h9v-12h9v12`)}V${t + 4}H${x - w / 2 - 6}Z" fill="${col}"/>`;
      s += R_(Math.max(1, Math.floor(h / 110)), k => iWin(x - 6, t + 40 + k * 90, 12, 26, P, 1, (j + k) * .7));
    });
    if (o.gate !== 0) s += `<path d="M${cx - 34} ${b}V${b - 60}a34 34 0 0 1 68 0V${b}Z" fill="${P.win}" opacity=".85"/>`;
    s += R_(8, j => iWin(cx - 300 + j * 80, b - 110, 14, 24, P, 1, j * .4));
    return o.k ? `<g transform="translate(${cx} ${b}) scale(${o.k}) translate(${-cx} ${-b})">${s}</g>` : s;
  },
  palace(o, P) {
    const b = o.y || 700, col = o.col || P.mid, w = o.w || 760, fl = o.fl || 3, cx = 800, x0 = cx - w / 2, fh = o.fh || 92, H = fl * fh + 40;
    let s = `<rect x="${x0}" y="${b - H}" width="${w}" height="${H}" fill="${col}"/>`;
    if (o.v === "villa") s += `<path d="M${cx - 170} ${b - H}L${cx} ${b - H - 90}L${cx + 170} ${b - H}Z" fill="${col}"/><rect x="${x0 - 20}" y="${b - H - 14}" width="${w + 40}" height="14" fill="${col}"/>`;
    if (o.v === "palazzo") s += `<path d="M${x0} ${b - H}${R_(Math.floor(w / 30), () => "l10-16l10 16h10")}V${b - H}Z" fill="${col}"/>`;
    if (o.v === "masseria") s += `<path d="M${cx + w / 2 - 110} ${b - H}l55-90 55 90Z" fill="${col}"/><path d="M${x0 + 40} ${b - H}l40-70 40 70Z" fill="${col}"/>`;
    if (o.v === "hotel") s += `<rect x="${x0 + 30}" y="${b - H - 26}" width="${w - 60}" height="26" fill="${col}"/>`;
    const per = Math.floor(w / 70);
    for (let f = 0; f < fl; f++) for (let k = 0; k < per; k++) { const x = x0 + 26 + k * ((w - 52) / per) + ((w - 52) / per - 22) / 2, y = b - H + 40 + f * fh; s += (o.v === "palazzo" ? `<path class="iwin" d="M${n1(x)} ${y + 46}V${y + 14}l11-14 11 14V${y + 46}Z" fill="${P.win}" style="--d:${(f + k) * .5}s"/>` : iWin(n1(x), y, 22, o.v === "hotel" ? 46 : 40, P, o.v !== "villa" && o.v !== "masseria", (f * per + k) * .37)); }
    if (o.v === "masseria") s += `<path d="M${cx - 50} ${b}V${b - 70}a50 50 0 0 1 100 0V${b}Z" fill="${P.win}" opacity=".7"/>`;
    if (o.lights) s += `<path d="M${x0 - 160} ${b - H - 10}Q${cx} ${b - H + 90} ${x0 + w + 160} ${b - H - 10}" stroke="${P.near}" stroke-width="2" fill="none"/>${R_(18, j => { const t = j / 17, x = (1 - t) * (1 - t) * (x0 - 160) + 2 * t * (1 - t) * cx + t * t * (x0 + w + 160), y = (1 - t) * (1 - t) * (b - H - 10) + 2 * t * (1 - t) * (b - H + 90) + t * t * (b - H - 10); return `<circle class="ibulb" cx="${n1(x)}" cy="${n1(y + 6)}" r="5" fill="${P.win}" style="--d:${(j * .23).toFixed(2)}s"/>`; })}`;
    return s;
  },
  temple(o, P) {
    const b = o.y || 700, col = o.col || P.mid, n = o.n || 8, w = o.w || 700, cx = 800, x0 = cx - w / 2, h = o.h || 300;
    return `<rect x="${x0 - 30}" y="${b - 30}" width="${w + 60}" height="30" fill="${col}"/><rect x="${x0 - 15}" y="${b - 50}" width="${w + 30}" height="20" fill="${col}"/>${R_(n, j => `<rect x="${n1(x0 + j * (w - 40) / (n - 1))}" y="${b - 50 - h}" width="40" height="${h}" fill="${col}"/>`)}<rect x="${x0 - 15}" y="${b - 80 - h}" width="${w + 30}" height="30" fill="${col}"/><path d="M${x0 - 30} ${b - 80 - h}L${cx} ${b - 200 - h}L${x0 + w + 30} ${b - 80 - h}Z" fill="${col}"/><circle cx="${cx}" cy="${b - 130 - h}" r="18" fill="${P.win}" opacity=".7"/>${R_(n - 1, j => `<rect class="iwin" x="${n1(x0 + 52 + j * (w - 40) / (n - 1))}" y="${b - 50 - h * .55}" width="${n1((w - 40) / (n - 1) - 24)}" height="${h * .55}" fill="${P.win}" opacity=".35" style="--d:${j * .6}s"/>`)}`;
  },
  dome(o, P) {
    const b = o.y || 700, col = o.col || P.mid, cx = 760;
    return `<rect x="${cx - 260}" y="${b - 170}" width="520" height="170" fill="${col}"/><rect x="${cx - 170}" y="${b - 260}" width="340" height="90" fill="${col}"/><path d="M${cx - 160} ${b - 260}Q${cx - 150} ${b - 470} ${cx} ${b - 500}Q${cx + 150} ${b - 470} ${cx + 160} ${b - 260}Z" fill="${col}"/>${R_(4, j => `<path d="M${cx - 120 + j * 80} ${b - 262}Q${cx - 60 + j * 40} ${b - 440} ${cx} ${b - 496}" stroke="${P.glow}" stroke-opacity=".22" stroke-width="3" fill="none"/>`)}<rect x="${cx - 22}" y="${b - 560}" width="44" height="64" fill="${col}"/><path d="M${cx - 26} ${b - 560}L${cx} ${b - 600}L${cx + 26} ${b - 560}Z" fill="${col}"/><rect x="${cx + 330}" y="${b - 470}" width="80" height="470" fill="${col}"/><path d="M${cx + 324} ${b - 470}h92l-46-60Z" fill="${col}"/>${R_(3, j => iWin(cx + 356, b - 420 + j * 110, 28, 50, P, 1, j))}${R_(6, j => iWin(cx - 230 + j * 86, b - 120, 24, 56, P, 1, j * .5))}`;
  },
  cabin(o, P) {
    const b = o.y || 720, col = o.col || P.mid, cx = 800;
    return `<path d="M${cx - 260} ${b}V${b - 150}L${cx} ${b - 370}L${cx + 260} ${b - 150}V${b}Z" fill="${col}"/><path d="M${cx - 300} ${b - 140}L${cx} ${b - 400}L${cx + 300} ${b - 140}" stroke="${o.snow || "#e8f0fa"}" stroke-width="22" fill="none" stroke-linejoin="round"/><rect x="${cx + 120}" y="${b - 360}" width="40" height="110" fill="${col}"/>${R_(4, j => `<circle class="ismk" cx="${cx + 140 + j * 18}" cy="${b - 390 - j * 50}" r="${22 + j * 12}" fill="#c9d3e6" opacity=".18" style="--d:${j * -1.2}s"/>`)}${iWin(cx - 180, b - 130, 80, 70, P, 0, .3)}${iWin(cx + 100, b - 130, 80, 70, P, 0, 1.1)}<path d="M${cx - 40} ${b}V${b - 120}h80V${b}Z" fill="${P.win}" opacity=".9"/>${iWin(cx - 30, b - 260, 60, 60, P, 1, .7)}`;
  },
  ship(o, P) {
    const b = o.y || 690, col = o.col || P.mid, cx = 820;
    return `<path d="M${cx - 330} ${b - 90}H${cx + 360}L${cx + 280} ${b}H${cx - 260}Z" fill="${col}"/><rect x="${cx + 200}" y="${b - 150}" width="140" height="60" fill="${col}"/>${R_(3, j => `<path d="M${cx - 180 + j * 190} ${b - 90}V${b - 470 + j * 40}" stroke="${col}" stroke-width="12"/><path d="M${cx - 290 + j * 190} ${b - 420 + j * 40}Q${cx - 180 + j * 190} ${b - 380 + j * 40} ${cx - 70 + j * 190} ${b - 420 + j * 40}V${b - 170}Q${cx - 180 + j * 190} ${b - 140} ${cx - 290 + j * 190} ${b - 170}Z" fill="${col}" opacity=".9"/>`)}${R_(6, j => iWin(cx - 280 + j * 100, b - 70, 18, 18, P, 0, j * .6))}${o.tavern ? `<rect x="80" y="${b - 260}" width="300" height="260" fill="${col}"/><path d="M60 ${b - 260}L230 ${b - 380}L400 ${b - 260}Z" fill="${col}"/>${iWin(130, b - 200, 60, 70, P, 0, .4)}${iWin(260, b - 200, 60, 70, P, 0, 1.3)}` : ""}`;
  },
  boat(o, P) {
    const b = o.y || 700, col = o.col || P.mid, cx = 800;
    return `<path d="M${cx - 420} ${b - 60}H${cx + 420}Q${cx + 400} ${b} ${cx + 330} ${b}H${cx - 340}Q${cx - 410} ${b} ${cx - 420} ${b - 60}Z" fill="${col}"/><rect x="${cx - 300}" y="${b - 140}" width="560" height="80" fill="${col}"/><rect x="${cx - 320}" y="${b - 152}" width="600" height="12" fill="${col}"/><path d="M${cx + 120} ${b - 152}V${b - 520}" stroke="${col}" stroke-width="10"/><path d="M${cx + 120} ${b - 510}Q${cx - 120} ${b - 330} ${cx - 220} ${b - 170}L${cx + 120} ${b - 190}Z" fill="${col}" opacity=".85"/>${R_(9, j => iWin(cx - 280 + j * 60, b - 120, 26, 34, P, 1, j * .4))}${R_(10, j => `<circle class="ibulb" cx="${cx - 300 + j * 62}" cy="${b - 160}" r="5" fill="${P.win}" style="--d:${j * .3}s"/>`)}`;
  },
  saloon(o, P) {
    const b = o.y || 720, col = o.col || P.mid, cx = 800;
    return `<rect x="${cx - 280}" y="${b - 330}" width="560" height="330" fill="${col}"/><rect x="${cx - 300}" y="${b - 400}" width="600" height="80" fill="${col}"/><rect x="${cx - 200}" y="${b - 388}" width="400" height="54" fill="none" stroke="${P.glow}" stroke-opacity=".5" stroke-width="3"/><rect x="${cx - 320}" y="${b - 170}" width="640" height="14" fill="${col}"/>${R_(6, j => `<rect x="${cx - 310 + j * 122}" y="${b - 156}" width="10" height="156" fill="${col}"/>`)}${R_(4, j => iWin(cx - 240 + j * 130, b - 300, 60, 90, P, 0, j * .5))}<path d="M${cx - 50} ${b}V${b - 120}h100V${b}Z" fill="${P.win}" opacity=".85"/><rect x="${cx + 420}" y="${b - 420}" width="120" height="110" rx="10" fill="${col}"/>${R_(4, j => `<path d="M${cx + 430 + j * 34} ${b - 310}V${b}" stroke="${col}" stroke-width="8"/>`)}<path d="M${cx - 520} ${b}V${b - 170}M${cx - 520} ${b - 90}h-40v-60M${cx - 520} ${b - 120}h40v-40" stroke="${col}" stroke-width="26" stroke-linecap="round" fill="none"/>`;
  },
  wall(o, P) {
    const b = o.y || 720, col = o.col || P.mid;
    return `<rect x="-20" y="${b - 150}" width="1640" height="150" fill="${col}"/><path d="M-20 ${b - 162}h1640" stroke="${col}" stroke-width="5" stroke-dasharray="14 8"/><rect x="900" y="${b - 470}" width="80" height="320" fill="${col}"/><rect x="860" y="${b - 540}" width="160" height="80" fill="${col}"/>${iWin(880, b - 520, 120, 36, P, 0, .2)}<path class="ibeam" d="M940 ${b - 500}L420 ${b - 120}L560 ${b - 60}Z" fill="${P.win}" opacity=".16"/><rect x="200" y="${b - 380}" width="420" height="230" fill="${col}" opacity=".85"/>${R_(5, j => iWin(230 + j * 80, b - 330, 34, 50, P, 0, j * .8))}`;
  },
  tent(o, P) {
    const b = o.y || 720, col = o.col || P.mid, cx = 800;
    return `<path d="M${cx - 360} ${b}V${b - 160}Q${cx - 200} ${b - 260} ${cx} ${b - 440}Q${cx + 200} ${b - 260} ${cx + 360} ${b - 160}V${b}Z" fill="${col}"/>${R_(6, j => `<path d="M${cx} ${b - 440}Q${cx - 300 + j * 120 + 40} ${b - 240} ${cx - 300 + j * 120 + 60} ${b}" stroke="${P.glow}" stroke-opacity=".28" stroke-width="22" fill="none"/>`)}<path d="M${cx} ${b - 440}V${b - 520}l60 18-60 18" stroke="${col}" stroke-width="5" fill="${P.glow}"/><path d="M${cx - 70} ${b}V${b - 120}a70 70 0 0 1 140 0V${b}Z" fill="${P.win}" opacity=".8"/>${R_(22, j => { const t = j / 21, x = cx - 360 + t * 720, y = b - 160 - Math.sin(t * Math.PI) * 60; return `<circle class="ibulb" cx="${n1(x)}" cy="${n1(y)}" r="5" fill="${P.win}" style="--d:${(j * .17).toFixed(2)}s"/>`; })}`;
  },
  station(o, P) {
    const b = o.y || 560, col = o.col || P.mid, cx = 800;
    return `<circle cx="${cx}" cy="${b}" r="120" fill="none" stroke="${col}" stroke-width="26"/><circle cx="${cx}" cy="${b}" r="44" fill="${col}"/>${R_(4, j => { const a = j * Math.PI / 2 + .4; return `<path d="M${cx} ${b}L${n1(cx + Math.cos(a) * 120)} ${n1(b + Math.sin(a) * 120)}" stroke="${col}" stroke-width="12"/>`; })}<rect x="${cx - 420}" y="${b - 20}" width="300" height="40" fill="${col}"/><rect x="${cx + 120}" y="${b - 20}" width="300" height="40" fill="${col}"/>${R_(6, j => `<rect x="${cx - 410 + j * 50 + (j > 2 ? 530 : 0)}" y="${b - 90}" width="36" height="180" fill="${P.far}" stroke="${col}" stroke-width="4"/>`)}${R_(10, j => { const a = j * Math.PI / 5; return `<circle class="ibulb" cx="${n1(cx + Math.cos(a) * 120)}" cy="${n1(b + Math.sin(a) * 120)}" r="5" fill="${P.win}" style="--d:${j * .3}s"/>`; })}`;
  },
  skyline(o, P) {
    const b = o.y || 740, col = o.col || P.mid, r = IR(5);
    let s = "";
    [[-520, 120, 380], [-380, 140, 470], [-210, 110, 340], [0, 150, 620], [190, 120, 430], [340, 140, 520], [500, 110, 360]].forEach(([dx, w, h]) => {
      const x = 800 + dx - w / 2; s += `<rect x="${x}" y="${b - h}" width="${w}" height="${h}" fill="${col}"/>`;
      for (let yy = b - h + 20; yy < b - 20; yy += 26) for (let xx = x + 12; xx < x + w - 12; xx += 22) if (r() < .32) s += `<rect class="iwin" x="${xx}" y="${yy}" width="10" height="12" fill="${P.win}" style="--d:${(r() * 8).toFixed(1)}s"/>`;
    });
    return s + `<path d="M800 ${b - 620}V${b - 760}" stroke="${col}" stroke-width="8"/><circle class="ibulb" cx="800" cy="${b - 764}" r="7" fill="${P.glow}"/>`;
  },
  street(o, P) {
    const b = o.y || 740, col = o.col || P.mid;
    return `<rect x="60" y="${b - 420}" width="520" height="420" fill="${col}"/><rect x="1020" y="${b - 460}" width="520" height="460" fill="${col}"/><path d="M580 ${b - 330}Q800 ${b - 470} 1020 ${b - 330}V${b - 300}Q800 ${b - 430} 580 ${b - 300}Z" fill="${col}"/>${R_(3, j => iWin(120 + j * 150, b - 360, 60, 90, P, 1, j * .5))}${R_(3, j => iWin(1080 + j * 150, b - 400, 60, 90, P, 1, j * .5 + .3))}${iWin(180, b - 180, 240, 140, P, 0, .9)}${iWin(1140, b - 190, 260, 150, P, 0, 1.6)}<path d="M100 ${b - 240}Q800 ${b - 120} 1500 ${b - 260}" stroke="${col}" stroke-width="2" fill="none"/>${R_(24, j => { const t = j / 23, x = 100 + t * 1400, y = (1 - t) * (1 - t) * (b - 240) + 2 * t * (1 - t) * (b - 120) + t * t * (b - 260); return `<circle class="ibulb" cx="${n1(x)}" cy="${n1(y + 6)}" r="6" fill="${P.win}" style="--d:${(j * .21).toFixed(2)}s"/>`; })}${R_(3, j => `<path d="M${650 + j * 130} ${b}v-60h-30h60M${650 + j * 130} ${b - 60}" stroke="${col}" stroke-width="8" fill="none"/>`)}`;
  },
  disco(o, P) {
    const b = o.y || 720, col = o.col || P.mid, cx = 800;
    return `<path class="ibeam b1" d="M${cx - 120} ${b - 240}L${cx - 520} 0H${cx - 380}Z" fill="${P.glow}" opacity=".14"/><path class="ibeam b2" d="M${cx + 120} ${b - 240}L${cx + 520} 0H${cx + 380}Z" fill="${P.win}" opacity=".14"/><path d="M${cx - 380} ${b}V${b - 200}Q${cx} ${b - 330} ${cx + 380} ${b - 200}V${b}Z" fill="${col}"/><circle cx="${cx}" cy="${b - 300}" r="70" fill="${col}"/><circle cx="${cx}" cy="${b - 300}" r="52" fill="none" stroke="${P.glow}" stroke-width="6" opacity=".7"/>${R_(5, j => iWin(cx - 300 + j * 140, b - 150, 80, 60, P, 0, j * .3))}${iPalm(cx - 520, b, 300, col)}${iPalm(cx + 540, b, 260, col)}`;
  },
  theatre(o, P) {
    const b = o.y || 720, col = o.col || P.mid, cx = 800;
    return `<rect x="${cx - 360}" y="${b - 340}" width="720" height="340" fill="${col}"/><path d="M${cx - 390} ${b - 340}L${cx} ${b - 470}L${cx + 390} ${b - 340}Z" fill="${col}"/>${R_(6, j => `<rect x="${cx - 320 + j * 124}" y="${b - 330}" width="30" height="300" fill="${P.far}" opacity=".5"/>`)}${R_(5, j => iWin(cx - 280 + j * 124, b - 200, 70, 150, P, 1, j * .4))}${iLamp(cx - 470, b, 220, P)}${iLamp(cx + 470, b, 220, P)}`;
  },
  /* interni */
  stage(o, P) {
    const col = o.col || P.mid, cur = o.cur || P.glow2 || "#5a1216";
    let s = `<rect x="0" y="0" width="1600" height="900" fill="${P.far}"/><path d="M220 780H1380L1500 900H100Z" fill="${col}"/>${R_(8, j => `<path d="M${280 + j * 150} 780L${180 + j * 175} 900" stroke="${P.near}" stroke-width="3"/>`)}`;
    s += `<path d="M0 0H1600V90H0Z" fill="${cur}"/>${R_(16, j => `<path d="M${j * 100} 90q50 40 100 0" fill="${cur}"/>`)}`;
    s += `<path class="icur l" d="M0 0H330Q300 400 360 780H0Z" fill="${cur}"/><path class="icur r" d="M1600 0H1270Q1300 400 1240 780H1600Z" fill="${cur}"/>${R_(5, j => `<path d="M${40 + j * 60} 0Q${20 + j * 62} 400 ${40 + j * 64} 780" stroke="#000" stroke-opacity=".22" stroke-width="5" fill="none"/><path d="M${1560 - j * 60} 0Q${1580 - j * 62} 400 ${1560 - j * 64} 780" stroke="#000" stroke-opacity=".22" stroke-width="5" fill="none"/>`)}`;
    if (o.lectern !== 0) s += `<ellipse cx="800" cy="782" rx="230" ry="26" fill="${P.win}" opacity=".18"/><path d="M770 780V600h60v180Z" fill="${col}" stroke="${P.glow}" stroke-opacity=".5" stroke-width="2"/><path d="M700 600l40-56h120l40 56Z" fill="${col}" stroke="${P.glow}" stroke-opacity=".7" stroke-width="2"/><path d="M748 552l52-14 52 14" stroke="#efe4c8" stroke-width="6" fill="none"/><circle cx="800" cy="560" r="90" fill="${P.win}" opacity=".12"/>`;
    if (o.seats) s += R_(3, rr => R_(17, j => `<path d="M${j * 100 - 30 + rr * 40} ${900 - rr * 34}v-40q0-18 22-18h40q22 0 22 18v40" fill="#050303" opacity="${1 - rr * .2}"/>`));
    if (o.box) s += `<path d="M1060 250h170v200h-170Z" fill="${col}" stroke="${P.glow}" stroke-opacity=".6" stroke-width="4"/><path d="M1050 450h190" stroke="${P.glow}" stroke-width="8"/><rect class="ibox" x="1078" y="270" width="134" height="160" fill="${P.win}" opacity=".55"/><path d="M1120 430v-52a25 25 0 0 1 50 0v52Z" fill="#000" opacity=".6"/>`;
    return s;
  },
  hall(o, P) {
    const col = o.col || P.mid, r = IR(o.seed || 4);
    let s = `<rect x="0" y="0" width="1600" height="900" fill="${P.far}"/>`;
    s += R_(5, j => { const x = 190 + j * 280; return `<path d="M${x} 640V230a110 110 0 0 1 220 0V640Z" fill="${o.winCol || P.top}" opacity=".9"/>${o.stained ? `<path d="M${x + 110} 120V640M${x} 380H${x + 220}" stroke="${col}" stroke-width="6"/>` : ""}`; });
    s += R_(6, j => `<rect x="${110 + j * 280}" y="60" width="60" height="640" fill="${col}"/>`) + `<path d="M0 0H1600V80H0Z" fill="${col}"/><path d="M0 640H1600V900H0Z" fill="${col}"/>${R_(9, j => `<path d="M800 640L${-400 + j * 300} 900" stroke="${P.near}" stroke-width="2"/>`)}`;
    if (o.banners) s += R_(4, j => `<path class="iban" d="M${300 + j * 280} 80v230l30-26 30 26V80Z" fill="${j % 2 ? P.glow : (P.glow2 || P.glow)}" opacity=".75" style="--d:${j * .7}s"/>`);
    if (o.torches) s += R_(6, j => `<path d="M${140 + j * 280} 420v-40" stroke="${P.near}" stroke-width="10"/><ellipse class="iflame" cx="${140 + j * 280}" cy="366" rx="11" ry="22" fill="${P.win}" style="--d:${j * .23}s"/><circle cx="${140 + j * 280}" cy="370" r="70" fill="${P.glow}" opacity=".12"/>`);
    if (o.tables) s += R_(4, j => `<path d="M${330 + j * 260} 900L${560 + j * 90} 660h40L${400 + j * 260} 900Z" fill="${P.near}"/>`);
    if (o.candles) s += R_(o.candles, j => { const x = n1(80 + r() * 1440), y = n1(110 + r() * 380), h = n1(18 + r() * 16); return `<g class="ibob" style="--d:${(-r() * 4).toFixed(1)}s"><rect x="${x - 4}" y="${y}" width="8" height="${h}" fill="#e9e2cf"/><ellipse cx="${x}" cy="${y - 7}" rx="4" ry="8" fill="${P.win}"/><circle cx="${x}" cy="${y - 7}" r="22" fill="${P.glow}" opacity=".18"/></g>`; });
    if (o.shelves) s += [[40, 0], [1220, 1]].map(([x0]) => `<rect x="${x0}" y="90" width="340" height="760" fill="${col}"/>${R_(6, rr => `<rect x="${x0 + 14}" y="${120 + rr * 120}" width="312" height="96" fill="${P.near}"/>${R_(13, k => `<rect x="${x0 + 18 + k * 23}" y="${130 + rr * 120 + (k % 3) * 6}" width="${18 + (k % 2) * 3}" height="${82 - (k % 3) * 6}" fill="${[P.glow, P.glow2 || P.glow, "#6b5a46", "#3c4a5c"][(k + rr) % 4]}" opacity=".55"/>`)}`)}`).join("");
    if (o.pedestal) s += `<path d="M740 700h120l-20-30v-110l20-20H740l20 20v110Z" fill="${P.near}"/><rect x="720" y="700" width="160" height="22" fill="${P.near}"/>`;
    return s;
  }
};

/* --- vicino: terreno e cornici --- */
function lNear(k, o, P) {
  const y = o.y || 780, col = o.col || P.near;
  let s = "";
  if (k === "ground") s = `<path d="M-20 900V${y}Q400 ${y - 30} 800 ${y}T1620 ${y - 10}V900Z" fill="${col}"/>`;
  if (k === "snow") s = `<path d="M-20 900V${y}Q400 ${y - 40} 800 ${y}T1620 ${y - 20}V900Z" fill="${o.snow || "#cfdcec"}"/><path d="M-20 900V${y + 50}Q600 ${y + 10} 1100 ${y + 60}T1620 ${y + 40}V900Z" fill="${o.shade || "#9fb3cf"}" opacity=".5"/>`;
  if (k === "water") s = `<rect y="${y}" width="1600" height="${900 - y}" fill="${col}"/>${R_(12, j => `<rect class="iref" x="${640 + (j % 4) * 80 - j * 6}" y="${y + 14 + j * 9}" width="${120 - j * 6}" height="3" fill="${P.win}" opacity="${(.4 - j * .025).toFixed(2)}" style="--d:${j * .3}s"/>`)}`;
  if (k === "sand") s = `<path d="M-20 900V${y}Q500 ${y - 20} 900 ${y + 10}T1620 ${y}V900Z" fill="${col}"/>`;
  if (k === "street") s = `<path d="M-20 900V${y}H1620V900Z" fill="${col}"/>${R_(8, j => `<path d="M${-200 + j * 260} 900L${560 + j * 70} ${y}" stroke="#000" stroke-opacity=".25" stroke-width="2"/>`)}`;
  if (k === "cliff") s = `<path d="M-20 900V${y - 60}L240 ${y - 20}L420 ${y + 40}L380 900Z" fill="${col}"/><path d="M1620 900V${y - 80}L1360 ${y - 30}L1200 ${y + 50}L1240 900Z" fill="${col}"/>`;
  const T = o.trees, H = o.th || 420;
  if (T === "pines") s += [80, 220, 1380, 1520].map((x, j) => iPine(x, y + 20, H * (j % 2 ? .8 : 1), col, o.snowT)).join("");
  if (T === "palms") s += iPalm(140, y + 10, H, col) + iPalm(1470, y + 10, H * .85, col);
  if (T === "cypress") s += [90, 190, 1420, 1520].map((x, j) => `<ellipse cx="${x}" cy="${y - H * .4}" rx="${H * .08}" ry="${H * .45}" fill="${col}"/>`).join("");
  if (T === "trees") s += iTree(130, y + 10, H, col) + iTree(1470, y + 10, H * .9, col);
  if (T === "dead") s += iDead(150, y + 10, H, col) + iDead(1460, y + 10, H * .85, col);
  if (o.lamps) s += iLamp(260, y, 300, P) + iLamp(1340, y, 300, P);
  return s;
}

/* --- oggetti narrativi delle scene speciali (disegnati, originali) --- */
const IOBJ = {
  ring: P => `<g class="iobj"><circle cx="800" cy="520" r="200" fill="url(#ISh)"/><path d="M740 700h120l-20-30v-110l20-20H740l20 20v110Z" fill="${P.near}"/><rect x="720" y="700" width="160" height="22" fill="${P.near}"/><g class="iring"><ellipse cx="800" cy="500" rx="46" ry="16" fill="none" stroke="${P.glow}" stroke-width="12"/><ellipse cx="800" cy="500" rx="46" ry="16" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>${R_(8, j => `<path class="irun" d="M${800 + Math.cos(j * .785) * 110} ${500 + Math.sin(j * .785) * 46}l6-10 6 10-6 10Z" fill="${P.glow}" style="--d:${j * .25}s"/>`)}</g>`,
  gem: P => `<g class="iobj"><circle cx="800" cy="500" r="220" fill="url(#ISh)"/><path d="M740 700h120l-20-30v-110l20-20H740l20 20v110Z" fill="${P.near}"/><rect x="720" y="700" width="160" height="22" fill="${P.near}"/><g class="igem"><path d="M800 410l50 60-50 70-50-70Z" fill="${P.glow}" opacity=".85"/><path d="M800 410l20 60-20 70-20-70Z" fill="#fff" opacity=".5"/></g></g>`,
  lantern: P => `<g class="iobj"><circle cx="800" cy="640" r="200" fill="url(#ISh)"/><path d="M800 760V560" stroke="${P.near}" stroke-width="10"/><rect x="772" y="590" width="56" height="70" rx="6" fill="${P.win}"/><path d="M766 590h68l-34-26Z" fill="${P.near}"/><path d="M800 560a20 20 0 0 1 0-30" stroke="${P.near}" stroke-width="6" fill="none"/></g>`,
  book: (P, pages) => `<g class="iobj ibook"><circle cx="800" cy="520" r="260" fill="url(#ISh)"/><path d="M800 640Q700 610 560 630V420Q700 400 800 430Z" fill="#efe4c8"/><path d="M800 640Q900 610 1040 630V420Q900 400 800 430Z" fill="#efe4c8"/>${R_(6, j => `<path d="M600 ${460 + j * 26}h160M840 ${460 + j * 26}h160" stroke="#6a5538" stroke-opacity=".5" stroke-width="3"/>`)}${R_(pages || 3, j => `<path class="ipg" d="M800 640Q900 610 1040 630V420Q900 400 800 430Z" fill="#e6d8b4" stroke="#b49a6a" style="--d:${(j * .9).toFixed(1)}s"/>`)}<g class="iglow"><path d="M800 640Q900 610 1040 630V420Q900 400 800 430Z" fill="${P.glow}" opacity=".25"/><text x="920" y="550" text-anchor="middle">XIII</text></g></g>`,
  codex: P => `<g class="iobj icodex"><circle cx="800" cy="520" r="280" fill="url(#ISh)"/><path d="M700 760h200l-30-40v-120H730v120Z" fill="${P.near}"/><g class="icov"><path d="M800 600Q700 580 600 596V430Q700 414 800 432Z" fill="#3a2a5c" stroke="${P.glow2 || P.glow}" stroke-width="3"/></g><path d="M800 600Q900 580 1000 596V430Q900 414 800 432Z" fill="#efe4c8"/>${R_(12, j => `<text class="ilet" x="${740 + (j * 37) % 140}" y="${520 - (j % 4) * 20}" style="--d:${(j * .18).toFixed(2)}s">${"ΛΣΦΨΩΞΔΘ"[j % 8]}</text>`)}</g>`,
  doors: P => `<g class="iobj idoors"><rect x="480" y="160" width="640" height="740" fill="${P.win}" opacity=".9"/><circle cx="800" cy="520" r="300" fill="#fff" opacity=".25"/><path class="dl" d="M480 900V360a320 320 0 0 1 320-200V900Z" fill="${P.near}" stroke="${P.glow}" stroke-opacity=".4" stroke-width="3"/><path class="dr" d="M1120 900V360a320 320 0 0 0-320-200V900Z" fill="${P.near}" stroke="${P.glow}" stroke-opacity=".4" stroke-width="3"/><path d="M440 900V360a360 360 0 0 1 720 0V900" fill="none" stroke="${P.mid}" stroke-width="60"/></g>`,
  stairs: P => `<g class="iobj">${R_(4, j => `<g class="ist" style="--d:${j * 1.1}s"><path d="M${120 + j * 380} ${760 - j * 120}l260-200v26l-260 200Z" fill="${P.near}"/>${R_(9, k => `<path d="M${n1(120 + j * 380 + k * 29)} ${n1(760 - j * 120 - k * 22)}h22" stroke="${P.glow}" stroke-opacity=".35" stroke-width="3"/>`)}</g>`)}${R_(6, j => `<g class="ifr" style="--d:${j * .6}s"><rect x="${150 + j * 230}" y="${120 + (j % 2) * 60}" width="110" height="140" fill="${P.mid}" stroke="${P.glow}" stroke-width="8"/><circle cx="${205 + j * 230}" cy="${175 + (j % 2) * 60}" r="22" fill="${P.near}"/><path d="M${175 + j * 230} ${250 + (j % 2) * 60}q30-40 60 0" fill="${P.near}"/></g>`)}</g>`,
  books: P => `<g class="iobj">${R_(9, j => `<g class="ifly" style="--d:${(-j * .9).toFixed(1)}s"><path d="M${420 + (j * 97) % 760} ${220 + (j * 71) % 300}l40-8v50l-40 8Z" fill="${["#efe4c8", P.glow, P.glow2 || P.glow][j % 3]}" opacity=".9"/><path d="M${420 + (j * 97) % 760} ${220 + (j * 71) % 300}l-40-8v50l40 8Z" fill="#d9caa4" opacity=".9"/></g>`)}</g>`,
  shadows: P => `<g class="iobj">${R_(5, j => `<g transform="translate(${300 + j * 230} 380)"><path class="ishd" d="M40 0a26 26 0 1 1 1 0ZM10 60h60l20 340H-10Z" fill="#000" opacity=".55" style="--d:${(j * .7).toFixed(1)}s"/></g>`)}${R_(5, j => `<g transform="translate(${330 + j * 230} 520) scale(.7)"><path d="M40 0a26 26 0 1 1 1 0ZM10 60h60l20 340H-10Z" fill="${P.near}" stroke="${P.glow}" stroke-opacity=".4"/></g>`)}</g>`,
  tendrils: P => `<g class="iobj itnds">${R_(10, j => { const L = j % 2, y = 520 + (j % 5) * 70; return `<path class="itnd" d="M${L ? -60 : 1660} ${y + 120}C${L ? 260 : 1340} ${y + 40} ${L ? 420 : 1180} ${y - 60 - (j % 3) * 40} ${L ? 700 : 900} ${510 + (j % 4) * 30}" stroke="#000" stroke-width="${14 - (j % 4) * 2}" fill="none" stroke-linecap="round" opacity=".7" style="--d:${(j * .3).toFixed(2)}s"/>`; })}</g>`,
  cantiche: P => `<g class="iobj">${[["#7a1510", "inf"], ["#5a5f6a", "pur"], [P.glow, "par"]].map(([c, k], j) => `<g class="ican" style="--d:${(j * 1.2).toFixed(1)}s"><path d="M${250 + j * 400} 760V340a150 150 0 0 1 300 0V760Z" fill="${P.near}" stroke="${P.glow}" stroke-width="4"/>${k === "inf" ? R_(7, f => `<path class="iflame" d="M${290 + f * 36} 740q-14-60 18-${110 + (f % 3) * 40}q30 70 10 ${110 + (f % 3) * 40}Z" fill="${c}" style="--d:${f * .2}s"/>`) : ""}${k === "pur" ? `<path d="M680 740L800 400L920 740Z" fill="${c}"/>${R_(5, f => `<path d="M${700 + f * 24} ${680 - f * 60}h${200 - f * 48}" stroke="${P.glow}" stroke-opacity=".5" stroke-width="3"/>`)}` : ""}${k === "par" ? R_(5, f => `<circle cx="1200" cy="520" r="${30 + f * 26}" fill="none" stroke="${c}" stroke-opacity="${(.9 - f * .15).toFixed(2)}" stroke-width="3"/>`) + `<circle cx="1200" cy="520" r="18" fill="${c}"/>` : ""}</g>`).join("")}</g>`,
  figure: P => `<g class="iobj"><path class="ihood" d="M1080 780q-10-200 40-300q20-60 70-60t70 60q50 100 40 300Z" fill="#000" opacity=".8"/></g>`
};

/* --- configurazione per storia --- */
const SETS = {
  nando: { pal: { top: "#0a0d1e", bot: "#2b1c26", far: "#1a1420", mid: "#120d14", near: "#0a0709", glow: "#f3bb4f", win: "#ffcf7a" }, style: "modern", sky: { stars: 40, moons: [[1260, 160, 30]] }, far: ["city", { h: 220, dome: 1, y: 560 }], mid: ["street", {}], near: ["street", { y: 800 }], fx: "embers", light: "flicker", line: "Una trattoria, un vecchio oste, un annuncio che non arriverà mai." },
  villa: { pal: { top: "#080d1d", bot: "#1d2746", far: "#141a2e", mid: "#0d111e", near: "#070a12", glow: "#dcb66e", win: "#ffd88f" }, style: "historic", sky: { stars: 60, moons: [[1240, 150, 34]] }, far: ["mountains", { y: 600, amp: 260, snow: "#c9d3e6", snowB: "#9aa6bf", back: "#1b2238" }], mid: ["palace", { v: "villa", fl: 2, w: 720, y: 690 }], near: ["water", { y: 700, col: "#060912" }], fx: "snow", light: "", line: "L'ultimo brindisi del 1925, sul lago più elegante d'Italia." },
  porto: { pal: { top: "#04141b", bot: "#123b44", far: "#0d2a31", mid: "#081a20", near: "#041015", glow: "#5fc8c2", win: "#ffe3a3" }, style: "modern", sky: { stars: 50, moons: [[300, 150, 30]] }, far: ["hills", { y: 560 }], mid: ["palace", { v: "hotel", fl: 3, w: 820, y: 660, lights: 1 }], near: ["water", { y: 690, col: "#03121a" }], fx: "sparkle", light: "sweep", line: "Il Festival della Canzone, una voce di velluto, un lampo azzurro." },
  rifugio: { pal: { top: "#070d1d", bot: "#1b2a4a", far: "#24345a", mid: "#141c30", near: "#0b1120", glow: "#9cc8f4", win: "#ffcf8a" }, style: "modern", sky: { stars: 90 }, far: ["mountains", { y: 620, amp: 380, snow: "#dfe8f5", snowB: "#a8b8d6", back: "#1d2a48" }], mid: ["cabin", { y: 740 }], near: ["snow", { y: 790, trees: "pines", snowT: "#e6eef8", col: "#0e1526" }], fx: "snow", light: "", line: "La vigilia di Natale. Una bufera. Nessuno può salire, nessuno può scendere." },
  lune: { pal: { top: "#0b0a24", bot: "#2a2558", far: "#1e1b40", mid: "#120f28", near: "#0a0818", glow: "#9fa8ff", win: "#ffe0a0", glow2: "#d9b36a" }, style: "fantasy", sky: { stars: 120, moons: [[360, 170, 40, "#e8e2ff"], [1180, 120, 28, "#ffd9a8"], [1400, 260, 18, "#b8f0ff"]] }, far: ["mountains", { y: 620, amp: 300 }], mid: ["castle", { y: 720, k: .82, cliff: 1, flags: 1 }], near: ["ground", { y: 820 }], fx: "sparkle", light: "", line: "Tre lune, un'alchimista e un nome che non doveva essere pronunciato." },
  nozze: { pal: { top: "#1a1030", bot: "#4a2a48", far: "#2a1a30", mid: "#1c1220", near: "#120b14", glow: "#ff9fc2", win: "#ffe0a8" }, style: "modern", sky: { stars: 50, clouds: 4, cloud: "#ffb8d0" }, far: ["hills", { y: 600 }], mid: ["palace", { v: "masseria", fl: 1, w: 680, fh: 150, y: 720, lights: 1 }], near: ["ground", { y: 800, trees: "trees", th: 300 }], fx: "petals", light: "", line: "Un matrimonio tra gli ulivi. Una famiglia che non si sopporta." },
  titano: { pal: { top: "#000207", bot: "#0b1626", far: "#26303d", mid: "#141b25", near: "#090d13", glow: "#b8f26b", win: "#d6ffb0" }, style: "scifi", sky: { stars: 180, planet: [1150, 300, 190] }, far: ["", {}], mid: ["station", { y: 520 }], near: ["", {}], fx: "stars", light: "sweep", line: "Anno 2197. In orbita attorno a Titano, nessuno può scappare." },
  west: { pal: { top: "#1b1022", bot: "#7a402a", hz: "#c86b3a", far: "#3a1f22", mid: "#1a0f10", near: "#120a0a", glow: "#d8a25e", win: "#ffc878" }, style: "western", sky: { stars: 30, sun: [400, 610, 50] }, far: ["dunes", { y: 640, back: "#4a2622" }], mid: ["saloon", { y: 730 }], near: ["sand", { y: 790 }], fx: "dust", light: "", line: "Silver Creek, 1881. Spari di festa in strada, un colpo vero al piano di sopra." },
  pompei: { pal: { top: "#1a0d0a", bot: "#4a2414", far: "#2a1712", mid: "#170c09", near: "#0d0706", glow: "#ff8a3d", win: "#ffb870" }, style: "historic", sky: { clouds: 6, cloud: "#ff8a3d" }, far: ["volcano", { y: 640 }], mid: ["temple", { y: 720, n: 7, w: 640, h: 260 }], near: ["ground", { y: 800, trees: "cypress", th: 360 }], fx: "ash", light: "flicker", line: "Pompei, estate del 79. Il Vesuvio brontola e nessuno ascolta." },
  tortuga: { pal: { top: "#05090c", bot: "#1c3034", far: "#0e1a1c", mid: "#213538", near: "#060a0b", glow: "#4fd6a8", win: "#ffc878" }, style: "noir", sky: { storm: 1, clouds: 6 }, far: ["sea", { y: 600 }], mid: ["ship", { y: 680, tavern: 1 }], near: ["ground", { y: 800 }], fx: "rain", light: "flash", line: "Tortuga, 1718. Una tempesta, una taverna, un tesoro da spartire." },
  venezia: { pal: { top: "#0c0a1e", bot: "#2e1f45", far: "#1e1530", mid: "#140e22", near: "#0a0714", glow: "#d49bff", win: "#ffd59a" }, style: "historic", sky: { stars: 70, moons: [[1250, 150, 34, "#f6ecd6", 1]] }, far: ["city", { h: 200, y: 560 }], mid: ["palace", { v: "palazzo", fl: 3, w: 560, fh: 100, y: 690 }], near: ["water", { y: 700, col: "#08061a" }], fx: "confetti", light: "", line: "Giovedì grasso, 1756. Sotto ogni maschera, un movente." },
  rimini: { pal: { top: "#0a0718", bot: "#2c1138", far: "#140b24", mid: "#0f0818", near: "#09060f", glow: "#ff5fd2", win: "#7ae8ff" }, style: "modern", sky: { stars: 60, moons: [[1300, 140, 28]] }, far: ["sea", { y: 620, col: "#0b0820" }], mid: ["disco", { y: 720 }], near: ["sand", { y: 800, col: "#130b1a" }], fx: "sparkle", light: "sweep", line: "Ferragosto 1986. Parte il lento, si spengono le luci." },
  castello: { pal: { top: "#05070f", bot: "#1b2036", far: "#141a2c", mid: "#0a0d18", near: "#05060c", glow: "#c9d3ff", win: "#ffcf8a" }, style: "supernatural", sky: { stars: 70, moons: [[1200, 190, 70, "#e8ecff"]], clouds: 5, cloud: "#c9d3ff" }, far: ["mountains", { y: 640, amp: 340 }], mid: ["castle", { y: 700, k: .82, cliff: 1, towers: [[-260, 70, 280, 1], [-120, 90, 380, 1], [30, 130, 470, 1], [190, 80, 320, 1]] }], near: ["ground", { y: 820, trees: "dead", th: 420 }], fx: "ash", light: "fog", line: "Notte di Ognissanti, 1893. Il conte non si sveglierà più dalla sua bara." },
  berlino: { pal: { top: "#07080c", bot: "#1a1d26", far: "#14161d", mid: "#0c0d12", near: "#060709", glow: "#ef6461", win: "#e8e2c8" }, style: "noir", sky: { clouds: 6, cloud: "#9aa0ad" }, far: ["city", { h: 180, y: 580, lit: 1 }], mid: ["wall", { y: 740 }], near: ["street", { y: 800, lamps: 1 }], fx: "rain", light: "", line: "Berlino, 13 agosto 1961. Stanotte la città verrà tagliata in due." },
  dolcevita: { pal: { top: "#07070c", bot: "#1f1c26", far: "#16151c", mid: "#0e0d12", near: "#08080a", glow: "#e9c9a4", win: "#fff0d0" }, style: "noir", sky: { stars: 30 }, far: ["city", { h: 220, y: 560, dome: 1 }], mid: ["palace", { v: "hotel", fl: 4, w: 700, fh: 80, y: 720 }], near: ["street", { y: 790, lamps: 1 }], fx: "sparkle", light: "flash", line: "Via Veneto, 1959. Flash, diva, scandalo." },
  luxor: { pal: { top: "#0b0d1e", bot: "#3b2a3a", hz: "#6a4038", far: "#2a1c22", mid: "#140d12", near: "#0a070b", glow: "#e3b46b", win: "#ffd090" }, style: "historic", sky: { stars: 80, moons: [[1260, 150, 30, "#f6e8c8", 1]] }, far: ["dunes", { y: 600, pyr: 1, back: "#3a2626" }], mid: ["boat", { y: 700 }], near: ["water", { y: 710, col: "#08060c", trees: "palms", th: 380 }], fx: "dust", light: "", line: "Novembre 1922. Una tomba appena aperta, una barca sul Nilo." },
  firenze: { pal: { top: "#0c0a14", bot: "#2b1e22", far: "#1f161a", mid: "#140e10", near: "#0b0809", glow: "#e0a84f", win: "#ffc878" }, style: "historic", sky: { stars: 60 }, far: ["city", { h: 160, y: 600 }], mid: ["dome", { y: 720 }], near: ["street", { y: 800, lamps: 1 }], fx: "dust", light: "flicker", line: "Carnevale del 1497. Un pennello, un tocco di giallo, un maestro morto." },
  olimpo: { pal: { top: "#0d0b22", bot: "#3a2b52", far: "#5a4a78", mid: "#1a1430", near: "#d9cbe8", glow: "#f1d27a", win: "#ffe8a8" }, style: "fantasy", sky: { stars: 100, sun: [800, 180, 40] }, far: ["clouds", { y: 640, col: "#4a3d68" }], mid: ["temple", { y: 690, n: 8, w: 720, h: 300 }], near: ["", {}], fx: "sparkle", light: "dawn", line: "Sull'Olimpo anche gli dèi possono morire. Quasi." },
  circo: { pal: { top: "#0b0a18", bot: "#2a1a2a", far: "#1c1420", mid: "#140c14", near: "#0b070b", glow: "#ff7b6b", win: "#ffd890" }, style: "historic", sky: { stars: 70 }, far: ["hills", { y: 640 }], mid: ["tent", { y: 730 }], near: ["ground", { y: 800 }], fx: "confetti", light: "", line: "Ottobre 1928. Il più grande spettacolo del mondo ha perso il suo direttore." },
  vigilanti: { pal: { top: "#050812", bot: "#13203a", far: "#101a2e", mid: "#0a1020", near: "#060a14", glow: "#62b6ff", win: "#bfe3ff" }, style: "scifi", sky: { stars: 40, clouds: 4, cloud: "#62b6ff" }, far: ["city", { h: 240, y: 620, lit: 1 }], mid: ["skyline", { y: 760 }], near: ["", {}], fx: "sparkle", light: "sweep", line: "Milano, 2031. Il più grande eroe del mondo è morto nel suo caveau." },
  arcanta: { pal: { top: "#08081c", bot: "#241c48", far: "#16123a", mid: "#0f0c26", near: "#090718", glow: "#b39cff", win: "#ffd9a0" }, style: "fantasy", sky: { stars: 140, moons: [[1260, 160, 36, "#efe8ff", 1]] }, far: ["sea", { y: 640, col: "#0d0b26" }], mid: ["castle", { y: 700, k: .78, cliff: 1, towers: [[-200, 60, 260, 1], [0, 110, 560, 1], [170, 80, 320, 1]] }], near: ["cliff", { y: 820 }], fx: "stars", light: "", line: "Un'accademia di maghi sulle scogliere. Un orologio che si ferma." },
  canto: { pal: { top: "#070505", bot: "#1a0c0c", far: "#160b0b", mid: "#241414", near: "#0a0606", glow: "#d6a756", glow2: "#7a1418", win: "#ffe0a0" }, style: "historic", line: "Un manoscritto impossibile, una prima a teatro, tre minuti di buio." },
  giuramento: { line: "Un custode, un anello, una rocca sigillata. E dieci compagni che hanno giurato qualcosa.", pal: { top: "#1a1408", bot: "#6a4a1e", hz: "#c7913c", far: "#2c3b2a", mid: "#1c2418", near: "#10140e", glow: "#d9c27a", glow2: "#4f7d55", win: "#ffcf7a" }, style: "fantasy" },
  inverno: { line: "Una gemma che imprigiona l'inverno, un custode senza vita, una brina che cresce in primavera.", pal: { top: "#06101e", bot: "#1d3a5c", far: "#1c3350", mid: "#10203a", near: "#0a1424", glow: "#d3ebff", glow2: "#7fb2e0", win: "#fff3d0" }, style: "fantasy" },
  incantesimo: { line: "Un codice antico, un professore senza vita, una memoria che non è più la stessa.", pal: { top: "#05061a", bot: "#1a1440", far: "#161236", mid: "#0f0c26", near: "#08061a", glow: "#c9adff", glow2: "#e6c36a", win: "#ffd98a" }, style: "supernatural" }
};
/* le quattro storie Arcane nuove hanno una sequenza scritta su misura */
const SEQ = {
  canto: [
    { mid: ["stage", { seats: 1 }], light: "spot", cam: "push", kick: "Ravenna, 13 settembre 1921", cap: "Un teatro vuoto. Un solo leggio acceso.", fx: "dust", t: 5600 },
    { cast: 1, mid: ["stage", { lectern: 0 }], cap: "La Compagnia Alighieri: dieci attori, due volti ciascuno.", tr: "fade" },
    { mid: ["stage", { lectern: 0 }], obj: "cantiche", cam: "panr", cap: "Inferno, Purgatorio, Paradiso: stasera si recita la Commedia.", tr: "sweep", t: 6200 },
    { mid: ["stage", { lectern: 0 }], dim: 1, obj: "book", cam: "push", cap: "Un manoscritto trovato in soffitta. Un canto che Dante non ha mai scritto.", tr: "page", t: 6400 },
    { mid: ["stage", { lectern: 0 }], obj: "shadows", light: "spot", cam: "drift", cap: "E da dieci giorni, le ombre non seguono più gli attori.", tr: "blur", t: 6000 },
    { mid: ["stage", { box: 1, lectern: 0 }], light: "blackout", cam: "pull", kick: "22:40", cap: "Tre minuti di buio, come da copione. Dal palco dell'impresario, nessuno applaude.", tr: "dark", t: 6400 },
    { title: 1, mid: ["stage", { seats: 1 }], dim: 2 }
  ],
  giuramento: [
    { sky: { sun: [800, 560, 60], clouds: 6, cloud: "#ffd08a" }, far: ["mountains", { y: 640, amp: 420, snow: "#f3e2b8", snowB: "#c9a86a", back: "#3a3020", col: "#2a2418" }], near: ["ground", { y: 860 }], cam: "rise", kick: "Le Montagne Nebbiose", cap: "Nell'ultima luce d'oro, le montagne custodiscono un segreto.", fx: "embers", t: 5600 },
    { sky: { stars: 60, top: "#0a0d12", bot: "#2a2418" }, far: ["mountains", { y: 700, amp: 300, snow: "#c9bfa4", back: "#1c2418" }], mid: ["castle", { y: 600, k: .85, cliff: 1, cliffCol: "#1c2418", towers: [[-220, 80, 220, 0], [-80, 100, 300, 0], [80, 120, 360, 0], [230, 80, 240, 0]] }], cam: "push", cap: "La Rocca di Carn Elen. Un consiglio che non doveva esistere.", tr: "fade" },
    { mid: ["hall", { torches: 1, banners: 1, winCol: "#14181a" }], obj: "ring", light: "flicker", cam: "push", cap: "Un anello forgiato prima dei regni. Brucia la mano di chi tradisce.", tr: "iris", t: 6000 },
    { cast: 1, mid: ["hall", { torches: 1, winCol: "#14181a" }], cap: "Dieci compagni attorno al piedistallo. Ognuno ha giurato qualcosa.", tr: "fade" },
    { mid: ["hall", { torches: 1, winCol: "#14181a" }], obj: "ring", extra: "tendrils", light: "flicker", cam: "drift", cap: "Poi le ombre cominciano ad allungarsi da sole.", tr: "blur", t: 5600 },
    { mid: ["hall", { winCol: "#14181a", pedestal: 1 }], light: "blackout", cam: "pull", kick: "Le undici e tre quarti", cap: "Le torce si spengono. Il custode è a terra. Sul piedistallo non c'è più niente.", tr: "dark", t: 6400 },
    { title: 1, sky: { stars: 80, top: "#0a0d12", bot: "#2a2418" }, far: ["mountains", { y: 700, amp: 300, back: "#1c2418" }], dim: 2 }
  ],
  inverno: [
    { sky: { stars: 70 }, far: ["forest", { y: 640, snow: "#dfeaf6", col: "#132440" }], near: ["snow", { y: 800, trees: "pines", snowT: "#eef4fb", col: "#0c1628" }], obj: "lantern", cam: "drift", kick: "Il bosco del nord", cap: "Un bosco innevato. Una lanterna accesa, dove nessuno l'ha lasciata.", fx: "snow", t: 6000 },
    { sky: { stars: 90, moons: [[1240, 150, 34, "#eef6ff"]] }, far: ["sea", { y: 620, col: "#0c1a30" }], mid: ["castle", { y: 680, k: .78, cliff: 1, flags: 1, snow: "#eef4fb" }], cam: "push", cap: "Cair Paravel, sul mare orientale. La prima notte di primavera.", fx: "snow", tr: "fade" },
    { mid: ["hall", { banners: 1, torches: 1, stained: 1, winCol: "#2a4a70" }], cap: "Cent'anni senza inverno. Il castello canta e danza.", fx: "petals", cam: "panr", tr: "sweep", t: 5400 },
    { cast: 1, mid: ["hall", { banners: 1, winCol: "#2a4a70" }], cap: "Re, regine, fauni e una strega in catene.", tr: "fade" },
    { mid: ["hall", { winCol: "#1a2a44", pedestal: 1 }], obj: "gem", extra: "figure", light: "spot", cam: "push", cap: "Nella Torre delle Stagioni, qualcuno si avvicina al Cuore d'Inverno.", tr: "blur", t: 6000 },
    { mid: ["hall", { winCol: "#1a2a44", pedestal: 1 }], obj: "gem", light: "frost", cam: "pull", kick: "Le sette e venti", cap: "La luce della gemma si spegne. Sui vetri, in primavera, ricresce la brina.", fx: "snow", tr: "dark", t: 6600 },
    { title: 1, sky: { stars: 90 }, far: ["forest", { y: 660, snow: "#dfeaf6", col: "#132440" }], near: ["snow", { y: 820 }], fx: "snow", dim: 2 }
  ],
  incantesimo: [
    { sky: { storm: 1, clouds: 8, cloud: "#c9adff" }, far: ["hills", { y: 700, col: "#0c0a20" }], mid: ["castle", { y: 700, k: .8, cliff: 1, cliffCol: "#0c0a20", towers: [[-320, 60, 260, 1], [-200, 80, 360, 1], [-60, 100, 470, 1], [90, 90, 400, 1], [220, 70, 300, 1], [330, 60, 230, 1]] }], light: "flash", fx: "rain", cam: "push", kick: "Una notte di tempesta", cap: "Un castello di magia, sulla collina, nella tempesta.", t: 5600 },
    { mid: ["hall", { winCol: "#1a1440" }], obj: "doors", cam: "push", cap: "Le porte si aprono per la Cerimonia dei Codici.", tr: "fade", t: 5200 },
    { mid: ["hall", { candles: 46, tables: 1, stained: 1, winCol: "#141032" }], sky: { stars: 80 }, cam: "rise", cap: "Candele sospese nell'aria, un soffitto di stelle.", fx: "sparkle", tr: "iris", t: 5600 },
    { cast: 1, mid: ["hall", { candles: 30, winCol: "#141032" }], cap: "Studenti, professori, un bibliotecario e un fantasma.", tr: "fade" },
    { mid: ["hall", { winCol: "#141032" }], obj: "stairs", cam: "panl", cap: "Le scale cambiano strada. I quadri guardano chi passa.", tr: "sweep", t: 5400 },
    { mid: ["hall", { shelves: 1, winCol: "#141032" }], obj: "books", cam: "drift", cap: "Nella Sezione Proibita, i libri volano piano, nel silenzio.", fx: "dust", tr: "blur", t: 5600 },
    { mid: ["hall", { shelves: 1, winCol: "#141032" }], obj: "codex", light: "spot", cam: "push", cap: "Il Codice degli Incantesimi Perduti si apre da solo.", tr: "fade", t: 5800 },
    { mid: ["hall", { candles: 30, winCol: "#141032" }], light: "flash blackout", cam: "pull", kick: "22:30", cap: "Un lampo attraversa i muri. Tutte le candele si spengono.", tr: "flash", t: 5600 },
    { mid: ["hall", { shelves: 1, pedestal: 1, winCol: "#141032" }], dim: 1, fx: "sparkle", cam: "drift", cap: "Il codice è sparito. E qualcuno ricorda cose mai successe.", tr: "dark", t: 5800 },
    { title: 1, sky: { storm: 1, stars: 40 }, mid: ["castle", { y: 720, k: .75, cliff: 1, towers: [[-200, 80, 360, 1], [-60, 100, 470, 1], [90, 90, 400, 1], [220, 70, 300, 1]] }], dim: 2, fx: "rain" }
  ]
};
/* --- l'oggetto di ogni storia: disegnato attorno a 0,0 in un riquadro di 480 --- */
const PG = `<defs><linearGradient id="gAu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0be"/><stop offset=".35" stop-color="#e6bb5e"/><stop offset=".7" stop-color="#a87527"/><stop offset="1" stop-color="#f0cf85"/></linearGradient><linearGradient id="gGl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient><linearGradient id="gPp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8eed6"/><stop offset="1" stop-color="#d9c08e"/></linearGradient><linearGradient id="gMt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef3fb"/><stop offset=".5" stop-color="#8f9bb3"/><stop offset="1" stop-color="#4b556d"/></linearGradient><linearGradient id="gRd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8344a"/><stop offset="1" stop-color="#6d0c1f"/></linearGradient><linearGradient id="gWd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a2a"/><stop offset="1" stop-color="#3a2013"/></linearGradient><radialGradient id="gHl"><stop offset="0" stop-color="#ffcf7d" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7d" stop-opacity="0"/></radialGradient></defs>`;
const starP = (r, k, n) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * k : r; d += (i ? "L" : "M") + n1(Math.cos(a) * q) + " " + n1(Math.sin(a) * q); } return d + "Z"; };
const PROP = {
  nando: ["Trent'anni di carbonara. Stasera Nando ha un annuncio.", P => `<ellipse cy="112" rx="214" ry="44" fill="#000" opacity=".4"/><ellipse cy="86" rx="204" ry="62" fill="#e9e2d2"/><ellipse cy="78" rx="204" ry="60" fill="#fbf7ec"/><ellipse cy="76" rx="140" ry="38" fill="#e4dac4"/><g fill="none" stroke-linecap="round" stroke-width="10">${R_(11, j => `<path d="M${-112 + j * 7} ${70 - j * 3}C${-70 + j * 9} ${-26 - j * 5} ${54 + j * 5} ${-30 - j * 6} ${112 - j * 5} ${68 - j * 3}" stroke="${["#f3d27c", "#e3b550", "#f9e3a2"][j % 3]}"/>`)}${R_(6, j => `<path d="M${-86 + j * 30} 72q20-44 44-6" stroke="${j % 2 ? "#f9e3a2" : "#e3b550"}"/>`)}</g>${R_(9, j => `<rect x="${-88 + j * 20}" y="${20 + ((j * 23) % 40)}" width="20" height="13" rx="3" fill="${j % 2 ? "#b4533f" : "#d47a5c"}" transform="rotate(${j * 37} ${-78 + j * 20} ${26 + ((j * 23) % 40)})"/>`)}${R_(26, j => `<circle cx="${-90 + (j * 53) % 180}" cy="${-14 + (j * 31) % 90}" r="2.6" fill="#2a1c12"/>`)}<g class="pfork"><path d="M8-16V-236" stroke="#b9c2d4" stroke-width="11" stroke-linecap="round"/><path d="M-22-34V14M-8-34V22M8-34V22M22-34V14M-22-30Q0-62 22-30" stroke="url(#gMt)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-34-6C-40-34 42-34 38-4 40 26-34 30-34-6ZM-26 10q30 22 60-6M-30-10q34 20 66 0" fill="#f0cd74" stroke="#c99a3c" stroke-width="3"/></g>${R_(3, j => `<path class="psteam" style="--d:${j * .9}s" d="M${-70 + j * 70} -40c-26-34 26-60 0-96s24-50 6-84" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="7" stroke-linecap="round"/>`)}`],
  villa: ["«Alla verità», brinda il conte. Poi si chiude nello studio.", P => { const g = (x, r, d) => `<g transform="translate(${x} 0) rotate(${r})"><g class="ptoast" style="--k:${d}"><path d="M-84-120C-80-54-40-34-6-30V110C-40 116-62 124-64 136H64C62 124 40 116 6 110V-30C40-34 80-54 84-120Z" fill="url(#gGl)" stroke="#fff" stroke-opacity=".7" stroke-width="3"/><path d="M-76-92C-66-52-32-40 0-38S66-52 76-92Q0-78-76-92Z" fill="#f2c65f" opacity=".9"/><ellipse cy="-92" rx="76" ry="13" fill="#ffe6a0"/><ellipse cy="-120" rx="84" ry="15" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3"/>${R_(8, j => `<circle class="pbub" style="--d:${(j * .27).toFixed(2)}s" cx="${-34 + (j * 29) % 68}" cy="-50" r="${2 + j % 3}" fill="#fff"/>`)}</g></g>`; return g(-92, 13, 1) + g(92, -13, -1) + `<g class="pclink"><path d="M0-170V-226M-30-162L-62-206M30-162L62-206" stroke="${P.glow}" stroke-width="6" stroke-linecap="round"/></g>`; }],
  porto: ["Un microfono d'oro, una canzone mai sentita.", P => `<path d="M0 40V210M-86 214H86" stroke="url(#gMt)" stroke-width="13" stroke-linecap="round"/><ellipse cy="216" rx="100" ry="17" fill="#56627a"/><g transform="rotate(12)"><rect x="-76" y="-176" width="152" height="226" rx="70" fill="url(#gAu)" stroke="#6f4a14" stroke-width="4"/>${R_(6, j => `<path d="M-60 ${-128 + j * 26}H60" stroke="#5a3a0e" stroke-width="9" stroke-linecap="round"/>`)}<rect x="-12" y="-172" width="24" height="218" rx="8" fill="url(#gAu)" stroke="#6f4a14" stroke-width="3"/><path d="M-76-40H76" stroke="#fff3cc" stroke-width="9"/><path d="M-40-150Q-62-120-60-60" stroke="#fff" stroke-opacity=".7" stroke-width="7" stroke-linecap="round" fill="none"/></g>${R_(3, j => `<path class="pzap" style="--d:${(j * .37).toFixed(2)}s" d="${["M-96-120l-40 26 26 12-60 48 26 8-44 56", "M112-150l38 34-28 8 56 52-28 6 40 62", "M-104 20l-46 14 20 18-58 34"][j]}" fill="none" stroke="#8ff0ff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`)}`],
  rifugio: ["Regali, grappa e un discorso importante a mezzanotte.", P => `<ellipse cy="176" rx="250" ry="34" fill="#eef4fc" opacity=".85"/>${[[-150, 60, 130, 112, "#2f6b52", "#f1d9a0"], [28, 84, 150, 90, "#3c5f9a", "#f4ece0"], [-62, -20, 170, 192, "url(#gRd)", "url(#gAu)"]].map(([x, y, w, h, c, r]) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="5" fill="${c}"/><rect x="${w * .42}" width="${w * .16}" height="${h}" fill="${r}"/><rect y="${h * .4}" width="${w}" height="${h * .13}" fill="${r}"/><path d="M${w / 2} 0C${w * .2}-46 ${w * .02}-20 ${w / 2} 0C${w * .98}-20 ${w * .8}-46 ${w / 2} 0Z" fill="${r}" stroke="#7a5a28" stroke-width="2.5"/></g>`).join("")}<g transform="translate(24 -66) rotate(-7)"><path d="M-92 26C-84-70-20-138 60-132 122-126 146-74 130-28 112-66 86-70 74-40L92 26Z" fill="url(#gRd)"/><path d="M-20 10C-14-46 14-84 58-98" stroke="#fff" stroke-opacity=".22" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="-112" y="8" width="224" height="42" rx="21" fill="#f7f4ec"/><circle cx="130" cy="-16" r="26" fill="#f7f4ec"/></g>`],
  lune: ["Da cento anni una profezia aspetta che tre lune si allineino.", P => `${[[-150, -120, 44, "#e8e2ff"], [0, -168, 58, "#ffd9a8"], [150, -120, 36, "#b8f0ff"]].map(([x, y, r, c], j) => `<g class="pmoon" style="--d:${j * .5}s"><circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="${c}" opacity=".14"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .3}" cy="${y + r * .2}" r="${r * .16}" fill="#000" opacity=".12"/><circle cx="${x + r * .28}" cy="${y - r * .25}" r="${r * .1}" fill="#000" opacity=".12"/></g><path class="pray" d="M${x} ${y + r}L0 90" stroke="${c}" stroke-width="4" opacity=".5"/>`).join("")}<path d="M-160 4C-120-10-60 14 0 2S120-10 160 4V170C120 184 60 160 0 172S-120 184-160 170Z" fill="url(#gPp)"/><rect x="-184" y="-18" width="32" height="206" rx="16" fill="#c9a766" stroke="#7d5c26" stroke-width="3"/><rect x="152" y="-18" width="32" height="206" rx="16" fill="#c9a766" stroke="#7d5c26" stroke-width="3"/>${R_(5, j => `<path class="pink" style="--d:${(.5 + j * .3).toFixed(1)}s" pathLength="1" d="M-126 ${34 + j * 24}q20-9 40 0t40 0 40 0 40 0 40 0 ${40 - (j % 2) * 26} 0" stroke="#5a3d6e" stroke-width="5" fill="none"/>`)}<circle cy="176" r="24" fill="url(#gRd)"/><path d="${starP(12, .45, 6)}" transform="translate(0 176)" fill="#f3a5b0"/>`],
  nozze: ["Lucine, ulivi e un brindisi «che non vi scorderete».", P => `<ellipse cy="196" rx="200" ry="28" fill="#000" opacity=".35"/><path d="M-176 186H176L150 206H-150Z" fill="url(#gAu)"/>${[[150, 92, 92], [106, 4, 88], [64, -76, 80]].map(([w, y, h], j) => `<path d="M${-w} ${y + 10}V${y + h}Q0 ${y + h + 26} ${w} ${y + h}V${y + 10}Z" fill="#f8efe4"/><path d="M${w * .5} ${y + 24}V${y + h + 14}Q${w * .8} ${y + h + 8} ${w} ${y + h}V${y + 10}Z" fill="#d9c5b8" opacity=".6"/><ellipse cy="${y + 10}" rx="${w}" ry="${18 - j * 3}" fill="#fffaf2"/>${R_(j === 2 ? 4 : 7 - j, i => `<path d="M${-w + i * (2 * w / (j === 2 ? 4 : 7 - j))} ${y + 14}q${w / (j === 2 ? 4 : 7 - j)} ${42 - j * 6} ${2 * w / (j === 2 ? 4 : 7 - j)} 0" fill="none" stroke="#f0a9bf" stroke-width="5"/>`)}`).join("")}${R_(9, j => `<g transform="translate(${-128 + j * 32} ${j % 2 ? 92 : 100})"><circle r="13" fill="${["#ef8fae", "#f7c4d3", "#d96a90"][j % 3]}"/><circle r="6" fill="#fff" opacity=".45"/></g>`)}<g transform="translate(0 -78)"><circle cx="-17" cy="-62" r="12" fill="#e8c6a0"/><path d="M-32 0V-34Q-17-56-2-34V0Z" fill="#20243a"/><circle cx="17" cy="-60" r="12" fill="#f0d2b0"/><path d="M-4 0L10-46H24L42 0Z" fill="#fff"/><path d="M8-70Q30-86 34-20" stroke="#fff" stroke-opacity=".7" stroke-width="6" fill="none"/></g>${R_(12, j => `<circle class="plucc" style="--d:${(j * .23).toFixed(2)}s" cx="${-230 + j * 42}" cy="${-180 + Math.sin(j * .57) * 34}" r="6" fill="${P.win}"/>`)}`],
  titano: ["La presidente sale a bordo con un annuncio che riguarda tutti.", P => `<path d="M-170 190C-164 128-110 96-74 90H74C110 96 164 128 170 190Z" fill="url(#gMt)"/><rect x="-92" y="76" width="184" height="36" rx="16" fill="#38445a" stroke="#c4cfe2" stroke-width="3"/><circle cy="-44" r="152" fill="url(#gMt)"/><path d="M-118-52C-118-134-64-160 0-160S118-134 118-52 66 50 0 50-118 30-118-52Z" fill="#070d1a" stroke="#d9e2f0" stroke-width="6"/><clipPath id="cpT"><path d="M-114-52C-114-130-62-156 0-156S114-130 114-52 64 46 0 46-114 28-114-52Z"/></clipPath><g clip-path="url(#cpT)"><g class="psat"><circle cx="16" cy="-46" r="54" fill="#e6c98e"/><path d="M-36-60Q16-46 68-62M-38-40Q16-26 70-42" stroke="#b28f55" stroke-width="7" fill="none"/><ellipse cx="16" cy="-46" rx="106" ry="21" fill="none" stroke="#f4e3b8" stroke-width="7" transform="rotate(-16 16 -46)"/></g>${R_(20, j => `<circle cx="${-104 + (j * 71) % 208}" cy="${-150 + (j * 47) % 190}" r="${1 + j % 3 * .7}" fill="#fff" opacity=".8"/>`)}<rect class="palarm" x="-130" y="-170" width="260" height="230" fill="#ff2a3c"/></g><path d="M-86-104C-74-132-52-142-30-146" stroke="#fff" stroke-opacity=".75" stroke-width="10" fill="none" stroke-linecap="round"/><circle class="palarm2" cx="146" cy="-120" r="14" fill="#ff5563"/>`],
  west: ["Un fuorilegge vive tra voi. Lo ha scritto il giornale.", P => `<ellipse cy="194" rx="230" ry="24" fill="#000" opacity=".4"/><path d="M-120 190V-60C-120-92-92-98-88-130V-196H-32V-130C-28-98 0-92 0-60V190Z" fill="#8a4a16" opacity=".92"/><path d="M-120 20V190H0V20Z" fill="#c4701c" opacity=".8"/><path d="M-120 190V-60C-120-92-92-98-88-130V-196H-32V-130C-28-98 0-92 0-60V190Z" fill="url(#gGl)" stroke="#f3cf9a" stroke-opacity=".5" stroke-width="3"/><rect x="-92" y="-222" width="64" height="32" rx="5" fill="#5b3a1e"/><rect x="-114" y="-22" width="108" height="118" fill="url(#gPp)" stroke="#7d5c26" stroke-width="3"/><text x="-60" y="14" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="26" fill="#4a2c14">Silver</text><text x="-60" y="42" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="26" fill="#4a2c14">Creek</text><path d="M-98 58H-22M-88 72H-32" stroke="#4a2c14" stroke-width="3"/><path d="M34 60H140L128 190H46Z" fill="url(#gGl)" stroke="#fff" stroke-opacity=".7" stroke-width="3"/><path class="pslosh" d="M41 128Q88 118 134 128L128 186H46Z" fill="#c4701c"/><g transform="translate(160 -90) rotate(12)"><path class="pshine" d="${starP(74, .5, 5)}" fill="url(#gAu)" stroke="#6f4a14" stroke-width="4" stroke-linejoin="round"/>${R_(5, i => `<circle cx="${n1(Math.cos(i * 1.2566 - 1.5708) * 74)}" cy="${n1(Math.sin(i * 1.2566 - 1.5708) * 74)}" r="9" fill="url(#gAu)" stroke="#6f4a14" stroke-width="3"/>`)}<circle r="22" fill="none" stroke="#6f4a14" stroke-width="3"/></g>`],
  pompei: ["Un banchetto per Bacco, un erede da presentare, la terra che trema.", P => `<ellipse cy="200" rx="170" ry="22" fill="#000" opacity=".45"/><g class="pshake"><path d="M-44-190H44L36-150C36-110 120-80 116 10 112 90 40 140 22 180H-22C-40 140-112 90-116 10-120-80-36-110-36-150Z" fill="#b4552c"/><path d="M12-190H44L36-150C36-110 120-80 116 10 112 90 40 140 22 180H-4C30 100 60-60 4-140Z" fill="#7c3217" opacity=".6"/><path d="M-36-140C-96-150-120-110-94-60M36-140C96-150 120-110 94-60" fill="none" stroke="#9a4420" stroke-width="17"/><path d="M-112-24H112M-108 44H108" stroke="#1c0f0a" stroke-width="8"/><path d="M-104-6h24v18h-12v-8h-18v28h38v-38h22v18h-12v-8h-10v28h38v-38h22v18h-12v-8h-10v28h38v-38h22v18h-12v-8h-10v28h38v-38h20" fill="none" stroke="#1c0f0a" stroke-width="5"/><g fill="#1c0f0a"><path d="M-52-52l-10-34 20 14 14-24 12 26 24-8-10 28Z"/></g><path class="pcrack" pathLength="1" d="M-70-86L-44-48-62-10-22 34-42 80-10 132" fill="none" stroke="#ffb870" stroke-width="5"/><rect x="-54" y="-204" width="108" height="20" rx="8" fill="#c96a3c"/></g>`],
  tortuga: ["Quattro pezzi di mappa, una vecchia ciurma, un solo tesoro.", P => `${[["M-200-150L-6-160-14-90 4-60-10-6-90-14-140 6-196-8Z", -60, -40, -9], ["M-6-160L196-146 190-10 120 4 70-12-10-6 4-60-14-90Z", 60, -46, 8], ["M-196-8L-140 6-90-14-10-6 8 60-12 100 0 158-190 150Z", -64, 44, 7], ["M-10-6L70-12 120 4 190-10 200 146 0 158-12 100 8 60Z", 66, 48, -8]].map(([d, x, y, r], j) => `<g class="pmap" style="--x:${x}px;--y:${y}px;--r:${r}deg"><path d="${d}" fill="url(#gPp)" stroke="#8a6a34" stroke-width="3"/></g>`).join("")}<g class="pmapin" fill="none" stroke="#6b4a24" stroke-width="5" stroke-linecap="round"><path d="M-150 60C-120-40-60-90 20-70S120-10 60 40-60 120 40 116" stroke-dasharray="3 15"/><path d="M-150-90q20-34 40 0 20-34 40 0M90-104q16-28 32 0 16-28 32 0" stroke-width="4"/><path d="M-124 104l22-40 16 22 22-46 34 64Z" stroke-width="4"/><path d="M36 92l48 48M84 92l-48 48" stroke="#b8142c" stroke-width="13"/><g transform="translate(140 74)"><circle r="34" stroke-width="3"/><path d="M0-44L9 0 0 44-9 0Z" fill="#b8142c" stroke="none"/><path d="M-44 0L0-9 44 0 0 9Z" fill="#6b4a24" stroke="none"/></g></g>`],
  venezia: ["A mezzanotte, giù le maschere.", P => `<g class="pmask"><g>${R_(9, j => `<path d="M0-60Q${(j - 4) * 34}-170 ${(j - 4) * 56} ${-214 + Math.abs(j - 4) * 22}Q${(j - 4) * 40 + 26}-130 0-60Z" fill="${["#6a2f8a", "#8d4bb0", "#d49bff"][j % 3]}" stroke="#2e1244" stroke-width="2"/>`)}</g><path d="M-196-50C-150-100-60-96 0-58 60-96 150-100 196-50 200 20 150 84 84 76 40 70 18 44 0 14-18 44-40 70-84 76-150 84-200 20-196-50Z" fill="#fbf5e8"/><path d="M0-58C60-96 150-100 196-50 200 20 150 84 84 76 40 70 18 44 0 14Z" fill="#cdb7c8" opacity=".45"/><path d="M-142-22C-116-54-62-50-40-14-66 18-122 20-142-22ZM142-22C116-54 62-50 40-14 66 18 122 20 142-22Z" fill="#0a0714"/><path d="M-160-24C-126-72-56-66-26-12-62 38-138 34-160-24ZM160-24C126-72 56-66 26-12 62 38 138 34 160-24Z" fill="none" stroke="url(#gAu)" stroke-width="7"/><path d="M-60-74Q0-30 60-74M-180 6Q-150 60-90 62M180 6Q150 60 90 62" fill="none" stroke="url(#gAu)" stroke-width="5"/><path d="${starP(20, .4, 4)}" transform="translate(0 -62)" fill="url(#gAu)"/>${R_(6, j => `<circle cx="${(j < 3 ? -1 : 1) * (100 + (j % 3) * 30)}" cy="${-74 + (j % 3) * 8}" r="5" fill="#d49bff"/>`)}<path d="M194-40C250-20 230 60 262 120M-194-40C-250-20-230 60-262 120" fill="none" stroke="#6a2f8a" stroke-width="9" stroke-linecap="round"/></g>`],
  rimini: ["Parte il lento dell'una. Il Re della Notte ha una sorpresa.", P => `${R_(10, j => `<path class="pbeam" style="--d:${(j * .21).toFixed(2)}s" d="M0-20L${n1(Math.cos(j * .628) * 1900)} ${n1(Math.sin(j * .628) * 1900 - 20)}L${n1(Math.cos(j * .628 + .13) * 1900)} ${n1(Math.sin(j * .628 + .13) * 1900 - 20)}Z" fill="${j % 2 ? P.glow : P.win}" opacity=".22"/>`)}<path d="M0-470V-158" stroke="#aab4cc" stroke-width="5"/><rect x="-16" y="-172" width="32" height="20" rx="4" fill="url(#gMt)"/><circle cy="-20" r="140" fill="#28163a"/><clipPath id="cpD"><circle cy="-20" r="138"/></clipPath><g clip-path="url(#cpD)">${R_(13, r => { const y = -158 + r * 22, h = Math.sqrt(Math.max(0, 140 * 140 - (y + 9 + 20) ** 2)); return R_(13, k => { const a = (k + (r % 2) * .5) / 13 * Math.PI, x = -Math.cos(a) * h, x2 = -Math.cos(a + .2) * h; return `<rect class="ptile" style="--d:${((r * 7 + k * 5) % 17 * .13).toFixed(2)}s" x="${n1(x)}" y="${y}" width="${n1(Math.max(1, x2 - x))}" height="19" fill="${["#f7eaff", "#ff8fe0", "#8feaff", "#7d5aa8", "#c7b6e6"][(r * 3 + k * 2) % 5]}"/>`; }); })}</g><path d="${starP(34, .16, 4)}" transform="translate(-62 -92)" fill="#fff" class="pshine"/>`],
  castello: ["Dorme in una bara e domani dovrebbe sposarsi.", P => `<ellipse cy="204" rx="230" ry="24" fill="#000" opacity=".5"/><g transform="rotate(-6)"><path d="M-70-210H70L118-104 78 200H-78L-118-104Z" fill="#24120e" stroke="#8a6a34" stroke-width="5"/><path d="M-58-190H58L98-102 64 182H-64L-98-102Z" fill="#6d0c1f"/><path d="M-40-160Q0-120 40-160M-70-90Q0-44 70-90M-64-10Q0 34 64-10M-54 70Q0 110 54 70" stroke="#a31f36" stroke-width="5" fill="none"/><g class="plid"><path d="M-70-210H70L118-104 78 200H-78L-118-104Z" fill="url(#gWd)" stroke="#c39a4c" stroke-width="5"/><path d="M-48-184H48L88-100 56 174H-56L-88-100Z" fill="none" stroke="#c39a4c" stroke-width="3"/><path d="M-9-150H9V-104H48V-86H9V20H-9V-86H-48V-104H-9Z" fill="url(#gAu)"/></g></g>${[-206, 206].map((x, j) => `<g transform="translate(${x} 0)"><path d="M0 200V60M-30 202H30" stroke="url(#gAu)" stroke-width="10" stroke-linecap="round"/><rect x="-11" y="-30" width="22" height="90" fill="#efe5cd"/><path class="iflame" style="--d:${j * .3}s" d="M0-92C16-66 14-50 0-34-14-50-16-66 0-92Z" fill="#ffd27a"/><circle cy="-60" r="110" fill="url(#gHl)"/></g>`).join("")}`],
  berlino: ["Alle due, da Londra, arriverà il nome di una talpa.", P => `<ellipse cy="176" rx="250" ry="22" fill="#000" opacity=".45"/><rect x="-220" y="-104" width="440" height="270" rx="16" fill="#4b5160"/><rect x="-220" y="-104" width="440" height="270" rx="16" fill="none" stroke="#8f98ac" stroke-width="4"/><rect x="-196" y="-80" width="196" height="116" rx="8" fill="#1a1d26" stroke="#8f98ac" stroke-width="3"/><path d="M-176 14A84 84 0 0 1-20 14" fill="none" stroke="${P.win}" stroke-width="4"/>${R_(9, j => `<path d="M${n1(-98 - Math.cos(j * .3927) * 82)} ${n1(16 - Math.sin(j * .3927) * 74)}l${n1(Math.cos(j * .3927) * 12)} ${n1(Math.sin(j * .3927) * 11)}" stroke="${P.win}" stroke-width="4"/>`)}<path class="pneedle" d="M-98 18V-52" stroke="#ef6461" stroke-width="5" stroke-linecap="round"/><circle cx="-98" cy="18" r="8" fill="#ef6461"/>${[[64, -32], [158, -32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="38" fill="#20242f" stroke="#a6afc2" stroke-width="4"/><path d="M${x} ${y}L${x + 18} ${y - 24}" stroke="${P.win}" stroke-width="6" stroke-linecap="round"/>`).join("")}${R_(6, j => `<circle class="plucc" style="--d:${(j * .4).toFixed(1)}s" cx="${42 + j * 27}" cy="34" r="6" fill="${j % 2 ? "#ef6461" : P.win}"/>`)}${R_(8, j => `<path d="M-190 ${62 + j * 12}H-8" stroke="#20242f" stroke-width="6"/>`)}<rect x="24" y="66" width="172" height="78" rx="6" fill="#20242f"/><path class="pwave" pathLength="1" d="M34 106h18l8-26 12 52 12-62 12 66 12-42 10 26 8-14h60" fill="none" stroke="#7ff0b0" stroke-width="4" stroke-linejoin="round"/><path d="M-226-90C-250-240 60-262 40-120" fill="none" stroke="#20242f" stroke-width="17"/><path d="M-226-90C-250-240 60-262 40-120" fill="none" stroke="#7b8498" stroke-width="5"/><rect x="-254" y="-118" width="46" height="78" rx="20" fill="#20242f" stroke="#8f98ac" stroke-width="4"/><rect x="18" y="-140" width="46" height="60" rx="20" fill="#20242f" stroke="#8f98ac" stroke-width="4"/>`],
  dolcevita: ["Flash, champagne e un annuncio che i giornali non dimenticheranno.", P => `<circle class="pflash" cx="0" cy="-170" r="330" fill="#fff"/><rect x="-190" y="-70" width="380" height="220" rx="22" fill="#23222a" stroke="#c9bfae" stroke-width="4"/><rect x="-190" y="-70" width="380" height="46" rx="18" fill="url(#gMt)"/><rect x="-150" y="-104" width="70" height="36" rx="6" fill="url(#gMt)"/><rect x="84" y="-98" width="64" height="30" rx="6" fill="url(#gMt)"/><circle cy="52" r="92" fill="url(#gMt)"/><circle cy="52" r="76" fill="#15141b"/><circle cy="52" r="54" fill="#2c3654"/><circle cy="52" r="30" fill="#0a0b14"/><path d="M-36 24A48 48 0 0 1 4 6" stroke="#fff" stroke-opacity=".8" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="20" cy="74" r="8" fill="#d9a9ff" opacity=".6"/><path d="M0-104V-120" stroke="#c9bfae" stroke-width="14"/><path d="M-84-130Q0-250 84-130Q0-92-84-130Z" fill="url(#gMt)"/><circle cy="-146" r="28" fill="#fffbe8"/>${R_(21, j => `<circle cx="${n1(-250 + j * 25)}" cy="${n1(150 + Math.sin(j * .47) * 46)}" r="11" fill="#f6eee0" stroke="#b9ab93" stroke-width="1.5"/><circle cx="${n1(-253 + j * 25)}" cy="${n1(146 + Math.sin(j * .47) * 46)}" r="3.4" fill="#fff"/>`)}`],
  luxor: ["Una tomba appena aperta. Al villaggio si parla di maledizione.", P => { const w = f => `<g transform="scale(${f} 1)">${R_(3, r => R_(8 - r, j => `<path d="M${54 + j * 24} ${-34 - j * 9 + r * 30}q16-12 26-10l4 ${46 + j * 6 - r * 6}q-14 14-30 10Z" fill="${[["#2f7f8f", "#c9553f", "#e3b46b"], ["#e3b46b", "#2f7f8f", "#c9553f"], ["#c9553f", "#e3b46b", "#2f7f8f"]][r][j % 3]}" stroke="#4a2c10" stroke-width="2.5"/>`))}</g>`; return `<circle class="pshine" cy="-140" r="54" fill="#e2563a" stroke="url(#gAu)" stroke-width="9"/>${w(1)}${w(-1)}<ellipse cy="40" rx="62" ry="86" fill="#1f6f86" stroke="url(#gAu)" stroke-width="8"/><path d="M0-30V124M-56 6Q0 34 56 6" stroke="url(#gAu)" stroke-width="7" fill="none"/><path d="M-40-34Q0-84 40-34Q0-14-40-34Z" fill="#2f9ab0" stroke="url(#gAu)" stroke-width="7"/><path d="M-24-66C-50-96-34-108-26-112M24-66C50-96 34-108 26-112M-50 88C-84 110-80 150-60 166M50 88C84 110 80 150 60 166" stroke="url(#gAu)" stroke-width="9" fill="none" stroke-linecap="round"/>`; }],
  firenze: ["L'ultimo tocco di colore, davanti a tutti.", P => `<path d="M-206 34C-220-90-90-170 50-160 180-150 236-60 200 30 172 100 120 66 84 88 40 116 86 170 10 180-110 190-196 130-206 34Z" fill="url(#gWd)" stroke="#a8743c" stroke-width="4"/><path d="M-190 24C-200-80-84-154 46-146" stroke="#d9a566" stroke-opacity=".5" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="84" cy="26" rx="32" ry="24" fill="#0b0809"/>${[[-128, 6, 38, "#f0c23c"], [-96, -76, 34, "#c23a2e"], [-14, -106, 36, "#2d5fa8"], [74, -98, 32, "#3f8a55"], [144, -44, 28, "#f3e9d6"], [-84, 94, 38, "#7b3f8d"], [-4, 116, 28, "#8a5a30"]].map(([x, y, r, c]) => `<path d="M${x - r} ${y}C${x - r} ${y - r * 1.2} ${x + r * .6} ${y - r * 1.1} ${x + r} ${y - 4}S${x + r * .3} ${y + r} ${x - r * .3} ${y + r * .8} ${x - r} ${y + r * .4} ${x - r} ${y}Z" fill="${c}"/><path d="M${x - r * .5} ${y - r * .4}q${r * .4}-${r * .3} ${r * .8} 0" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}<g class="pbrush"><path d="M-118-8C-96-40-70-44-58-52L-44-38C-52-26-60 2-94 14Z" fill="#f0c23c"/><path d="M-62-54L-42-34L-14-60-36-82Z" fill="url(#gMt)"/><path d="M-38-80L190-262Q214-274 206-250L-16-60Z" fill="#8a4a24" stroke="#d9a566" stroke-width="3"/></g>`],
  olimpo: ["Un decreto inciso nel bronzo. All'alba sarà eterno.", P => `${R_(12, j => `<path class="pray" d="M0 0L${n1(Math.cos(j * .5236) * 330)} ${n1(Math.sin(j * .5236) * 330)}" stroke="${P.glow}" stroke-width="3" opacity=".35"/>`)}<path d="M-130-116Q0-196 130-116V190H-130Z" fill="#8a5a2c" stroke="url(#gAu)" stroke-width="9"/><path d="M-106-102Q0-168 106-102V168H-106Z" fill="none" stroke="#e6bb5e" stroke-opacity=".5" stroke-width="3"/>${["ΖΕΥΣ", "ΔΙΟΣ", "ΝΟΜΟΣ", "ΑΙΕΙ"].map((t, j) => `<text class="plet" style="--d:${(.5 + j * .5).toFixed(1)}s" y="${-50 + j * 56}" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="46" letter-spacing="7" fill="#ffe6a0">${t}</text>`).join("")}<path class="pbolt" d="M96-250L-58-14H22L-92 226 112-44H30L156-250Z" fill="url(#gAu)" stroke="#fffbe0" stroke-width="5" stroke-linejoin="round"/>`],
  circo: ["Doni veri, e una notizia che cambierà la vita di tutti.", P => `<ellipse cy="190" rx="220" ry="26" fill="#000" opacity=".4"/><path d="M-118 168L-136-96H136L118 168Q0 200-118 168Z" fill="#23202c"/><path d="M40-96H136L118 168Q90 184 50 186Z" fill="#000" opacity=".35"/><path d="M-122 110L-126 60Q0 90 126 60L122 110Q0 142-122 110Z" fill="url(#gRd)"/><ellipse cy="-96" rx="136" ry="30" fill="#0c0a12"/><path d="M-232-96C-190-160 190-160 232-96 190-40-190-40-232-96ZM-136-96C-110-70 110-70 136-96 110-122-110-122-136-96Z" fill="#2f2b3b" fill-rule="evenodd"/><ellipse class="pshine" cy="-100" rx="120" ry="22" fill="${P.win}" opacity=".5"/>${R_(11, j => `<path class="ppop" style="--x:${n1((j - 5) * 44)}px;--y:${-190 - (j * 53) % 130}px;--d:${(j * .22).toFixed(2)}s" d="${starP(j % 3 ? 15 : 24, .42, 5)}" fill="${["#ffd890", "#ff7b6b", "#8fd3ff", "#fff"][j % 4]}"/>`)}<g class="pwand"><path d="M150 40L262-120" stroke="#0c0a12" stroke-width="17" stroke-linecap="round"/><path d="M150 40L170 11M242-91L262-120" stroke="#f8f2e4" stroke-width="17" stroke-linecap="round"/></g>`],
  vigilanti: ["L'eroe che nessuna arma può ferire va in pensione.", P => `<circle r="226" fill="#1a2438" stroke="#7d8dab" stroke-width="7"/><circle r="186" fill="#24324e" stroke="#4d5f82" stroke-width="5"/>${R_(12, j => `<circle cx="${n1(Math.cos(j * .5236) * 206)}" cy="${n1(Math.sin(j * .5236) * 206)}" r="9" fill="url(#gMt)"/>`)}<g class="pdial">${R_(30, j => `<path d="M${n1(Math.cos(j * .2094) * 168)} ${n1(Math.sin(j * .2094) * 168)}L${n1(Math.cos(j * .2094) * (j % 5 ? 156 : 144))} ${n1(Math.sin(j * .2094) * (j % 5 ? 156 : 144))}" stroke="${P.win}" stroke-width="4"/>`)}</g><path d="M0-134L116-92V0C116 78 52 122 0 146-52 122-116 78-116 0V-92Z" fill="url(#gAu)" stroke="#fff3cc" stroke-width="4"/><path d="M0-108L94-74V0C94 62 42 98 0 118-42 98-94 62-94 0V-74Z" fill="#17336b"/><path d="M0-108L94-74V0C94 62 42 98 0 118Z" fill="#0f2450"/><path class="pshine" d="M0 34L-70 34 0-78 70 34ZM-70 48H70L50 66H-50Z" fill="url(#gAu)"/><path d="M-78 34Q0-30 78 34" fill="none" stroke="#fff3cc" stroke-width="5"/><path class="pscan" d="M-190 0H190" stroke="#7ff" stroke-width="5" opacity=".7"/>`],
  arcanta: ["Ogni sette anni, sette incantesimi. Stanotte l'orologio si ferma.", P => `<circle r="222" fill="#1c1640" stroke="url(#gAu)" stroke-width="13"/><circle r="176" fill="#efe6d0"/><circle r="176" fill="none" stroke="#7d5c26" stroke-width="4"/>${R_(12, j => `<text x="${n1(Math.sin(j * .5236) * 146)}" y="${n1(-Math.cos(j * .5236) * 146 + 11)}" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="32" fill="#2a1f52">${["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"][j]}</text>`)}${R_(7, j => `<g class="prune" style="--d:${(j * .3).toFixed(1)}s"><path d="${starP(16, .4, [3, 4, 5, 6, 4, 5, 6][j])}" transform="translate(${n1(Math.sin(j * .8976) * 199)} ${n1(-Math.cos(j * .8976) * 199)})" fill="${["#ff8f6b", "#8fd3ff", "#b39cff", "#ffe08a", "#8ff0b0", "#ff9fd8", "#fff"][j]}"/></g>`)}<path d="${starP(84, .36, 8)}" fill="none" stroke="#b9a06a" stroke-width="3"/><path class="phm" d="M-6 24L0-128L6 24Z" fill="#2a1f52"/><path class="phh" d="M-8 20L0-88L8 20Z" fill="#b8142c"/><circle r="13" fill="url(#gAu)"/>`]
};
/* come si presenta la vittima nel suo ritratto */
const VLOOK = { nando: ["m", "grembiule bianco, baffi scuri, capelli argentate"], villa: ["m", "frac nero, baffi, monocolo, capelli argentate"], porto: ["m", "smoking bianco, papillon, biond"], rifugio: ["m", "giacca blu, cravatta rossa, occhiali"], lune: ["m", "tunica grigia con stelle, cappello a punta, barba bianca"], nozze: ["m", "completo blu, cravatta oro, baffi"], titano: ["f", "tuta bianca, orecchini, capelli argentate"], west: ["m", "redingote nera, cappello, barba bianca"], pompei: ["m", "tunica bianca, toga rossa, corona d'alloro"], tortuga: ["m", "giacca rossa, tricorno, barba lunga"], venezia: ["m", "giacca viola, tricorno, mantello nero"], rimini: ["m", "completo bianco, catena d'oro, occhiali da sole, baffi"], castello: ["m", "frac nero, mantello rosso"], berlino: ["m", "divisa verde, medagli, baffi"], dolcevita: ["f", "abito nero, perle, capelli sciolti"], luxor: ["m", "completo beige, casco colonial, baffi"], firenze: ["m", "tunica marrone, berretto rosso, barba"], olimpo: ["m", "tunica bianca, toga oro, corona, barba bianca"], circo: ["m", "frac rosso, cilindro, baffi"], vigilanti: ["m", "tuta blu, mantello oro, biond"], arcanta: ["m", "tunica viola con stelle, cappello a punta, barba bianca"], canto: ["m", "frac nero, baffi, monocolo"], giuramento: ["m", "tunica verde, mantello grigio, barba bianca, cappuccio"], inverno: ["m", "tunica azzurra, mantello bianco, barba bianca"], incantesimo: ["m", "tunica viola con stelle, occhiali, cappello a punta, barba"] };
const victimBust = c => { const v = VLOOK[c.id] || ["m", "completo nero"]; return bust({ id: c.id + "v", g: v[0], look: v[1] }); };
/* ritratto della vittima: una cornice dorata che a metà scena si spegne, si incrina e si storce */
function ritrHTML(c, P) {
  return `<div class="iwall" style="background:radial-gradient(70% 80% at 50% 42%,${P.bot},${P.top} 85%)"><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="pDam" width="120" height="160" patternUnits="userSpaceOnUse"><path d="M60 10C84 40 92 58 60 84 28 58 36 40 60 10ZM60 84V150M60 100C84 100 96 118 90 140M60 100C36 100 24 118 30 140M0 90C24 120 32 138 0 164M120 90C96 120 88 138 120 164" fill="none" stroke="${P.glow}" stroke-opacity=".13" stroke-width="3"/></pattern></defs><rect width="1600" height="900" fill="url(#pDam)"/><path d="M0 760H1600V780H0Z" fill="${P.near}" opacity=".7"/>${[360, 1240].map((x, j) => `<g transform="translate(${x} 420)"><circle cy="-60" r="300" fill="url(#gHl)"/><path d="M0 60V10Q0-6 20-6M0 40q-30 0-30-30" stroke="url(#gAu)" stroke-width="9" fill="none"/><rect x="-10" y="-50" width="20" height="56" fill="#efe5cd"/><path class="iflame" style="--d:${j * .4}s" d="M0-108C15-84 13-68 0-54-13-68-15-84 0-108Z" fill="#ffd27a"/></g>`).join("")}${PG}</svg></div>
  <div class="iritr"><div class="irin"><svg viewBox="0 0 360 440" aria-hidden="true"><path d="M180 6C230-4 262 26 300 30 348 34 354 84 350 130 366 200 366 250 350 310 354 372 340 408 296 410 250 412 230 440 180 434 130 440 110 412 64 410 20 408 6 372 10 310-6 250-6 200 10 130 6 84 12 34 60 30 98 26 130-4 180 6Z" fill="url(#gAu)" stroke="#6f4a14" stroke-width="4"/><ellipse cx="180" cy="220" rx="142" ry="178" fill="#5a3a12"/><ellipse cx="180" cy="220" rx="134" ry="170" fill="${P.mid}"/><ellipse cx="180" cy="190" rx="134" ry="140" fill="url(#gHl)"/>${R_(28, j => `<circle cx="${n1(180 + Math.cos(j * .2244) * 152)}" cy="${n1(220 + Math.sin(j * .2244) * 188)}" r="4.6" fill="#fff0be" stroke="#8a5a1c" stroke-width="1.5"/>`)}</svg><div class="irbu">${victimBust(c)}</div><svg class="ircr" viewBox="0 0 360 440" aria-hidden="true"><path pathLength="1" d="M232 88L206 150 226 190 178 232 196 282 150 330M206 150L150 134 112 166M178 232L112 252 82 300M226 190L286 206"/></svg></div></div>`;
}
/* la parete dei sospetti: ritratti appuntati e un filo rosso che li lega tutti alla stessa domanda */
function filiHTML(c, P) {
  const cs = c.chars.filter(x => x.core).slice(0, 8), pos = [[14, 14], [33, 4], [66, 3], [86, 15], [88, 55], [67, 67], [33, 68], [13, 54]], r = IR(cardKey(c.id));
  const pts = pos.map(([x, y]) => [x * 16, y * 9]), q = [800, 315], ln = (a, b) => `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 26} ${b[0]} ${b[1]}`;
  const th = [[0, 1], [1, 3], [3, 4], [4, 5], [5, 7], [7, 0]].map(([a, b]) => ln(pts[a], pts[b])).concat(pts.map(a => ln(a, q)));
  return `<div class="iwall" style="background:radial-gradient(60% 70% at 50% 48%,#5b3d2a,#24160f 90%)"></div><div class="ifili icam cam-pull"><div class="ibrd"><svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">${th.map((d, j) => `<path pathLength="1" vector-effect="non-scaling-stroke" style="--d:${(.5 + j * .2).toFixed(2)}s" d="${d}"/>`).join("")}</svg>
  ${cs.map((x, j) => `<figure style="left:${pos[j][0]}%;top:${pos[j][1]}%;--r:${((r() - .5) * 14).toFixed(1)}deg;--d:${(j * .12).toFixed(2)}s"><i></i>${bust(x)}</figure>`).join("")}<figure class="qq" style="left:50%;top:35%;--r:-2deg;--d:1.6s"><i></i><b>?</b></figure></div></div>`;
}
/* prima inquadratura: qualcosa in primissimo piano che si apre e lascia passare la camera */
const FRMS = {
  drape: P => [-1, 1].map(f => `<g class="${f < 0 ? "fL" : "fR"}"><path d="M${800 + f * -10}-20${R_(7, j => `Q${800 + f * (40 + j * 130)} ${460 + (j % 2) * 60} ${800 + f * (j * 130 + 10)} 940L${800 + f * ((j + 1) * 130 + 10)} 940Q${800 + f * (100 + j * 130)} 460 ${800 + f * ((j + 1) * 128)}-20`)}Z" fill="#4a0b18"/>${R_(8, j => `<path d="M${800 + f * (j * 124 + 20)}-20Q${800 + f * (j * 124 + 64)} 460 ${800 + f * (j * 126 + 30)} 940" stroke="${j % 2 ? "#7c1a2c" : "#25040b"}" stroke-width="${j % 2 ? 26 : 44}" fill="none" opacity=".75"/>`)}<path d="M${800 + f * 4}-20V940" stroke="url(#gAu)" stroke-width="9"/></g>`).join(""),
  blinds: P => R_(15, j => `<g class="fB" style="--d:${(j * .04).toFixed(2)}s"><rect x="-10" y="${j * 62 - 8}" width="1620" height="58" fill="#151823" stroke="#4a5064" stroke-width="2"/></g>`) ,
  hatch: P => [-1, 1].map(f => `<g class="${f < 0 ? "fL" : "fR"}"><path d="M800-20V340L${800 + f * 60} 400V500L800 560V940H${800 + f * 840}V-20Z" fill="#1b2433" stroke="#51607a" stroke-width="7"/><path d="M${800 + f * 160}-20V940M${800 + f * 420}-20V940" stroke="#0d131e" stroke-width="12"/><path d="M${800 + f * 60} 400V500" stroke="${P.glow}" stroke-width="11"/><path d="M${800 + f * 220} 200h${f * 150}M${800 + f * 220} 226h${f * 90}" stroke="${P.glow}" stroke-width="7" opacity=".6"/>${R_(8, j => `<circle cx="${800 + f * 190}" cy="${60 + j * 110}" r="9" fill="#51607a"/>`)}</g>`).join(""),
  saloon: P => [-1, 1].map(f => `<g class="${f < 0 ? "fL" : "fR"} fsw"><path d="M${800 + f * 6} 330Q${800 + f * 200} 200 ${800 + f * 420} 230V760Q${800 + f * 200} 790 ${800 + f * 6} 700Z" fill="url(#gWd)" stroke="#1c0f0a" stroke-width="7"/>${R_(8, j => `<path d="M${800 + f * 48} ${392 + j * 38}L${800 + f * 380} ${352 + j * 44}" stroke="#2a160c" stroke-width="13"/>`)}</g><path d="M${800 + f * 430}-20H${800 + f * 860}V940H${800 + f * 430}Z" fill="#1a0f0a"/>`).join(""),
  rocks: P => `<g class="fL"><path d="M-40-20H620C560 90 600 160 520 250 580 340 470 420 500 540 430 640 520 760 440 940H-40Z" fill="${P.near === "#d9cbe8" ? "#241a3c" : P.near}"/><path d="M620-20C560 90 600 160 520 250 580 340 470 420 500 540 430 640 520 760 440 940" fill="none" stroke="${P.glow}" stroke-opacity=".4" stroke-width="5"/></g><g class="fR"><path d="M1640-20H1000C1050 70 990 170 1070 260 1010 350 1120 430 1080 560 1160 660 1060 780 1150 940H1640Z" fill="${P.near === "#d9cbe8" ? "#241a3c" : P.near}"/><path d="M1000-20C1050 70 990 170 1070 260 1010 350 1120 430 1080 560 1160 660 1060 780 1150 940" fill="none" stroke="${P.glow}" stroke-opacity=".4" stroke-width="5"/></g>`,
  gate: P => [-1, 1].map(f => `<g class="${f < 0 ? "fL" : "fR"}">${R_(12, j => `<path d="M${800 + f * (20 + j * 62)} 940V${150 - Math.abs(6 - j) * -9}l-10-26 10-34 10 34-10 26" stroke="#04050a" stroke-width="13" fill="#04050a"/>`)}<path d="M${800 + f * 10} 260H${800 + f * 760}M${800 + f * 10} 640H${800 + f * 760}" stroke="#04050a" stroke-width="15"/><path d="M${800 + f * 40} 450c${f * 60}-110 ${f * 180}-110 ${f * 180} 0s${f * -120} 90 ${f * -100} 0M${800 + f * 700} 450c${f * -60}-110 ${f * -180}-110 ${f * -180} 0s${f * 120} 90 ${f * 100} 0" stroke="#04050a" stroke-width="10" fill="none"/></g>`).join("")
};
const FRMK = { historic: "drape", modern: "drape", noir: "blinds", scifi: "hatch", western: "saloon", fantasy: "rocks", supernatural: "gate" };
const TRS = { modern: "sweep", noir: "sweep", historic: "fade", western: "fade", fantasy: "iris", supernatural: "blur", scifi: "iris" };
const openingLines={
 nando:"Da trent’anni Nando serve l’ultima carbonara. Stasera si siede con voi.",
 villa:"Sul lago di Como il 1925 ha ancora poche ore da vivere.",
 porto:"A Portofino gli applausi arrivano fino al mare. A cena si parla a bassa voce.",
 rifugio:"A quota duemilaquattrocento la neve ha già coperto la strada. È la Vigilia.",
 lune:"L’ultima volta che le tre lune si sono allineate, nessuno di voi era nato.",
 nozze:"In Valle d’Itria le luci tra gli ulivi restano accese fino all’alba. Anche quelle degli sposi.",
 titano:"Kronos-7 compie un altro giro attorno a Titano. La Terra è lontana.",
 west:"Il primo treno è arrivato a Silver Creek. Al saloon offre il Colonnello.",
 pompei:"A Pompei il vino di Lucio Cecilio Vero scorre generoso. È tempo di elezioni.",
 tortuga:"Vent’anni di prigione. Una notte di tempesta. Crowe è tornato a Tortuga.",
 venezia:"Sul Canal Grande è giovedì grasso. A Ca’ Morosini, chi riconoscereste senza maschera?",
 rimini:"Ferragosto al Paradise. Per farsi sentire bisogna avvicinarsi molto.",
 castello:"Sui Carpazi è scesa la neve. Il conte vi aspetta per Ognissanti.",
 berlino:"A Berlino è ancora il 12 agosto. Domattina attraversare la strada sarà un’altra storia.",
 dolcevita:"Roma ha appena visto il film. Ora i fotografi aspettano Lea.",
 luxor:"Nella Valle dei Re una tomba ha riaperto gli occhi dopo millenni.",
 firenze:"Firenze prepara il rogo delle vanità. Che cosa salvereste dal fuoco?",
 olimpo:"Al banchetto dell’equinozio Zeus ha deciso di mettere le cose per iscritto. Nel bronzo.",
 circo:"Da trent’anni il tendone si alza sulla pianura. Il segreto del circo viaggia con lui.",
 vigilanti:"Milano brilla sotto la Torre Aurora. I suoi protettori sono tutti quassù.",
 arcanta:"Sette anni di attesa. Stasera i maestri di Arcanta uniranno le loro voci.",
 canto:"Seicento anni dopo la morte di Dante, a Ravenna si alza il sipario.",
 giuramento:"Nella rocca tra le nebbie c’è un solo anello. Attorno, molti giuramenti.",
 inverno:"A Cair Paravel è la prima notte di primavera. Il ricordo dell’inverno dura ancora.",
 incantesimo:"Il professor Thorne sta per presentare il Codice. Nella Sala Grande cala il silenzio."
};
function introScenes(c) {
 const scenes=fullIntro(c);
 return scenes.map((s,i)=>({...s,cap:i===0?openingLines[c.id]||s.cap:s.cap,t:s.title?s.t:Math.max(3600,1550+((i===0?openingLines[c.id]:s.cap)||"").length*59)}));
}
function fullIntro(c) {
  const I = SETS[c.id] || SETS.nando;
  const ritr = { ritr: 1, kick: c.vittima.nome, cap: c.vittima.desc.split(/(?<=[.!?])\s/)[0], tr: "blur", t: 6200 }, fili = { fili: 1, cap: "Tutti hanno qualcosa da nascondere.", tr: "sweep", t: 5600 };
  if (SEQ[c.id]) { const q = SEQ[c.id].slice(), at = q.findIndex(x => x.cast) + 1; q.splice(at, 0, ritr); if (q.length < 10) q.splice(q.length - 2, 0, fili); return q; }
  const d = c.steps.find(s => s.k === "delitto") || {}, dc = d.cine || [["question", ""]], last = dc[dc.length - 1], base = { sky: I.sky, far: I.far, mid: I.mid, near: I.near };
  return [
    Object.assign({}, base, { cam: "fly", frame: FRMK[I.style] || "drape", kick: c.place, cap: c.era, fx: I.fx, light: I.light, t: 6400 }),
    PROP[c.id] ? { prop: 1, cap: PROP[c.id][0], cam: "push", fx: "dust", tr: TRS[I.style], t: 5800 } : null,
    ritr,
    Object.assign({}, base, { cast: 1, dim: 2, cap: I.cast || "Ognuno ha un segreto. Uno solo ha un piano.", tr: "fade" }),
    Object.assign({}, base, { dim: 1, motif: dc[0][0], cap: dc[0][1], cam: "drift", fx: I.fx, light: dc[0][0] === "blackout" ? "blackout" : dc[0][0] === "lightning" ? "flash" : "flicker", tr: TRS[I.style], t: 5200 }),
    fili,
    Object.assign({}, base, { dim: 2, motif: last[0] === "body" ? "question" : last[0], cap: "Qualcuno, a questa tavola, sa come è andata davvero.", light: "blackout", cam: "pull", tr: "dark", t: 5400 }),
    Object.assign({}, base, { title: 1, dim: 2, fx: I.fx })
  ].filter(Boolean);
}

/* --- costruzione di una scena --- */
let IUID = 0;
const IL = (inner, par) => `<svg viewBox="0 0 1600 900" preserveAspectRatio="${par || "xMidYMax slice"}" aria-hidden="true">${inner}</svg>`;
function sceneHTML(c, sc, k) {
  const I = SETS[c.id] || SETS.nando, P = I.pal, u = "i" + (++IUID), sk = sc.sky || I.sky || {}, far = sc.far || [], mid = sc.mid || [], near = sc.near || [];
  const defs = `<defs><radialGradient id="ISh"><stop offset="0" stop-color="${P.glow}" stop-opacity=".35"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient></defs>`;
  const interior = mid[0] === "stage" || mid[0] === "hall";
  let h = `<div class="icam cam-${sc.cam || "drift"}">`;
  if (!sc.prop && !sc.ritr && !sc.fili) h += `<div class="ily l0">${IL(lSky(sk, P, u) + (interior ? "" : iHaze(P, u)), "xMidYMid slice")}</div>`;
  if (far[0] && !interior) h += `<div class="ily l1">${IL(lFar(far[0], far[1] || {}, P, u) + `<defs><radialGradient id="${u}fh"><stop offset="0" stop-color="${P.glow}" stop-opacity=".5"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient></defs>`)}</div>`;
  if (mid[0]) h += `<div class="ily l2">${IL((MIDS[mid[0]] || MIDS.castle)(mid[1] || {}, P))}</div>`;
  if (near[0]) h += `<div class="ily l3">${IL(lNear(near[0], near[1] || {}, P))}</div>`;
  if (sc.prop) h += `<div class="iwall" style="background:radial-gradient(55% 60% at 50% 46%,${P.bot},${P.top} 90%)"></div><div class="ily iprop"><svg viewBox="-330 -300 660 790" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${defs + PG}<circle r="430" fill="url(#ISh)"/><g class="iprin">${PROP[c.id][1](P)}</g></svg></div>`;
  if (sc.frame && !RM()) h += `<div class="ily l4">${IL(PG + FRMS[sc.frame](P), "xMidYMid slice")}</div>`;
  if (sc.obj) h += `<div class="ily l2 io">${IL(defs + IOBJ[sc.obj](P) + (sc.extra ? IOBJ[sc.extra](P) : ""), "xMidYMid meet")}</div>`;
  h += `</div>`;
  if (sc.ritr) h += ritrHTML(c, P);
  if (sc.fili) h += filiHTML(c, P);
  if (sc.dim) h += `<div class="idim d${sc.dim}"></div>`;
  if (sc.motif) h += `<div class="imot">${SVC((MOT[sc.motif] || MOT.question)())}</div>`;
  if (sc.fx && !RM() && P.fx) h += ifxHTML(sc.fx);
  (sc.light || "").split(" ").filter(Boolean).forEach(l => { h += `<div class="ilt lt-${l}"></div>`; });
  if (sc.cast) {
    const cs = c.chars.filter(x => x.core).slice(0, 10);
    h += `<div class="icast n${cs.length}">${cs.map((x, j) => `<figure style="--d:${(.3 + j * .2).toFixed(2)}s;--r:${((j - (cs.length - 1) / 2) * 1.6).toFixed(1)}deg"><span class="icard">${bust(x)}</span><figcaption><b>${esc(x.n)}</b><span>${esc(x.r)}</span></figcaption></figure>`).join("")}</div>`;
  }
  if (sc.title) h += titleHTML(c, I);
  return `<div class="isc tr-${sc.tr || "fade"} ${(sc.light || "").split(" ").filter(Boolean).map(l => "L-" + l).join(" ")} ${sc.title ? "ititle-sc" : ""} ${sc.cast ? "icast-sc" : ""}" style="--dur:${((sc.t || 5200) / 1000 + 1.6).toFixed(1)}s">${h}</div>`;
}
function titleHTML(c, I) {
  const desc = I.line || (c.premise || "").split(/(?<=[.!?])\s/)[0];
  return `<div class="ititle"><p class="ik">${isArc(c) ? `<span class="ib">${SIGIL}Arcano</span>` : ""}${esc(c.place)}</p><h2 aria-label="${esc(c.title)}">${(() => { let j = 0; return c.title.split(" ").map(w => `<span class="iw">${Array.from(w).map(ch => `<span style="--d:${(.2 + (j++) * .045).toFixed(2)}s">${esc(ch)}</span>`).join("")}</span>`).join(" "); })()}</h2><p class="isub">${esc(c.sub)}</p><p class="idesc">${esc(desc)}</p><div class="irow"><button class="btn main" data-a="intro-enter">Entra nel mistero <span class="ar">→</span></button><button class="btn" data-a="intro-again">Rivedi</button></div>${c.fan ? `<p class="ifan">${esc(c.fan)}</p>` : ""}</div>`;
}
function ifxHTML(t) {
  const r = IR(t.length * 31 + 7), n = t === "rain" ? 60 : t === "stars" ? 40 : 34;
  return `<div class="ifx fx-${t}" aria-hidden="true">${R_(n, () => `<i style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 100).toFixed(1)}%;--d:${(-r() * 8).toFixed(2)}s;--s:${(.6 + r() * .9).toFixed(2)};--x:${((r() - .5) * 60).toFixed(0)}px"></i>`)}</div>`;
}

/* ---------- copertine: la scena dell'introduzione composta in un solo quadro ---------- */
const POSTERS = {};
function posterOf(c, live) {
  if (!POSTERS[c.id]) {
    const I = SETS[c.id] || SETS.nando, P = I.pal, sq = SEQ[c.id], sc = sq ? (c.id === "canto" ? sq[2] : sq[0]) : I, u = "@@";
    const far = sc.far || [], mid = sc.mid || [], near = sc.near || [], inside = mid[0] === "stage" || mid[0] === "hall", halo = (id, o) => `<radialGradient id="${id}"><stop offset="0" stop-color="${P.glow}" stop-opacity="${o}"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>`;
    POSTERS[c.id] = (`<defs>${halo("ISh", .35)}${halo(u + "fh", .5)}</defs>` + lSky(sc.sky || I.sky || {}, P, u) + (inside ? "" : iHaze(P, u))
      + (far[0] && !inside ? lFar(far[0], far[1] || {}, P, u) : "") + (mid[0] ? (MIDS[mid[0]] || MIDS.castle)(mid[1] || {}, P) : "")
      + (near[0] ? lNear(near[0], near[1] || {}, P) : "") + (sc.obj ? IOBJ[sc.obj](P) : "")).replace(/ISh/g, u + "sh");
  }
  return `<svg class="post ${live ? "live" : ""}" viewBox="300 60 1000 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${POSTERS[c.id].replace(/@@/g, "po" + (++IUID))}</svg>`;
}

/* --- il lettore --- */
let IN = null;
function playIntro(c, from) {
  if (IN || CN) return;
  const el = document.getElementById("intro"), scenes = introScenes(c), I = SETS[c.id] || SETS.nando, prev = document.activeElement, rm = RM() || !P.cine;
  el.className = "intro st-" + (I.style || "fantasy") + (rm ? " rm" : "");
  el.style.setProperty("--acc", accOf(c)); el.style.setProperty("--ig", I.pal.glow);
  el.setAttribute("aria-label", "Introduzione: " + c.title);
  el.innerHTML = `<div class="istage"></div><div class="ivig"></div><div class="igrain"></div><div class="ibars"><i></i><i></i></div><p class="icap" aria-live="polite"></p><div class="iprog">${scenes.map(() => "<i><b></b></i>").join("")}</div><button class="iskip" data-a="intro-skip">Salta l'introduzione <span aria-hidden="true">›</span></button><p class="ihint">${rm ? "Tocca per andare avanti" : "Tocca per andare avanti · Esc per saltare"}</p>`;
  el.hidden = false; document.body.classList.add("intro-on");
  const stg = el.querySelector(".istage"), cap = el.querySelector(".icap"), bars = el.querySelectorAll(".iprog i");
  let k = -1, tm = 0, paused = false;
  const show = () => {
    const sc = scenes[k];
    bars.forEach((b, j) => { b.className = j < k ? "done" : j === k ? "on" : ""; b.style.setProperty("--t", ((sc.t || 5200) / 1000) + "s"); });
    stg.insertAdjacentHTML("beforeend", sceneHTML(c, sc, k));
    const all = stg.querySelectorAll(".isc"), cur = all[all.length - 1];
    if (all.length > 1) setTimeout(() => { [...stg.querySelectorAll(".isc")].slice(0, -1).forEach(x => x.remove()); }, 1700);
    const m = cur.querySelector(".imot svg"); if (m) drawPrep(m);
    auScene(sc, (sc.t || 5200) + 1600, c);
    requestAnimationFrame(() => cur.classList.add("on"));
    el.classList.toggle("at-title", !!sc.title); el.classList.toggle("at-cast", !!sc.cast);
    const t = sc.title ? "" : sc.cap || "";
    cap.innerHTML = t ? (sc.kick ? `<span class="ikick">${esc(sc.kick)}</span>` : "") + `<span class="itx">${typed(t)}</span>` : "";
    cap.setAttribute("aria-label", (sc.kick ? sc.kick + ". " : "") + t);
    clearTimeout(tm);
    if (sc.title) { const b = cur.querySelector("[data-a=intro-enter]"); setTimeout(() => { try { b.focus({ preventScroll: true }); } catch (e) {} }, 600); return; }
    if (!rm && !paused) tm = setTimeout(next, sc.t || 5200);
  };
  const next = () => { if (k < scenes.length - 1) { k++; show(); } };
  const back = () => { if (k > 0) { k--; show(); } };
  const end = enter => {
    if (!IN) return; clearTimeout(tm); IN = null; P.intro = P.intro || {}; P.intro[c.id] = 1; saveP();
    if (enter) { auStopSfx(); auSfx("end", { root: rootOf(c) - 12 }); } else auStopSfx();
    auOver(null);
    el.classList.add("out");
    setTimeout(() => {
      el.hidden = true; el.className = "intro"; el.innerHTML = ""; document.body.classList.remove("intro-on"); fxStart();
      if (enter && location.hash !== "#storia-" + c.id) location.hash = "#storia-" + c.id;
      else if (enter) { scrollTo(0, 0); const h = document.querySelector("#view h1"); if (h) { h.setAttribute("tabindex", "-1"); try { h.focus({ preventScroll: true }); } catch (e) {} } }
      else if (prev && prev.focus && document.contains(prev)) try { prev.focus({ preventScroll: true }); } catch (e) {}
    }, 520);
  };
  const vis = () => { if (document.hidden) { paused = true; clearTimeout(tm); } else if (paused) { paused = false; const sc = scenes[k]; if (!rm && sc && !sc.title) tm = setTimeout(next, 2400); } };
  document.addEventListener("visibilitychange", vis);
  IN = { next, back, end: e => { document.removeEventListener("visibilitychange", vis); end(e); }, again: () => { auStopSfx(); k = -1; next(); }, title: () => !!(scenes[k] || {}).title };
  auOver({ a: c.id });
  next();
  try { el.focus({ preventScroll: true }); } catch (e) {}
}
function introAuto(c) {
  if (!c || !P.cine || RM() || IN || CN) return;
  if ((P.intro || {})[c.id]) return;
  setTimeout(() => { if (cur === "storia" && location.hash === "#storia-" + c.id) playIntro(c); }, 450);
}

/* ---------- suono: un solo motore per tutto il sito ----------
   Atmosfere ed effetti sono sintetizzati dal vivo con la Web Audio API,
   non c'è nessun file da scaricare. Due canali indipendenti (effetti, atmosfere) confluiscono
   in un volume generale che ha sempre l'ultima parola. Nuove atmosfere:
   una voce in AMBL e AMB; nuovi effetti: una funzione in SFX. */
const AU = { ctx: null, M: null, bus: {}, amb: null, live: new Set(), timers: new Set(), cache: new Map(), over: null, view: null, ready: false };
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const auOn = () => !!(P.snd && P.snd.on && AU.ctx && AU.ctx.state === "running");
function ramp(p, v, sec, at) { const t = at || AU.ctx.currentTime; try { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + Math.max(.01, sec)); } catch (e) {} }
function auLater(ms, fn) { const id = setTimeout(() => { AU.timers.delete(id); fn(); }, ms); AU.timers.add(id); return id; }
function auClearLater() { AU.timers.forEach(clearTimeout); AU.timers.clear(); }

/* --- avvio: solo dopo un gesto dell'utente --- */
/* su iPhone l'audio Web segue l'interruttore del silenzioso: chiediamo la categoria «riproduzione»
   (API audioSession) o, sui sistemi più vecchi, teniamo vivo un elemento <audio> muto avviato dal tocco */
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let SIL = null;
function auSession() {
  try { if (navigator.audioSession && navigator.audioSession.type !== "playback") navigator.audioSession.type = "playback"; } catch (e) {}
  if (!IOS || navigator.audioSession) return;
  if (!SIL) { const n = 800, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => [...t].forEach((ch, i) => b[o + i] = ch.charCodeAt(0)); w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, "data"); v.setUint32(40, n, true); b.fill(128, 44); SIL = new Audio(URL.createObjectURL(new Blob([b], { type: "audio/wav" }))); SIL.loop = true; SIL.setAttribute("playsinline", ""); }
  const p = SIL.play(); if (p && p.catch) p.catch(() => {});
}
function auInit() {
  auSession();
  if (AU.ctx) { if (AU.ctx.state !== "running") { const p = AU.ctx.resume(); if (p && p.then) p.then(auSync).catch(() => {}); } return true; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  let c; try { c = new AC({ latencyHint: "playback" }); } catch (e) { c = new AC(); }
  AU.ctx = c;
  c.onstatechange = () => { sndSync(); setSync(); if (c.state === "running") auSync(); };
  const comp = c.createDynamicsCompressor(); comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 3.5; comp.attack.value = .01; comp.release.value = .3; comp.connect(c.destination);
  AU.M = c.createGain(); AU.M.gain.value = 0; AU.M.connect(comp);
  const rev = c.createConvolver(); rev.buffer = irBuf(3.4, 2.6); const rg = c.createGain(); rg.gain.value = .8; rev.connect(rg); rg.connect(AU.M);
  [["sfx", .45], ["amb", .12]].forEach(([k, send]) => { const g = c.createGain(); g.gain.value = 0; g.connect(AU.M); const s = c.createGain(); s.gain.value = send; g.connect(s); s.connect(rev); AU.bus[k] = g; });
  AU.ready = true;
  if (c.state !== "running") c.resume().then(auSync).catch(() => {});
  auApply(); auSync();
  return true;
}
function irBuf(sec, decay) {
  const c = AU.ctx, n = Math.floor(c.sampleRate * sec), b = c.createBuffer(2, n, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay) * (i < 400 ? i / 400 : 1); }
  return b;
}
/* --- volumi: il generale ha la precedenza su tutto --- */
function auApply() {
  if (!AU.ctx) return;
  const s = P.snd, f = .25;
  ramp(AU.M.gain, s.on ? s.vol : 0, s.on ? .6 : .06);
  ramp(AU.bus.sfx.gain, s.sfx ? s.sfxV * .9 : 0, f);
  ramp(AU.bus.amb.gain, s.amb ? s.ambV * .7 : 0, f);
  if(score)ramp(score.bus.gain,s.musicV,.2);
  if (!s.sfx || !s.on) auStopSfx();
  if (!s.on) { auStopAll(.06); if (SIL) SIL.pause(); setTimeout(() => { if (!P.snd.on && AU.ctx && AU.ctx.state === "running") AU.ctx.suspend(); }, 160); }
}
function auStopAll(f) { stopScore(); if (AU.amb) { AU.amb.stop(f); AU.amb = null; } auStopSfx(); auClearLater(); }

/* --- scene sonore: cosa suona dove ---
   view = la pagina; over = un'introduzione o una cinematica che si apre sopra la pagina */
function auView(v) { AU.view = v; auSync(); }
function auOver(o) { AU.over = o; auSync(); }
let score=null;
function stopScore(){
 if(!score)return;
 clearTimeout(score.timer);const bus=score.bus;ramp(bus.gain,0,.7);setTimeout(()=>bus.disconnect(),950);score=null;
}
function scoreSync(id){
 const c=AU.ctx,enabled=P.snd.music&&P.snd.on&&!document.hidden&&["home","storie","storia"].includes(cur);
 if(!enabled)return stopScore();
 const mode=cur==="storia"?(isArc(CASI.find(x=>x.id===arg)||C())?"harp":"rhodes"):"piano";
 if(score?.mode===mode){ramp(score.bus.gain,P.snd.musicV,.35);return}
 stopScore();
 const state=score={mode,bus:nGain(0,AU.M),timer:null};
 ramp(state.bus.gain,P.snd.musicV,1.3);
 let index=0;
 function phrase(){
   if(score!==state)return;
   const t=c.currentTime+.06, pitches=[[50,57,65,64],[46,53,60,62],[48,55,64,67],[45,52,59,65]][index++%4];
   const hz=m=>440*Math.pow(2,(m-69)/12);
   padVoice(t,hz(pitches[0]),6,.085,state.bus,"warm",-.14);
   pitches.slice(1).forEach((m,j)=>play(mode,t+[.45,2.4,4.85][j],hz(m),[.14,.095,.07][j],state.bus,3,.12));
   state.timer=setTimeout(phrase,7800);
 }
 phrase();
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopScore();else if(AU.ctx&&P.snd.on)auSync()});
function auSync() {
  if (!AU.ctx || !P.snd.on) return;
  if (AU.ctx.state !== "running") { AU.ctx.resume().then(() => { if (AU.ctx.state === "running") auSync(); }).catch(() => {}); return; }
  const sc = AU.over || AU.view || {};
  scoreSync(sc.a);
  const aid = P.snd.amb ? sc.a : null;
  const ak = aid && AMB[aid] && AMB[aid].length ? aid : null;
  if (!ak) { if (AU.amb) { AU.amb.stop(2); AU.amb = null; } }
  else if (!AU.amb || AU.amb.id !== ak) { if (AU.amb) AU.amb.stop(2.6); AU.amb = ambStart(ak); }
}
function auPage(cur, c, arg) {
  if (cur !== "home") homeP = -1;
  if (cur === "home") return auView({ a: "home" });
  if (cur === "storia") return auView({ a: (CASI.find(x => x.id === arg) || c).id });
  if (cur === "serata") return auView({ a: c.id });
  return auView({ a: null });
}

/* --- materiali: rumori e timbri calcolati una volta e riusati --- */
function nzBuf(kind) {
  const key = "nz" + kind; if (AU.cache.has(key)) return AU.cache.get(key);
  const c = AU.ctx, n = c.sampleRate * 4, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, last = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    if (kind === "pink") { b0 = .99765 * b0 + w * .099046; b1 = .963 * b1 + w * .2965164; b2 = .57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * .1848) * .2; }
    else if (kind === "brown") { last = (last + .02 * w) / 1.02; d[i] = last * 3.2; }
    else d[i] = w * .6;
  }
  AU.cache.set(key, b); return b;
}
function toneBuf(kind, f) {
  const key = kind + Math.round(f * 4); if (AU.cache.has(key)) return AU.cache.get(key);
  const c = AU.ctx, sr = c.sampleRate, L = { pluck: 2, harp: 3, lute: 2.2, harpsi: 1.6, piano: 3.2, bell: 3.6, celesta: 2.2, marimba: 1.4, rhodes: 2.8 }[kind] || 2, n = Math.floor(sr * L), b = c.createBuffer(1, n, sr), d = b.getChannelData(0);
  if (kind === "rhodes") {
    const w = 2 * Math.PI * f / sr;
    for (let i = 0; i < n; i++) { const t = i / sr, I = 1.4 * Math.exp(-t * 3.2) + .25; d[i] = Math.sin(w * i + I * Math.sin(w * i)) * Math.exp(-t * 1.1) + .18 * Math.sin(w * 7.1 * i) * Math.exp(-t * 14); }
  } else if (kind === "pluck" || kind === "harp" || kind === "lute" || kind === "harpsi") {
    const N = Math.max(2, Math.round(sr / f)), ring = new Float32Array(N), damp = { pluck: .994, harp: .998, lute: .992, harpsi: .997 }[kind], bright = kind === "harpsi" ? .9 : kind === "lute" ? .35 : .5;
    let prev = 0; for (let i = 0; i < N; i++) { const w = Math.random() * 2 - 1; prev = prev + (w - prev) * bright; ring[i] = prev; }
    for (let i = 0; i < n; i++) { const j = i % N, nx = ring[(j + 1) % N]; d[i] = ring[j]; ring[j] = damp * .5 * (ring[j] + nx); }
  } else {
    const P_ = kind === "piano" ? [[1, 1, .9], [2, .45, 1.4], [3, .26, 2], [4, .14, 2.6], [5, .08, 3.2], [6, .05, 4]] :
      kind === "marimba" ? [[1, 1, 3], [3.9, .3, 9], [9.2, .08, 16]] :
      [[1, 1, 1.1], [2.01, .42, 1.7], [2.76, .3, 2.3], [4.07, .16, 3], [5.43, .09, 4]].map(([r, a, dk]) => kind === "celesta" ? [r, a, dk * 2.2] : [r, a, dk]);
    const B = kind === "piano" ? .0003 : 0;
    P_.forEach(([r, a, dk]) => { const fr = f * r * Math.sqrt(1 + B * r * r), w = 2 * Math.PI * fr / sr; if (fr > sr / 2.2) return; for (let i = 0; i < n; i++) d[i] += a * Math.sin(w * i) * Math.exp(-dk * i / sr); });
    if (kind === "piano") for (let i = 0; i < 400; i++) d[i] += (Math.random() * 2 - 1) * .3 * (1 - i / 400);
    const at = Math.floor(sr * (kind === "piano" ? .003 : .006)); for (let i = 0; i < at; i++) d[i] *= i / at;
  }
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(d[i])); if (pk) for (let i = 0; i < n; i++) d[i] *= .8 / pk;
  AU.cache.set(key, b); return b;
}
const nGain = (v, dest) => { const g = AU.ctx.createGain(); g.gain.value = v; if (dest) g.connect(dest); return g; };
const nFilt = (type, f, q, dest) => { const x = AU.ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; x.Q.value = q === undefined ? .7 : q; if (dest) x.connect(dest); return x; };
const nPan = (p, dest) => { const x = AU.ctx.createStereoPanner ? AU.ctx.createStereoPanner() : AU.ctx.createGain(); if (x.pan) x.pan.value = p; if (dest) x.connect(dest); return x; };
function nNoise(t, dur, kind, dest) { const s = AU.ctx.createBufferSource(); s.buffer = nzBuf(kind || "white"); s.loop = true; s.connect(dest); s.start(t, Math.random() * 3); if (dur) s.stop(t + dur); return s; }
function nOsc(type, f, t, dur, dest) { const o = AU.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(dest); o.start(t); if (dur) o.stop(t + dur); return o; }
function envAD(g, t, a, peak, d) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
function envASR(g, t, a, peak, hold, r) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + a + hold); g.gain.linearRampToValueAtTime(0, t + a + hold + r); }

/* --- strumenti --- */
function play(kind, t, f, v, dest, dur, pan) {
  const c = AU.ctx, out = pan ? nPan(pan, dest) : dest;
  if (["pluck", "harp", "lute", "harpsi", "piano", "bell", "celesta", "marimba", "rhodes"].includes(kind)) {
    const s = c.createBufferSource(); s.buffer = toneBuf(kind, f); const g = nGain(v, out); s.connect(g); s.start(t); if (dur) { g.gain.setValueAtTime(v, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + .5); s.stop(t + dur + .6); }
    return;
  }
  if (kind === "flute" || kind === "reed") {
    const g = nGain(0, out), lp = nFilt("lowpass", kind === "reed" ? 1800 : 3200, .6, g), o = nOsc(kind === "reed" ? "sawtooth" : "sine", f, t, dur + .6, lp), o2 = nOsc("triangle", f * 2, t, dur + .6, nGain(.12, lp));
    const lfo = nOsc("sine", 5.2, t, dur + .6, nGain(f * .006, o.frequency)); lfo.connect(nGain(f * .012, o2.frequency));
    const br = nFilt("bandpass", f * 2, 2, nGain(.06, g)); nNoise(t, dur + .6, "white", br);
    envASR(g, t, .09, v, Math.max(.05, dur - .1), .45); return;
  }
  if (kind === "horn") {
    const g = nGain(0, out), lp = nFilt("lowpass", 500, 1, g); [-6, 6].forEach(dt => { const o = nOsc("sawtooth", f, t, dur + .8, lp); o.detune.value = dt; });
    lp.frequency.setValueAtTime(380, t); lp.frequency.linearRampToValueAtTime(1300, t + .25); lp.frequency.linearRampToValueAtTime(800, t + dur);
    envASR(g, t, .18, v, Math.max(.1, dur - .2), .6); return;
  }
  if (kind === "stac") {
    const g = nGain(0, out), lp = nFilt("lowpass", 1500, .9, g); [-8, 7].forEach(dt => { const o = nOsc("sawtooth", f, t, .5, lp); o.detune.value = dt; });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + .26); return;
  }
  if (kind === "bass") {
    const g = nGain(0, out), lp = nFilt("lowpass", 320, .8, g); nOsc("triangle", f, t, dur + .5, lp); nOsc("sine", f / 2, t, dur + .5, nGain(.5, lp));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(v * .45, t + .4); g.gain.linearRampToValueAtTime(0, t + dur + .3); return;
  }
}
const PADK = { strings: { w: ["sawtooth", "sawtooth"], cut: 1500, a: 1.6, vib: 1 }, warm: { w: ["triangle", "sine"], cut: 1800, a: 1.2 }, glass: { w: ["sine", "triangle"], cut: 4200, a: 1.8, vib: 1 }, organ: { w: ["square", "sine"], cut: 900, a: .9 }, choir: { w: ["sawtooth", "sawtooth"], cut: 0, a: 2 } };
function padVoice(t, f, dur, v, dest, kind, pan) {
  const K = PADK[kind] || PADK.warm, c = AU.ctx, g = nGain(0, pan !== undefined ? nPan(pan, dest) : dest);
  let into;
  if (kind === "choir") { into = nGain(1); [[720, 9, 1], [1180, 10, .55], [2600, 12, .25]].forEach(([fr, q, a]) => into.connect(nFilt("bandpass", fr, q, nGain(a * 2.4, g)))); }
  else into = nFilt("lowpass", K.cut, .5, g);
  K.w.forEach((w, i) => { const o = nOsc(w, f, t, dur + 3.2, into); o.detune.value = i ? 7 : -7; if (K.vib) nOsc("sine", 4.6 + i * .7, t, dur + 3.2, nGain(4, o.detune)); });
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + K.a); g.gain.setValueAtTime(v, t + Math.max(K.a, dur)); g.gain.linearRampToValueAtTime(0, t + Math.max(K.a, dur) + 2.6);
}
function drum(kind, t, v, dest) {
  const c = AU.ctx;
  if (kind === "taiko") { const g = nGain(0, dest), o = nOsc("sine", 92, t, .9, g); o.frequency.exponentialRampToValueAtTime(42, t + .35); envAD(g, t, .006, v, .8); const ng = nGain(0, dest); nNoise(t, .2, "brown", nFilt("lowpass", 300, .7, ng)); envAD(ng, t, .004, v * .8, .18); return; }
  if (kind === "kick") { const g = nGain(0, dest), o = nOsc("sine", 120, t, .4, g); o.frequency.exponentialRampToValueAtTime(48, t + .18); envAD(g, t, .004, v, .3); return; }
  if (kind === "brush") { const g = nGain(0, dest); nNoise(t, .3, "white", nFilt("bandpass", 2600, .8, g)); envAD(g, t, .02, v * .5, .22); return; }
  if (kind === "hat") { const g = nGain(0, dest); nNoise(t, .1, "white", nFilt("highpass", 7200, .7, g)); envAD(g, t, .002, v * .35, .05); return; }
  if (kind === "tamb") { const g = nGain(0, dest); nNoise(t, .2, "white", nFilt("highpass", 5200, 1, g)); envAD(g, t, .004, v * .35, .14); return; }
  if (kind === "snare") { const g = nGain(0, dest); nNoise(t, .25, "white", nFilt("bandpass", 1900, .8, g)); envAD(g, t, .002, v * .45, .16); const b = nGain(0, dest); nOsc("triangle", 185, t, .15, b); envAD(b, t, .002, v * .3, .08); return; }
  if (kind === "cym") { const g = nGain(0, dest); nNoise(t, 3, "white", nFilt("highpass", 5600, .7, g)); envAD(g, t, .01, v * .18, 2.4); return; }
  if (kind === "frame") { const g = nGain(0, dest), o = nOsc("sine", 150, t, .5, g); o.frequency.exponentialRampToValueAtTime(90, t + .2); envAD(g, t, .004, v * .7, .35); const ng = nGain(0, dest); nNoise(t, .1, "pink", nFilt("bandpass", 900, 1.2, ng)); envAD(ng, t, .002, v * .3, .06); return; }
}

/* nota di partenza degli effetti di ogni storia (MIDI) */
const ROOT = { home: 62, canto: 57, giuramento: 50, inverno: 64, incantesimo: 55, nando: 60, villa: 60, porto: 65, rifugio: 67, lune: 62, nozze: 57, titano: 48, west: 52, pompei: 50, tortuga: 50, venezia: 62, rimini: 57, castello: 50, berlino: 52, dolcevita: 60, luxor: 52, firenze: 55, olimpo: 60, circo: 58, vigilanti: 50, arcanta: 59 };
const rootOf = c => ROOT[c.id] || ROOT.home;

/* --- atmosfere: strati leggeri e qualche evento raro --- */
const AMB = { home: ["air", "fire"], lobby: [], canto: ["theatre", "murmur"], giuramento: ["wind", "fire"], inverno: ["winter", "magic"], incantesimo: ["rain", "thunder", "magic"], nando: ["murmur", "clinks", "city"], villa: ["murmur", "clinks", "fire"], porto: ["sea", "murmur"], rifugio: ["winter", "fire"], lune: ["night", "magic"], nozze: ["night", "murmur"], titano: ["hum"], west: ["wind", "night"], pompei: ["fire", "rumble", "night"], tortuga: ["rain", "sea", "thunder"], venezia: ["water", "murmur"], rimini: ["sea", "murmur"], castello: ["wind", "whispers", "fire"], berlino: ["rain", "city", "steps"], dolcevita: ["city", "murmur", "clinks"], luxor: ["water", "night"], firenze: ["fire", "city"], olimpo: ["air", "magic"], circo: ["murmur", "wind"], vigilanti: ["city", "hum"], arcanta: ["sea", "magic", "wind"] };
function ambStart(id) {
  const c = AU.ctx, out = nGain(0, AU.bus.amb), inst = { id, stopped: false, src: [], tm: [] }; ramp(out.gain, 1, 3.5);
  const every = (a, b, fn) => { const go = () => { if (inst.stopped) return; if (c.state === "running") fn(c.currentTime + .05); inst.tm.push(setTimeout(go, a + Math.random() * (b - a))); }; inst.tm.push(setTimeout(go, a * .5 + Math.random() * (b - a))); };
  const lfo = (f, depth, param) => { const o = nOsc("sine", f, c.currentTime, 0, nGain(depth, param)); inst.src.push(o); };
  (AMB[id] || []).forEach(k => {
    const t = c.currentTime + .05, g = nGain(1, out), keep = s => inst.src.push(s);
    if (k === "air") { const bp = nFilt("bandpass", 520, .5, nGain(.09, g)); keep(nNoise(t, 0, "pink", bp)); lfo(.05, 120, bp.frequency); }
    if (k === "wind" || k === "winter") { const hi = k === "winter", gg = nGain(hi ? .16 : .24, g), bp = nFilt("bandpass", hi ? 1300 : 520, hi ? 1.2 : .8, gg); keep(nNoise(t, 0, hi ? "pink" : "brown", bp)); lfo(.07, hi ? 600 : 260, bp.frequency); lfo(.11, hi ? .07 : .1, gg.gain); }
    if (k === "rain") { const lp = nFilt("lowpass", 7000, .5, nGain(.11, g)); keep(nNoise(t, 0, "white", nFilt("highpass", 900, .5, lp))); keep(nNoise(t, 0, "pink", nFilt("lowpass", 420, .6, nGain(.1, g)))); every(60, 260, tt => { const d = nGain(0, nPan((Math.random() - .5) * 1.4, g)); nNoise(tt, .04, "white", nFilt("bandpass", 2200 + Math.random() * 2600, 6, d)); envAD(d, tt, .002, .25 * Math.random(), .03); }); }
    if (k === "thunder") every(16000, 36000, tt => SFX.thunder(tt, { dest: g, v: .5 }));
    if (k === "fire") { keep(nNoise(t, 0, "brown", nFilt("lowpass", 480, .6, nGain(.22, g)))); every(50, 420, tt => { const d = nGain(0, nPan((Math.random() - .5) * .6, g)); nNoise(tt, .05, "white", nFilt("highpass", 1800 + Math.random() * 3000, .7, d)); envAD(d, tt, .001, .18 * Math.random() + .04, .015 + Math.random() * .03); }); }
    if (k === "sea" || k === "water") { const gg = nGain(k === "sea" ? .26 : .14, g), lp = nFilt("lowpass", k === "sea" ? 650 : 900, .5, gg); keep(nNoise(t, 0, "brown", lp)); lfo(k === "sea" ? .13 : .3, k === "sea" ? .16 : .08, gg.gain); lfo(.09, 250, lp.frequency); }
    if (k === "night") { [4180, 4630].forEach((f, j) => { const am = nGain(0, nPan(j ? .5 : -.5, g)); keep(nOsc("sine", f, t, 0, nGain(.012, am))); const gate = nOsc("square", 24 + j * 3, t, 0, nGain(.5, am.gain)); keep(gate); const slow = nOsc("sine", .6 + j * .2, t, 0, nGain(.5, am.gain)); keep(slow); }); }
    if (k === "murmur") { for (let j = 0; j < 4; j++) { const gg = nGain(.035, nPan(j / 1.5 - 1, g)), bp = nFilt("bandpass", 350 + j * 260, 3, gg); keep(nNoise(t, 0, "pink", bp)); lfo(3 + j * 1.3, .03, gg.gain); lfo(.2 + j * .07, 120, bp.frequency); } }
    if (k === "clinks") every(4000, 12000, tt => { play("bell", tt, 2400 + Math.random() * 1600, .05, nPan((Math.random() - .5) * 1.4, g)); play("bell", tt + .09, 2900 + Math.random() * 1400, .035, nPan((Math.random() - .5) * 1.4, g)); });
    if (k === "theatre") { keep(nNoise(t, 0, "brown", nFilt("lowpass", 180, .6, nGain(.2, g)))); every(7000, 18000, tt => SFX.creak(tt, { dest: g, v: .4 })); }
    if (k === "whispers") every(9000, 22000, tt => SFX.whisper(tt, { dest: g, v: .5 }));
    if (k === "steps") every(14000, 28000, tt => SFX.steps(tt, { dest: g, v: .45, n: 5 }));
    if (k === "city") { keep(nNoise(t, 0, "brown", nFilt("lowpass", 260, .6, nGain(.2, g)))); keep(nNoise(t, 0, "pink", nFilt("bandpass", 1200, .4, nGain(.025, g)))); }
    if (k === "hum") { keep(nOsc("sine", 55, t, 0, nGain(.05, g))); keep(nOsc("sine", 110.4, t, 0, nGain(.025, g))); keep(nNoise(t, 0, "pink", nFilt("lowpass", 1100, .5, nGain(.06, g)))); every(9000, 20000, tt => { const d = nGain(0, g); nOsc("sine", 1320, tt, .2, d); envAD(d, tt, .005, .05, .12); nOsc("sine", 1760, tt + .16, .2, d); }); }
    if (k === "rumble") { const gg = nGain(.18, g); keep(nNoise(t, 0, "brown", nFilt("lowpass", 95, .6, gg))); lfo(.05, .12, gg.gain); }
    if (k === "magic") every(1600, 5200, tt => play(Math.random() < .5 ? "celesta" : "bell", tt, mtof(84 + [0, 2, 4, 7, 9, 12][Math.floor(Math.random() * 6)]), .035, nPan((Math.random() - .5) * 1.6, g)));
  });
  inst.stop = f => { if (inst.stopped) return; inst.stopped = true; inst.tm.forEach(clearTimeout); ramp(out.gain, 0, f || 2); setTimeout(() => { inst.src.forEach(s => { try { s.stop(); } catch (e) {} }); try { out.disconnect(); } catch (e) {} }, ((f || 2) + .3) * 1000); };
  return inst;
}

/* --- effetti: ognuno con un compito preciso --- */
function sfxOut(v, dest, life) { const g = nGain(v, dest || AU.bus.sfx); if (!dest) { AU.live.add(g); setTimeout(() => AU.live.delete(g), (life || 6) * 1000); } return g; }
function auStopSfx() { if (!AU.ctx) return; AU.live.forEach(g => { ramp(g.gain, 0, .08); setTimeout(() => { try { g.disconnect(); } catch (e) {} }, 140); }); AU.live.clear(); auClearLater(); }
const SFX = {
  page(t, o) { const g = sfxOut(o.v || .7, o.dest, 2); [[0, 3200], [.09, 1900]].forEach(([dt, f]) => { const d = nGain(0, g); nNoise(t + dt, .3, "white", nFilt("bandpass", f, .9, d)); d.gain.setValueAtTime(0, t + dt); d.gain.linearRampToValueAtTime(.35, t + dt + .05); d.gain.exponentialRampToValueAtTime(.001, t + dt + .24); }); const th = nGain(0, g); nNoise(t + .16, .12, "brown", nFilt("lowpass", 380, .7, th)); envAD(th, t + .16, .004, .35, .1); },
  pages(t, o) { for (let i = 0; i < (o.n || 3); i++) SFX.page(t + i * (o.gap || .26), { v: (o.v || .7) * (1 - i * .12), dest: o.dest }); },
  magic(t, o) { const g = sfxOut(o.v || .55, o.dest, 6), b = o.root || 79; [0, 2, 4, 7, 9, 12, 14].forEach((s, i) => play(i % 2 ? "celesta" : "bell", t + i * .06, mtof(b + s), .14 - i * .012, g, null, (i / 3 - 1) * .5)); const sh = nGain(0, g); nNoise(t, 1.6, "white", nFilt("highpass", 6500, .7, sh)); envAD(sh, t, .5, .05, 1); },
  title(t, o) { const g = sfxOut(o.v || .6, o.dest, 6); play("bell", t, mtof(81), .2, g, null, -.2); play("bell", t + .14, mtof(88), .16, g, null, .2); padVoice(t, mtof(57), .6, .03, g, "glass"); padVoice(t, mtof(64), .6, .025, g, "glass"); },
  sparkle(t, o) { const g = sfxOut(o.v || .35, o.dest, 4); for (let i = 0; i < 3; i++) play("celesta", t + i * .11 + Math.random() * .05, mtof(91 + [0, 3, 5, 7, 10][Math.floor(Math.random() * 5)]), .07, g, null, (Math.random() - .5)); },
  portal(t, o) { const g = sfxOut(o.v || .8, o.dest, 5), s = nGain(0, g), oo = nOsc("sine", 96, t, 2.4, s); oo.frequency.exponentialRampToValueAtTime(34, t + 1.8); envAD(s, t, .3, .5, 1.9); const n = nGain(0, g), bp = nFilt("bandpass", 220, 3.5, n); nNoise(t, 2.2, "pink", bp); bp.frequency.exponentialRampToValueAtTime(3200, t + 1.4); envAD(n, t, .9, .35, 1.1); padVoice(t + .3, mtof(50), .8, .03, g, "choir"); },
  trans(t, o) { const g = sfxOut(o.v || .6, o.dest, 4), n = nGain(0, g), lp = nFilt("lowpass", 300, 1.2, n); nNoise(t, 1.8, "pink", lp); lp.frequency.exponentialRampToValueAtTime(5200, t + 1.1); n.gain.setValueAtTime(0, t); n.gain.linearRampToValueAtTime(.32, t + 1.05); n.gain.linearRampToValueAtTime(0, t + 1.35); const k = nGain(0, g); nOsc("sine", 70, t + 1.05, .6, k).frequency.exponentialRampToValueAtTime(40, t + 1.5); envAD(k, t + 1.05, .01, .35, .5); },
  swell(t, o) { const g = sfxOut(o.v || .45, o.dest, 5); padVoice(t, mtof(o.root || 62), .9, .04, g, "glass"); padVoice(t, mtof((o.root || 62) + 7), .9, .03, g, "glass"); },
  ethereal(t, o) { const g = sfxOut(o.v || .5, o.dest, 6), b = o.root || 74; padVoice(t, mtof(b), 1, .035, g, "choir", -.3); padVoice(t, mtof(b + 7), 1, .03, g, "choir", .3); play("bell", t + .3, mtof(b + 12), .08, g); },
  low(t, o) { const g = sfxOut(o.v || .6, o.dest, 4), s = nGain(0, g); nOsc("sine", 62, t, 1.6, s).frequency.exponentialRampToValueAtTime(36, t + 1.2); envAD(s, t, .02, .55, 1.3); const n = nGain(0, g); nNoise(t, .8, "brown", nFilt("lowpass", 240, .6, n)); envAD(n, t, .02, .3, .7); },
  char(t, o) { const g = sfxOut(o.v || .4, o.dest, 3), sc = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], f = mtof((o.root || 57) + sc[(o.i || 0) % sc.length]); play(o.kind || "marimba", t, f, .2, g, null, ((o.i || 0) % 5 - 2) * .2); const n = nGain(0, g); nNoise(t, .3, "pink", nFilt("bandpass", 900, .8, n)); envAD(n, t, .05, .04, .2); },
  clue(t, o) { const g = sfxOut(o.v || .6, o.dest, 5); SFX.page(t, { v: .45, dest: g }); play("bell", t + .12, mtof(76), .2, g); play("bell", t + .3, mtof(83), .17, g); },
  end(t, o) { const g = sfxOut(o.v || .55, o.dest, 7), r = o.root || 50; padVoice(t, mtof(r), 1.4, .04, g, "strings"); padVoice(t, mtof(r + 7), 1.4, .035, g, "strings"); padVoice(t, mtof(r + 12), 1.4, .03, g, "choir"); play("bell", t + .2, mtof(r + 24), .08, g); },
  thunder(t, o) { const g = sfxOut(o.v || .8, o.dest, 7), n = nGain(0, g), lp = nFilt("lowpass", 900, .6, n); nNoise(t, 4.5, "brown", lp); lp.frequency.exponentialRampToValueAtTime(110, t + 3.5); n.gain.setValueAtTime(0, t); n.gain.linearRampToValueAtTime(.9, t + .06); n.gain.exponentialRampToValueAtTime(.4, t + .5); n.gain.exponentialRampToValueAtTime(.001, t + 4.2); const cr = nGain(0, g); nNoise(t, .3, "white", nFilt("highpass", 1500, .6, cr)); envAD(cr, t, .002, .25, .25); },
  blackout(t, o) { const g = sfxOut(o.v || .75, o.dest, 4); SFX.low(t, { v: .9, dest: g }); const pf = nGain(0, g); nNoise(t, .3, "white", nFilt("bandpass", 1200, .8, pf)); envAD(pf, t, .01, .2, .22); },
  door(t, o) { const g = sfxOut(o.v || .55, o.dest, 4), cr = nGain(0, g), bp = nFilt("bandpass", 700, 14, cr), s = nOsc("sawtooth", 90, t, 1.5, bp); s.frequency.linearRampToValueAtTime(140, t + .6); s.frequency.linearRampToValueAtTime(105, t + 1.3); bp.frequency.linearRampToValueAtTime(950, t + 1.2); nOsc("sine", 7, t, 1.5, nGain(18, s.frequency)); envASR(cr, t, .15, .22, 1, .3); const th = nGain(0, g); nOsc("sine", 68, t + 1.3, .5, th); envAD(th, t + 1.3, .005, .5, .4); },
  creak(t, o) { const g = sfxOut(o.v || .4, o.dest, 3), cr = nGain(0, g), bp = nFilt("bandpass", 520 + Math.random() * 300, 16, cr), s = nOsc("sawtooth", 70 + Math.random() * 30, t, 1, bp); s.frequency.linearRampToValueAtTime(110, t + .7); envASR(cr, t, .1, .15, .5, .25); },
  clock(t, o) { const g = sfxOut(o.v || .5, o.dest, 5); for (let i = 0; i < 4; i++) { const d = nGain(0, g); nNoise(t + i * .5, .05, "white", nFilt("bandpass", i % 2 ? 1700 : 2500, 4, d)); envAD(d, t + i * .5, .001, .4, .04); } play("bell", t + 2.1, mtof(55), .2, g); },
  flame(t, o) { const g = sfxOut(o.v || .45, o.dest, 3), n = nGain(0, g), lp = nFilt("lowpass", 200, .7, n); nNoise(t, 1, "brown", lp); lp.frequency.exponentialRampToValueAtTime(1500, t + .35); envAD(n, t, .25, .45, .6); for (let i = 0; i < 6; i++) { const c = nGain(0, g); nNoise(t + .2 + Math.random() * .7, .04, "white", nFilt("highpass", 2500, .7, c)); envAD(c, t + .2 + Math.random() * .7, .001, .1, .02); } },
  glass(t, o) { const g = sfxOut(o.v || .5, o.dest, 3); play("bell", t, 2350, .18, g, null, -.3); play("bell", t + .07, 3120, .14, g, null, .3); },
  spot(t, o) { const g = sfxOut(o.v || .45, o.dest, 3), k = nGain(0, g); nNoise(t, .08, "brown", nFilt("lowpass", 600, .7, k)); envAD(k, t, .002, .6, .07); const h = nGain(0, g); nOsc("sine", 100, t, 1.6, h); nOsc("sine", 200, t, 1.6, nGain(.3, h)); envASR(h, t, .05, .05, 1, .4); },
  sting(t, o) { const g = sfxOut(o.v || .6, o.dest, 5); padVoice(t, mtof(50), .9, .04, g, "strings", -.3); padVoice(t, mtof(51), .9, .035, g, "strings", .3); SFX.low(t, { v: .5, dest: g }); },
  mystery(t, o) { const g = sfxOut(o.v || .5, o.dest, 5); padVoice(t, mtof(57), 1, .035, g, "choir"); play("piano", t + .2, mtof(69), .14, g); play("piano", t + .6, mtof(70), .12, g); },
  fireworks(t, o) { const g = sfxOut(o.v || .5, o.dest, 4); for (let i = 0; i < 3; i++) { const tt = t + i * .45, p = nGain(0, nPan(i - 1, g)); nNoise(tt, .5, "white", nFilt("lowpass", 2500, .6, p)); envAD(p, tt, .003, .4, .35); for (let j = 0; j < 5; j++) { const c = nGain(0, g); nNoise(tt + .1 + j * .05, .03, "white", nFilt("highpass", 3000, .7, c)); envAD(c, tt + .1 + j * .05, .001, .08, .02); } } },
  liquid(t, o) { const g = sfxOut(o.v || .4, o.dest, 3); for (let i = 0; i < 6; i++) { const tt = t + i * .1 + Math.random() * .05, b = nGain(0, g), s = nOsc("sine", 500 + Math.random() * 400, tt, .1, b); s.frequency.exponentialRampToValueAtTime(1200 + Math.random() * 600, tt + .06); envAD(b, tt, .003, .12, .06); } },
  key(t, o) { const g = sfxOut(o.v || .45, o.dest, 3); play("bell", t, 3300, .1, g); play("bell", t + .12, 2700, .09, g); const k = nGain(0, g); nNoise(t + .3, .05, "white", nFilt("bandpass", 3000, 3, k)); envAD(k, t + .3, .001, .3, .04); },
  crystal(t, o) { const g = sfxOut(o.v || .5, o.dest, 5); [96, 100, 103, 107].forEach((m, i) => play("bell", t + i * .08 + Math.random() * .03, mtof(m), .07, g, null, (Math.random() - .5))); padVoice(t, mtof(79), .8, .02, g, "glass"); },
  steps(t, o) { const g = sfxOut(o.v || .45, o.dest, 5); for (let i = 0; i < (o.n || 4); i++) { const tt = t + i * .48, s = nGain(0, nPan(i % 2 ? .15 : -.15, g)); nOsc("sine", 70, tt, .15, s); envAD(s, tt, .003, .4, .1); const c = nGain(0, g); nNoise(tt, .06, "brown", nFilt("lowpass", 900, .8, c)); envAD(c, tt, .002, .3, .05); } },
  paper(t, o) { const g = sfxOut(o.v || .5, o.dest, 3), n = nGain(0, g), bp = nFilt("bandpass", 1800, .6, n); nNoise(t, 1, "white", bp); bp.frequency.linearRampToValueAtTime(3500, t + .8); envASR(n, t, .1, .18, .5, .3); },
  whisper(t, o) { const g = sfxOut(o.v || .4, o.dest, 4), p = nPan(Math.random() < .5 ? -.7 : .7, g), am = nGain(0, p); [900, 1700, 2900].forEach(f => nNoise(t, 1.8, "white", nFilt("bandpass", f, 7, nGain(.5, am)))); envASR(am, t, .3, .14, 1, .4); nOsc("sine", 5, t, 1.8, nGain(.07, am.gain)); },
  gust(t, o) { const g = sfxOut(o.v || .5, o.dest, 4), n = nGain(0, g), bp = nFilt("bandpass", 400, 1, n); nNoise(t, 2.4, "pink", bp); bp.frequency.linearRampToValueAtTime(950, t + 1); bp.frequency.linearRampToValueAtTime(380, t + 2.2); envASR(n, t, .8, .35, .5, .9); },
  rumble(t, o) { const g = sfxOut(o.v || .6, o.dest, 5), n = nGain(0, g); nNoise(t, 3, "brown", nFilt("lowpass", 120, .7, n)); envASR(n, t, .6, .7, 1, 1.2); },
  radio(t, o) { const g = sfxOut(o.v || .35, o.dest, 3), n = nGain(0, g); nNoise(t, 1.2, "white", nFilt("bandpass", 1600, 1.2, n)); envASR(n, t, .05, .2, .8, .2); nOsc("square", 13, t, 1.2, nGain(.1, n.gain)); },
  alarm(t, o) { const g = sfxOut(o.v || .3, o.dest, 3), lp = nFilt("lowpass", 1800, .7, g); for (let i = 0; i < 4; i++) { const a = nGain(0, lp); nOsc("square", i % 2 ? 660 : 880, t + i * .32, .3, a); envASR(a, t + i * .32, .02, .12, .24, .04); } },
  shutter(t, o) { const g = sfxOut(o.v || .45, o.dest, 2); [0, .07].forEach(dt => { const c = nGain(0, g); nNoise(t + dt, .04, "white", nFilt("bandpass", 2400, 2, c)); envAD(c, t + dt, .001, .5, .03); }); },
  phone(t, o) { const g = sfxOut(o.v || .3, o.dest, 3); for (let i = 0; i < 2; i++) { const a = nGain(0, g); nOsc("sine", 940, t + i * .5, .35, a); nOsc("sine", 1200, t + i * .5, .35, nGain(.6, a)); envASR(a, t + i * .5, .01, .1, .3, .04); nOsc("square", 22, t + i * .5, .35, nGain(.08, a.gain)); } },
  drum(t, o) { drum("taiko", t, o.v || .6, sfxOut(1, o.dest, 2)); },
  seal(t, o) { const g = sfxOut(o.v || .55, o.dest, 3), c = nGain(0, g); nNoise(t, .08, "white", nFilt("highpass", 1800, .8, c)); envAD(c, t, .001, .5, .06); const th = nGain(0, g); nOsc("sine", 120, t + .02, .2, th); envAD(th, t + .02, .003, .3, .12); SFX.paper(t + .15, { v: .35, dest: g }); },
  pulse(t, o) { const g = sfxOut(o.v || .5, o.dest, 3); for (let i = 0; i < 4; i++) drum("kick", t + i * .27, .5, g); },
  space(t, o) { const g = sfxOut(o.v || .45, o.dest, 5); padVoice(t, mtof(36), 1.4, .05, g, "glass"); padVoice(t, mtof(55), 1.4, .025, g, "glass"); SFX.sparkle(t + .5, { v: .5, dest: g }); },
  flutter(t, o) { const g = sfxOut(o.v || .4, o.dest, 3); for (let i = 0; i < 8; i++) { const c = nGain(0, g); nNoise(t + i * .07, .05, "pink", nFilt("bandpass", 900, 1, c)); envAD(c, t + i * .07, .005, .25, .04); } },
  stone(t, o) { const g = sfxOut(o.v || .5, o.dest, 3), n = nGain(0, g); nNoise(t, 1.4, "brown", nFilt("bandpass", 260, 2, n)); envASR(n, t, .2, .5, .7, .4); },
  dark(t, o) { const g = sfxOut(o.v || .5, o.dest, 5); padVoice(t, mtof(38), 1.6, .06, g, "organ"); padVoice(t, mtof(39), 1.6, .04, g, "strings"); SFX.whisper(t + .4, { v: .7, dest: g }); },
  chord(t, o) { const g = sfxOut(o.v || .45, o.dest, 6), r = o.root || 57; [0, 4, 7].forEach((s, i) => padVoice(t, mtof(r + s + (o.minor && s === 4 ? -1 : 0)), 1, .035, g, o.kind || "strings", (i - 1) * .4)); },
  frost(t, o) { const g = sfxOut(o.v || .5, o.dest, 5); for (let i = 0; i < 26; i++) { const tt = t + Math.random() * 1.8, c = nGain(0, nPan((Math.random() - .5) * 1.6, g)); nNoise(tt, .03, "white", nFilt("highpass", 4200 + Math.random() * 3000, .7, c)); envAD(c, tt, .001, .1 * Math.random() + .03, .02); } SFX.crystal(t + .4, { v: .6, dest: g }); },
  reveal(t, o) { const g = sfxOut(o.v || .7, o.dest, 8); SFX.low(t, { v: .6, dest: g }); SFX.end(t + .1, { v: .9, dest: g, root: 50 }); SFX.magic(t + .5, { v: .6, dest: g, root: 74 }); },
  deflect(t, o) { const g = sfxOut(o.v || .55, o.dest, 3); play("bell", t, 1560, .2, g); play("bell", t + .03, 2340, .12, g); SFX.low(t, { v: .3, dest: g }); },
  echo(t, o) { const g = sfxOut(o.v || .55, o.dest, 6), dl = AU.ctx.createDelay(1); dl.delayTime.value = .32; const fb = nGain(.45, dl); dl.connect(fb); dl.connect(nFilt("lowpass", 2400, .5, g)); const src = nGain(1, g); src.connect(dl); play("bell", t, mtof(o.root || 81), .16, src); play("celesta", t + .2, mtof((o.root || 81) + 7), .1, src); }
};
function auSfx(name, o, delay) {
  if (!auOn() || !P.snd.sfx) return;
  const fn = SFX[name]; if (!fn) return;
  const run = () => { if (auOn() && P.snd.sfx) try { fn(AU.ctx.currentTime + .02, o || {}); } catch (e) {} };
  if (delay) auLater(delay, run); else run();
}
/* motivi delle cinematiche di portata → effetto */
const MSFX = { clock: "clock", candles: "flame", blackout: "blackout", lightning: "thunder", body: "sting", question: "mystery", door: "door", toast: "glass", fireworks: "fireworks", book: "pages", scroll: "paper", vial: "liquid", key: "key", crystal: "crystal", moon: "ethereal", footprints: "steps", letter: "paper", cloche: "glass", spotlight: "spot", searchlight: "spot", wall: "rumble", radio: "radio", alarm: "alarm", volcano: "rumble", ship: "creak", mask: "ethereal", disco: "pulse", planet: "space", camera: "shutter", phone: "phone", cake: "sparkle", coffee: "liquid", vote: "drum", seal: "seal", fire: "flame", rings: "glass", bird: "flutter", eyes: "whisper", magnifier: "clue", mountain: "gust", umbrella: "gust", cassette: "shutter", saloon: "creak", bottle: "glass", stars: "sparkle", castle: "gust", column: "gust", map: "paper" };
/* poteri: un suono per famiglia, più l'accento del mondo della storia */
const PWSND = { vision: ["echo", { root: 81 }], oracle: ["ethereal", { root: 69 }], luck: ["sparkle", { v: .6 }], hint: ["echo", { root: 76 }], redeem: ["magic", { root: 74 }], mind: ["dark", {}], dual: ["whisper", { v: .7 }], link: ["key", {}], risk: ["flame", { v: .7 }], truth: ["end", { root: 45 }], silence: ["low", { v: .5 }], freeze: ["frost", {}], heal: ["magic", { root: 84 }], shield: ["crystal", {}], boost: ["liquid", { v: .6 }], event: ["portal", {}], bonus: ["clue", {}], reveal: ["clue", {}], double: ["drum", {}], free: ["magic", {}] };
const PFXSND = { dante: ["chord", { kind: "choir", root: 57, minor: 1, v: .4 }], rune: ["chord", { kind: "strings", root: 50, v: .35 }], frost: ["crystal", { v: .35 }], spell: ["sparkle", { v: .45 }] };
function auPower(t, pfx) { const a = PWSND[t] || PWSND.free; auSfx(a[0], a[1]); if (t === "dual") auSfx("whisper", { v: .6 }, 500); if (t === "risk") auSfx("dark", { v: .4 }, 200); const b = PFXSND[pfx]; if (b) auSfx(b[0], b[1], 350); }

/* --- sincronia con le scene ---
   introduzione: ogni scena dichiara oggetti, luci, personaggi; i suoni seguono gli stessi tempi del CSS */
const TRSND = { fade: ["swell", {}], dark: ["low", { v: .45 }], iris: ["portal", { v: .6 }], sweep: ["trans", {}], blur: ["ethereal", {}], page: ["page", {}], flash: null };
const OBJSND = { book: [["pages", { n: 3, gap: .9 }, 450], ["magic", { root: 76 }, 3400]], codex: [["page", {}, 700], ["magic", { root: 79 }, 1500], ["sparkle", {}, 2300]], doors: [["door", {}, 500]], ring: [["crystal", {}, 600], ["ethereal", { root: 74 }, 900]], gem: [["crystal", {}, 500]], lantern: [["flame", { v: .35 }, 400]], stairs: [["stone", {}, 300]], books: [["flutter", {}, 300], ["flutter", { v: .3 }, 2300]], shadows: [["whisper", {}, 800], ["whisper", { v: .3 }, 2600]], tendrils: [["dark", {}, 300]], cantiche: [["chord", { root: 45, minor: 1, kind: "organ" }, 0], ["chord", { root: 52, kind: "strings" }, 1200], ["chord", { root: 64, kind: "choir" }, 2400]], figure: [["steps", { n: 3, v: .35 }, 1000]] };
const PRSND = { villa: "glass", porto: "spot", rifugio: "sparkle", lune: "magic", titano: "space", castello: "low", berlino: "key", dolcevita: "spot", olimpo: "thunder", circo: "magic", arcanta: "clock", tortuga: "paper", venezia: "swell", rimini: "pulse", west: "glass", vigilanti: "key", nozze: "sparkle", pompei: "low", luxor: "crystal", firenze: "swell", nando: "glass" };
function auScene(sc, durMs, c) {
  if (!auOn()) return;
  auStopSfx();
  const tr = sc.tr || "fade", lights = (sc.light || "").split(" ");
  if (lights.includes("flash") || tr === "flash") auSfx("thunder", { v: .7 }, 300);
  else if (TRSND[tr]) auSfx(TRSND[tr][0], TRSND[tr][1]);
  (OBJSND[sc.obj] || []).concat(OBJSND[sc.extra] || []).forEach(([n, o, d]) => auSfx(n, o, d));
  if (sc.frame) auSfx("trans", { v: .5 }, 500);
  if (sc.prop) auSfx(PRSND[c.id] || "mystery", { v: .5 }, 600);
  if (sc.ritr) auSfx("sting", { v: .55 }, Math.round(.52 * durMs));
  if (sc.fili) for (let j = 0; j < 6; j++) auSfx("paper", { v: .25 }, 200 + j * 240);
  if (sc.motif) auSfx(MSFX[sc.motif] || "mystery", {}, 300);
  if (lights.includes("blackout")) auSfx("blackout", {}, Math.round(.41 * durMs));
  if (lights.includes("frost")) auSfx("frost", {}, Math.round(.22 * durMs));
  if (lights.includes("spot")) auSfx("spot", { v: .3 }, 150);
  if (sc.cast) { const n = Math.min(10, c.chars.filter(x => x.core).length), em = !!SEQ[c.id] && c.id !== "canto"; for (let j = 0; j < n; j++) auSfx("char", { i: j, kind: em ? "celesta" : "marimba", root: rootOf(c), v: .32 }, 300 + j * 200); }
  if (sc.title) { auSfx("title", {}, 200); auSfx("sparkle", { v: .3 }, 1500); }
  else if (["sparkle", "stars"].includes(sc.fx) && !sc.cast) auSfx("sparkle", { v: .25 }, 900);
}
/* homepage: gli effetti scattano quando lo scorrimento attraversa un momento preciso, solo in avanti */
const HOMESND = [[.036, "swell", { root: 62 }], [.058, "pages", { n: 2 }], [.075, "sparkle", {}], [.118, "paper", { v: .4 }], [.128, "magic", { root: 74, v: .4 }], [.172, "trans", {}], [.335, "portal", { v: .5 }], [.48, "portal", { v: .5 }], [.625, "portal", { v: .5 }], [.765, "portal", { v: .5 }], [.895, "trans", { v: .5 }], [.94, "paper", {}], [.955, "title", {}]];
let homeP = -1, homeT = 0;
function auHome(p) {
  if (homeP < 0) { homeP = p; return; }
  const a = homeP, now = performance.now(); homeP = p;
  if (!auOn() || !P.snd.sfx || p <= a || p - a > .04) return;
  for (const [x, n, o] of HOMESND) if (a < x && p >= x && now - homeT > 350) { homeT = now; auSfx(n, o); }
}

/* --- interruttore discreto nell'intestazione --- */
function sndIcon(on) { return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4Z"/>${on ? `<path class="sw1" d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path class="sw2" d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/>` : `<path d="M16 9.5l5 5M21 9.5l-5 5"/>`}</svg>`; }
const auLive = () => !!(AU.ctx && AU.ctx.state === "running");
function sndSync() {
  const b = document.getElementById("sndb"); if (!b) return;
  const on = !!P.snd.on, live = on && auLive(), wait = on && !live;
  b.innerHTML = sndIcon(on) + (P.sndSeen ? "" : `<span class="sndl">Attiva il suono</span>`);
  b.setAttribute("aria-pressed", live);
  b.setAttribute("aria-label", live ? "Disattiva tutti i suoni" : wait ? "Suono pronto: tocca per avviarlo" : "Attiva il suono");
  b.title = live ? "Suono attivo" : wait ? "Tocca per avviare il suono" : "Suono spento";
  b.classList.toggle("on", live); b.classList.toggle("wait", wait); b.classList.toggle("ask", !P.sndSeen);
}
function sndSet(on) {
  P.sndSeen = 1; P.snd.on = on; saveP();
  if (on) { auInit(); auApply(); auSync(); auSfx("magic", { root: 74, v: .35 }, 250); setTimeout(() => { sndSync(); setSync(); }, 900); }
  else auApply();
  sndSync(); setSync();
}
/* il pulsante nell'intestazione: se il suono è acceso ma il telefono non l'ha ancora avviato, il tocco lo avvia */
function sndToggle() { if (P.snd.on && !auLive()) { P.sndSeen = 1; saveP(); auInit(); auApply(); auSync(); setTimeout(() => { sndSync(); setSync(); }, 900); sndSync(); return; } sndSet(!P.snd.on); }
/* il primo gesto sblocca l'audio, se l'utente lo aveva già acceso in passato */
["touchend", "click", "keydown"].forEach(ev => addEventListener(ev, e => { if (P.snd && P.snd.on && !(e.target.closest && e.target.closest("#sndb")) && (!AU.ctx || AU.ctx.state !== "running")) auInit(); }, { capture: true, passive: true }));
document.addEventListener("visibilitychange", () => { if (!AU.ctx) return; if (document.hidden) { if (AU.ctx.state === "running") AU.ctx.suspend(); } else if (P.snd.on && AU.ready) { const p = AU.ctx.resume(); if (p && p.then) p.then(auSync).catch(() => {}); } });

/* ---------- impostazioni: il grimorio delle preferenze ----------
   Tutte le scelte vivono in P (cenaDelitto.prefs), condivise da ogni pagina e ogni storia. */
const SETICON = `<svg class="seti" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g class="ring"><circle cx="12" cy="12" r="8.2"/>${Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); return `<path d="M${(12 + c * 8.2).toFixed(2)} ${(12 + s * 8.2).toFixed(2)}L${(12 + c * 10.6).toFixed(2)} ${(12 + s * 10.6).toFixed(2)}"/>`; }).join("")}</g><path d="M12 6.6 14.6 12 12 17.4 9.4 12Z"/><circle class="core" cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/></svg>`;
let SETO = null;
const VIS0 = { cine: true, fx: true, trans: true, rmode: false };
function visApply(rerender) {
  RMF = !!P.rmode;
  document.body.classList.toggle("nofx", !P.fx);
  document.body.classList.toggle("notrans", !P.trans);
  document.body.classList.toggle("rmode", !!P.rmode);
  if (rerender) render();
}
const SROWS = [
  ["snd.sfx", "Effetti sonori", "Pagine, sigilli, indizi, poteri e momenti delle scene.", "sfxV", "Volume degli effetti"],
  ["snd.music","Musica","Pianoforte e archi durante l’esplorazione. Silenzio durante le letture.","musicV","Volume della musica"],
  ["snd.amb", "Atmosfere", "Vento, pioggia, fuoco, sale piene: sempre a volume basso.", "ambV", "Volume delle atmosfere"]
];
const VROWS = [
  ["cine", "Animazioni cinematiche", "Introduzioni e scene di portata animate. Spente, le introduzioni restano disponibili in versione statica."],
  ["fx", "Particelle ed effetti decorativi", "Polvere d'oro, neve, scintille, grana della pellicola."],
  ["trans", "Transizioni elaborate", "Iris, pagine che girano, dissolvenze sfocate. Spente, solo dissolvenze semplici."],
  ["rmode", "Animazioni ridotte", "Tutto più fermo e leggero: niente movimenti di camera né animazioni continue."]
];
const sw = (k, lab) => `<button class="stog" role="switch" aria-checked="false" data-a="set-sw" data-k="${k}" aria-labelledby="sl-${k.replace(".", "-")}"><i></i></button>`;
const vol = (vk, lab) => `<div class="svol"><input type="range" min="0" max="100" step="5" data-vk="${vk}" aria-label="${lab}"><output>0%</output></div>`;
function setHTML() {
  return `<div class="setbg" data-a="set-close"></div>
  <aside class="setd" role="dialog" aria-modal="true" aria-labelledby="set-h" tabindex="-1">
    <header class="seth"><span class="setsig" aria-hidden="true">${SETICON}</span><div><p class="setk">Il grimorio</p><h2 id="set-h">Impostazioni</h2></div><button class="setx" data-a="set-close" aria-label="Chiudi le impostazioni"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
    <section class="sgrp" aria-labelledby="sh-snd"><h3 id="sh-snd">Suono</h3>
      <div class="srow main"><div class="stx"><b id="sl-snd-on">Tutti i suoni</b><span>Ha la precedenza su tutto: spento, il sito tace.</span></div>${sw("snd.on")}</div>
      ${vol("vol", "Volume generale")}
      <div class="sset">${SROWS.map(([k, l, d, vk, vl]) => `<div class="srow"><div class="stx"><b id="sl-${k.replace(".", "-")}">${l}</b><span>${d}</span></div>${sw(k)}</div>${vol(vk, vl)}`).join("")}</div>
      <p class="snote" id="snote"></p>
    </section>
    <section class="sgrp" aria-labelledby="sh-vis"><h3 id="sh-vis">Esperienza visiva</h3>
      ${VROWS.map(([k, l, d]) => `<div class="srow"><div class="stx"><b id="sl-${k}">${l}</b><span>${d}</span></div>${sw(k)}</div>`).join("")}
    </section>
    <footer class="setf"><button class="btn setr" data-a="set-reset">Ripristina impostazioni predefinite</button><p class="setok" id="setok" role="status" aria-live="polite"></p></footer>
  </aside>`;
}
const getK = k => k.startsWith("snd.") ? P.snd[k.slice(4)] : P[k];
function setSync() {
  sndSync();
  const el = document.getElementById("setp"); if (!el || el.hidden) return;
  el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-checked", !!getK(b.dataset.k)));
  el.querySelectorAll("[data-vk]").forEach(r => { r.value = Math.round(P.snd[r.dataset.vk] * 100); r.nextElementSibling.textContent = r.value + "%"; r.style.setProperty("--v", r.value + "%"); });
  const on = P.snd.on;
  el.querySelector(".sset").classList.toggle("muted", !on);
  el.querySelector('[data-vk="vol"]').disabled = !on;
  SROWS.forEach(([k, , , vk]) => { el.querySelector(`[data-vk="${vk}"]`).disabled = !P.snd[k.slice(4)] || !on; });
  const n = document.getElementById("snote");
  n.textContent = !on ? "Il suono è spento. Le preferenze qui sotto restano salvate e torneranno valide quando lo riaccendi." : !AU.ctx || AU.ctx.state !== "running" ? "Il suono partirà al tuo prossimo tocco sulla pagina." : "Il suono parte sempre dopo un tuo gesto: niente musica a sorpresa.";
}
let setMsgT = 0;
function setMsg(t) { const o = document.getElementById("setok"); if (!o) return; o.innerHTML = `<span aria-hidden="true">✓</span> ${esc(t)}`; o.classList.remove("on"); void o.offsetWidth; o.classList.add("on"); clearTimeout(setMsgT); setMsgT = setTimeout(() => o.classList.remove("on"), 2200); }
function setOpen() {
  const el = document.getElementById("setp"); if (!el) return;
  menuClose && menu.classList.contains("open") && menuClose();
  SETO = document.activeElement; el.innerHTML = setHTML(); el.hidden = false; document.body.classList.add("set-on");
  requestAnimationFrame(() => el.classList.add("on"));
  setSync();
  const f = el.querySelector(".setx"); try { f.focus({ preventScroll: true }); } catch (e) {}
}
function setClose() {
  const el = document.getElementById("setp"); if (!el || el.hidden) return;
  el.classList.remove("on"); document.body.classList.remove("set-on");
  setTimeout(() => { el.hidden = true; el.innerHTML = ""; }, RM() ? 0 : 320);
  const b = SETO && document.contains(SETO) ? SETO : document.getElementById("setb"); SETO = null; try { b.focus({ preventScroll: true }); } catch (e) {}
}
function setToggle(k) {
  if (k === "snd.on") { sndSet(!P.snd.on); setMsg(P.snd.on ? "Suono attivato" : "Tutti i suoni spenti"); return; }
  if (k.startsWith("snd.")) {
    const q = k.slice(4); P.snd[q] = !P.snd[q]; saveP(); auApply(); auSync();
    setMsg({ music:["Musica spenta","Musica attiva"], sfx: ["Effetti sonori disattivati", "Effetti sonori attivati"], amb: ["Atmosfere disattivate", "Atmosfere attivate"] }[q][+P.snd[q]]);
    if (q === "sfx" && P.snd.sfx) auSfx("title", { v: .45 }, 60);
  } else {
    P[k] = !P[k]; saveP(); visApply(k !== "trans" && cur !== "home" || k === "fx" || k === "rmode");
    setMsg({ cine: "Animazioni cinematiche", fx: "Particelle ed effetti", trans: "Transizioni elaborate", rmode: "Animazioni ridotte" }[k] + (P[k] ? ": attive" : ": spente"));
  }
  setSync();
}
function setVol(r, final) {
  const v = Math.max(0, Math.min(1, r.value / 100)); P.snd[r.dataset.vk] = v; r.nextElementSibling.textContent = r.value + "%"; r.style.setProperty("--v", r.value + "%");
  auApply();
  if (final) { saveP(); setMsg(r.getAttribute("aria-label") + ": " + r.value + "%"); if (r.dataset.vk === "sfxV" || r.dataset.vk === "vol") auSfx("title", { v: .4 }); }
}
function setReset() {
  P.snd = Object.assign({}, SND0); Object.assign(P, VIS0); saveP(); auApply(); auSync(); visApply(true); setSync(); setMsg("Impostazioni predefinite ripristinate");
}
document.addEventListener("input", ev => { const r = ev.target.closest && ev.target.closest("#setp [data-vk]"); if (r) setVol(r, false); });
document.addEventListener("change", ev => { const r = ev.target.closest && ev.target.closest("#setp [data-vk]"); if (r) setVol(r, true); });


/* ---------- buste ---------- */
/* indirizzo da mandare agli invitati: quello di questa pagina, o il sito pubblico se la pagina è un'anteprima o un file locale */
const SITE = "https://emanueleborto.github.io/Cena-con-delitto/";
const appBase = () => (location.protocol === "https:" && !/claude/i.test(location.hostname) ? location.origin + location.pathname : SITE);
const appLink = code => appBase() + "#busta" + (code ? "-" + code : "");
function vBuste() {
  const c = C();
  if (S.n < c.min) return `<div class="wrap page"><p class="warn">Servono almeno ${c.min} giocatori per «${esc(c.title)}». <a href="#prepara">Torna a Prepara</a>.</p></div>`;
  const envs = S.perm.map((ri, p) => {
    const e = entry(c, ri, S.seed), code = codeFor(c, ri, S.seed), nm = pname(p), op = !!S.opened[p];
    const msg = `Cena con delitto «${c.title}». ${nm}, il tuo personaggio è ${e.n} (${e.r}). Apri la tua busta segreta da qui: ${appLink(code)} (se serve, il codice è ${code}). Non mostrarla a nessuno!`;
    return `<div class="envt ${op ? "open" : ""}"><button class="envb" data-a="open" data-p="${p}" aria-label="Busta di ${esc(nm)}">${ILL.env(nm.charAt(0).toUpperCase(), op)}<span class="nm">${esc(nm)}</span><span class="st">${op ? "aperta, tocca per rileggerla" : "sigillata"}</span></button>
      <div class="meta"><span class="code">${code}</span><button data-a="qr" data-p="${p}" aria-label="Codice QR della busta di ${esc(nm)}">QR</button><button data-a="copy" data-t="${esc(appLink(code))}" aria-label="Copia il link della busta di ${esc(nm)}">Copia link</button><a href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">WhatsApp</a></div></div>`;
  }).join("");
  if(!S.distributed){S.distributed=true;save()}
  return `<div class="wrap page"><header class="phead"><h1>Le buste</h1><p class="lead">«${esc(c.title)}», ${S.n} giocatori. Ogni busta è per una sola persona: chi la apre deve essere il suo proprietario. Le aperture sui telefoni personali non vengono registrate qui. I link funzionano anche dopo un rimescolamento.</p></header><div class="envs">${envs}</div>
    <div class="tile finalnote"><span class="seal" style="width:64px;height:64px;font-size:30px">?</span><div><h3 style="margin:0 0 4px">E la busta finale?</h3><p class="mute" style="margin:0">La soluzione non è in nessuna di queste buste. È chiusa nella busta finale, che si apre al caffè dalla scheda «Serata», tenendo premuto il sigillo. Fino ad allora non la vede nessuno, nemmeno chi ha preparato.</p></div></div>
  <section class="sec"><h2>Come consegnarle</h2>
    <div class="ways"><div class="tile"><h3>Sul telefono di ognuno <span class="tag">consigliato</span></h3><p>Sotto ogni busta ci sono un codice QR e un link personale. Chi inquadra il QR, o tocca il link ricevuto su WhatsApp, trova la sua busta già pronta da aprire e la può rileggere quando vuole.</p></div>
    <div class="tile"><h3>Passando questo telefono</h3><p>Toccate una busta e date il telefono al suo proprietario: la apre, legge e la richiude. Per rileggerla durante la cena, la ritocca quando nessuno guarda.</p></div>
    <div class="tile"><h3>Su carta</h3><p>I segnaposto hanno nome, personaggio e QR della busta: ritagliateli e metteteli sui piatti. Oppure stampate le buste intere, un foglio a testa, senza guardarle.</p><div class="row"><button class="btn" data-a="prseg">Stampa i segnaposto</button><button class="btn" data-a="prall">Stampa le buste</button><button class="btn" data-a="copyall">Copia il testo</button></div></div></div></section></div>`;
}

/* ---------- serata ---------- */
function todo(s, i, c) {
  const nr = "<b>" + esc(pname(narrator(i))) + "</b>", pw = isArc(c) ? ["Chi vuole usa il proprio potere dal riquadro «Poteri arcani»: uno a testa per portata."] : [];
  if (s.k === "aperitivo") return [`${nr} legge ad alta voce il testo di benvenuto.`, "Giro di presentazioni nell'ordine indicato: ognuno dice nome e mestiere del personaggio e racconta «Cosa sanno tutti di te».", "Chiacchierate liberamente, già nei panni dei personaggi.", "Quando tutti si sono presentati, premete «Avanti»."];
  if (s.k === "delitto") return [`${nr} legge il racconto del delitto, con il tono giusto. Abbassare le luci aiuta.`, "Da questo momento l'assassino è seduto a tavola con voi.", "Premete «Avanti» per cominciare l'indagine."];
  if (s.k === "atto") return [`${nr} legge ad alta voce il testo di questa portata.`, "Toccate gli indizi uno alla volta: ognuno lo legge ad alta voce la persona indicata.", `Ognuno guarda nella propria busta le azioni per «${esc(s.course)}» e le svolge mentre si mangia: domande, accuse, rivelazioni.`, ...pw, "Allo scadere del timer, o a fine portata, premete «Avanti»."];
  if (s.k === "accuse") return [`${nr} legge il testo.`, "Chi vuole fa un'accusa, un minuto a testa: chi è stato, come e perché.", ...pw, "Voto segreto: passate il telefono, ognuno tocca il proprio nome e sceglie il colpevole.", "Quando hanno votato tutti, chiudete la votazione e passate alla busta finale."];
  return ["Riunitevi tutti attorno al telefono.", "Se volete, prima chiedete all'assassino di alzarsi e confessare in modo teatrale.", `${nr} tiene premuto il sigillo e legge ad alta voce la soluzione.`, "Segnate gli obiettivi completati e guardate la classifica."];
}
const pwOpen = s => s.k === "atto" || s.k === "accuse";
function powersHTML(c, i) {
  const s = c.steps[i], first = c.steps.findIndex(x => x.k === "atto");
  const sil = Object.keys(S.silenced).filter(p => S.silenced[p] === i).map(p => pname(+p));
  const fro = Object.keys(S.frozen).filter(p => i <= S.frozen[p]).map(p => pname(+p));
  const log = S.pwLog.slice().reverse();
  return `<div class="tile pwp"><div class="pwh">${SIGIL}<h3>Poteri arcani</h3></div>
    ${pwOpen(s) ? `<p class="small" style="margin:0">Uno per giocatore a ogni portata, finché ha usi. Chi lo usa prende il telefono e sceglie in privato.</p><button class="btn arc" data-a="pw-start">Usa un potere: passa il telefono</button>` : `<p class="small">${i < first ? "I poteri si sbloccano dall'antipasto." : "Il tempo dei poteri è finito: ora parla la busta finale."}</p>`}
    ${S.evt[i] ? `<p class="evb">${esc(S.evt[i])} ha cambiato le regole di questa portata: poteri ricaricati, silenzi e geli sciolti.</p>` : ""}
    ${sil.length ? `<p class="silb">Ammutoliti fino alla prossima portata: <b>${sil.map(esc).join(", ")}</b></p>` : ""}
    ${fro.length ? `<p class="silb frz">Poteri gelati: <b>${fro.map(esc).join(", ")}</b></p>` : ""}
    ${log.length ? `<ol class="pwlog">${log.slice(0, 8).map(l => `<li><span class="pc">${esc((c.steps[l.st] || {}).course || "")}</span>${esc(l.txt)}</li>`).join("")}</ol>` : '<p class="small" style="margin:0">Nessun potere usato, finora.</p>'}</div>`;
}
let freshClue = null;
function vSerata() {
  const c = C(), st = c.steps, i = Math.min(S.step, st.length - 1), s = st[i], map = pmap();
  if (S.n < c.min) return `<div class="wrap page"><p class="warn">Servono almeno ${c.min} giocatori per «${esc(c.title)}». <a href="#prepara">Torna a Prepara</a>.</p></div>`;
  if (T.step !== i) tmLoad(i, Math.round((MINUTES[s.k] || 20) * 60 * (S.pace||1)));
  const strip = st.map((x, k) => `<button class="cs ${k === i ? "on" : ""} ${k > S.reached ? "lock" : ""}" data-a="step" data-i="${k}" ${k > S.reached ? 'aria-disabled="true"' : ""} ${k === i ? 'aria-current="step"' : ""}><b>${esc(x.course)}</b><span>${k < i ? "fatto" : k === i ? "ora" : k > S.reached ? "chiusa" : "già vista"}</span></button>`).join("");
  let main = "", side = `<div class="tile todo"><h3>Cosa fare ora</h3><ol>${todo(s, i, c).map(t => "<li>" + t + "</li>").join("")}</ol></div>`;
  if (s.k !== "aperitivo" || isArc(c)) side += tableHTML(c, i);
  if (isArc(c) && !S.revealed) side += powersHTML(c, i);
  if (s.read) main += `<div class="tile read"><span class="lab">Legge ad alta voce ${esc(pname(narrator(i)))}</span>${fmt(s.read, c, map)}</div>`;
  if (s.k === "aperitivo") side += `<div class="tile"><h3>Ordine delle presentazioni</h3><ol class="order">${S.perm.map((ri, p) => { const e = entry(c, ri, S.seed); return `<li><b>${esc(pname(p))}</b>: ${esc(e.n)}, ${esc(e.r)}</li>`; }).join("")}</ol></div>`;
  if (s.k === "atto") {
    const ai = st.slice(0, i + 1).filter(x => x.k === "atto").length;
    main += (s.clues || []).map((t, j) => { const k = i + "." + j, who = esc(pname(reader(i, j))), ea = S.early[k] !== undefined; return S.clues[k] ? `<div class="clue open ${ea ? "early" : ""} ${freshClue === k ? "fresh" : ""}"><div class="lab"><span>Indizio ${ai}.${j + 1}${ea ? ", anticipato da un potere" : ""}</span><span>Lo legge ${who}</span></div><p>${fmt(t, c, map)}</p></div>` : `<button class="clue" data-a="clue" data-k="${k}"><div class="lab"><span>Indizio ${ai}.${j + 1}</span><span>Lo legge ${who}</span></div><span class="tap"><span class="seal" style="width:34px;height:34px;font-size:17px">${ai}</span>Tocca per svelarlo: ${who} lo legge a tutti</span></button>`; }).join("");
  }
  const early = Object.keys(S.early).filter(k => +k.split(".")[0] > i);
  if (early.length) main += `<div class="tile pwp"><div class="pwh">${SIGIL}<h3>Indizi anticipati da un potere</h3></div>${early.map(k => { const [a, b] = k.split(".").map(Number); return `<p>${fmt(st[a].clues[b], c, map)}</p>`; }).join("")}<p class="small">Ricompariranno nella loro portata, già aperti.</p></div>`;
  const bons = Object.keys(S.bon).filter(b => S.bon[b] <= i);
  if (bons.length && s.k !== "soluzione") main += `<div class="tile pwp bonus"><div class="pwh">${SIGIL}<h3>Prove aggiunte dai poteri</h3></div>${bons.map(b => `<p>${fmt(c.bonus[b], c, map)}</p>`).join("")}</div>`;
  if (s.k === "accuse") main += voteHTML(c, map);
  if (s.k === "soluzione") main += finalHTML(c, map);
  if (s.k !== "soluzione") {
    const mm = Math.floor(T.left / 60), ss = T.left % 60;
    side += `<div class="tile timer ${T.left === 0 ? "end" : ""}"><h3>Timer della portata</h3><span class="tv" id="tv">${mm}:${String(ss).padStart(2, "0")}</span><div class="row" style="margin-top:10px"><button data-a="t-run">${T.run ? "Pausa" : "Avvia"}</button><button data-a="t-add" data-d="-60">−1 min</button><button data-a="t-add" data-d="300">+5 min</button></div><p class="small" style="margin:8px 0 0">Solo un aiuto: il ritmo lo decide la cucina.</p></div>`;
  }
  side += moveTile();
  side += `<div class="tile ctl"><h3>Cinematiche</h3><p class="small" style="margin:0 0 10px">Una breve scena animata si apre a ogni cambio di portata. Toccate lo schermo per andare avanti.</p><div class="row"><button data-a="cine-play">Rivedi questa</button><button data-a="cine-tog" aria-pressed="${P.cine}">${P.cine ? "Attive" : "Spente"}</button></div></div>`;
  const next = i < st.length - 1 ? `<button class="btn main" data-a="next">Avanti: ${esc(st[i + 1].course)} <span class="ar">→</span></button>` : `<button class="btn" data-a="newnight">Ricomincia la serata</button>`;
  return `<div class="wrap page"><nav class="courses" aria-label="Portate">${strip}</nav><div class="track" aria-hidden="true"><span style="width:${Math.round(i / (st.length - 1) * 100)}%"></span></div>
    <div class="deskTools"><button class="btn" data-a="notebook">Taccuino · ${Object.keys(S.clues).length} indizi</button>${s.k!=="soluzione"?'<button class="btn" data-a="timerJump">Timer <span id="quickTime">'+Math.floor(T.left/60)+':'+String(T.left%60).padStart(2,"0")+'</span></button>':""}<button class="btn" data-a="seating">Al tavolo · ${S.n}</button></div><div class="shead"><div class="tile h"><p class="kick">${esc(s.course)}, portata ${i + 1} di ${st.length}</p><h2>${esc(s.title)}</h2>${s.read ? `<span class="narr">Legge ad alta voce <b>${esc(pname(narrator(i)))}</b></span>` : ""}</div><div class="tile art">${posterOf(c, 1)}<button class="replay" data-a="cine-play" aria-label="Rivedi la cinematica di questa portata">▶ Cinematica</button></div></div>
    <div class="sgrid"><div class="col">${main}</div><aside class="col">${side}</aside></div>
    ${s.k === "soluzione" && S.revealed ? solHTML(c, map) : ""}
    <div class="navb"><button class="btn prevb" data-a="step" data-i="${i - 1}" ${i === 0 ? "disabled" : ""} aria-label="Portata precedente"><i aria-hidden="true">←</i><span>Portata precedente</span></button>${next}</div></div>`;
}
function voteHTML(c, map) {
  const n = S.n, v = Object.keys(S.ballots).length;
  if (!S.closed) return `<div class="tile"><h3>Voto segreto</h3><p class="mute" style="margin:0">Passate il telefono: ognuno tocca il proprio nome, sceglie il colpevole e conferma. I voti restano nascosti finché non chiudete la votazione.</p>
    <div class="prog"><span style="width:${Math.round(v / n * 100)}%"></span></div><p class="small" style="margin:0 0 14px">Hanno votato ${v} su ${n}</p>
    <div class="row"><button class="btn main" data-a="vstart" ${v >= n ? "disabled" : ""}>${v >= n ? "Hanno votato tutti" : "Vota: passa il telefono"}</button><button class="btn" data-a="vclose">Chiudi la votazione</button></div></div>`;
  const t = tally(), rows = Object.entries(t).sort((a, b) => b[1] - a[1]), max = rows.length ? rows[0][1] : 1, dbl = Object.keys(S.ballots).some(p => S.double[p]);
  return `<div class="tile"><h3>Risultato del voto</h3><p class="small" style="margin:0">${v} ${v === 1 ? "votante" : "votanti"}${dbl ? ", con almeno un voto doppio per un potere" : ""}. Il più accusato non è per forza il colpevole: lo dirà la busta finale.</p><div class="res">${rows.map(([k, x], j) => `<div class="rs"><span>${fmt("[[" + k + "]]", c, map)}</span><span class="v">${x}</span><span class="b" style="width:${Math.round(x / max * 100)}%;animation-delay:${j * .12}s"></span></div>`).join("") || '<p class="small">Nessun voto registrato.</p>'}</div>
    ${S.revealed?'<p class="small">Votazione definitiva · Soluzione rivelata</p>':'<div class="row"><button class="btn" data-a="vreopen">Riapri la votazione</button></div>'}</div>`;
}
function finalHTML(c, map) {
  if (!S.closed && !S.revealed) return '<div class="tile"><h3>Il sigillo è ancora intatto</h3><p>Chiudete prima la votazione.</p><button class="btn main" data-a="step" data-i="'+(c.steps.length-2)+'">Torna al voto</button></div>';
  if (!S.revealed) return `<div class="tile final"><h3>La busta finale</h3>
    <div class="bigenv" id="fenv"><div class="bk"></div><div class="lt"></div><div class="fr"></div><div class="fl"></div><button class="sl" id="hold" aria-label="Tieni premuto il sigillo per aprire la busta finale">?<svg class="ring" viewBox="0 0 100 100"><circle id="ringc" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="0 100"/></svg></button></div>
    <p><b>Tenete premuto il sigillo per due secondi</b> per spezzarlo.</p><p class="small">Così nessuno la apre per sbaglio.</p>
    ${S.closed ? "" : '<p class="warn">La votazione non è ancora chiusa: tornate al Dolce prima di aprire, se non avete votato.</p>'}</div>`;
  return `<div class="tile final done"><div class="bigenv opened"><div class="bk"></div><div class="lt"></div><div class="fr"></div><div class="fl"></div></div><p>La busta è aperta: leggete ad alta voce qui sotto.</p></div>`;
}
let freshReveal = false;
function lettersOf(name) { let n = 0; return name.split(" ").map(w => `<span class="wd">${Array.from(w).map(ch => `<span class="lt" style="animation-delay:${(.15 + n++ * .05).toFixed(2)}s">${esc(ch)}</span>`).join("")}</span>`).join(" "); }
function solHTML(c, map) {
  const ki = c.chars.find(x => x.id === c.sol.chi), t = tally(), max = Math.max(0, ...Object.values(t)), caught = max > 0 && (t[ki.id] || 0) === max;
  const rows = S.perm.map((ri, p) => { const e = entry(c, ri, S.seed), right = S.ballots[p] === ki.id, g = S.goals[p] || 0, esc5 = e.key === ki.id && !caught; return { p, e, right, g, esc5, pts: (right ? 3 : 0) + (esc5 ? 5 : 0) + g }; }).sort((a, b) => b.pts - a.pts || a.p - b.p);
  const best = rows.length ? rows[0].pts : 0, an = freshReveal ? " anim" : "";
  return `<div class="sol${an}"><div class="tile"><p class="kick">L'assassino è</p><h2 class="who" aria-label="${esc(ki.n)}">${freshReveal ? lettersOf(ki.n) : esc(ki.n)}</h2><p class="mute">${map[ki.id] ? "interpretato da <b style=\"color:var(--ink)\">" + esc(map[ki.id]) + "</b>. " : ""}${caught ? "La tavola l'ha smascherato!" : max > 0 ? "L'ha fatta franca: il più accusato era un innocente." : "Nessun voto registrato."}</p></div>
    <div class="grid2"><div class="tile"><h3>Il movente</h3><p>${esc(c.sol.movente)}</p></div><div class="tile"><h3>Come è andata</h3><p>${esc(c.sol.metodo)}</p></div>
    <div class="tile"><h3>Gli indizi decisivi</h3><ul>${c.sol.prove.map(x => "<li>" + esc(x) + "</li>").join("")}</ul></div><div class="tile"><h3>E gli altri sospettati?</h3><p>${esc(c.sol.falsi)}</p></div></div>
    <div class="tile" style="margin-top:14px"><h3>Classifica della serata</h3><p class="small" style="margin:0 0 12px">+3 a chi ha votato l'assassino, +5 all'assassino se non è stato il più votato (a pari merito è smascherato), +1 per ogni obiettivo completato: ognuno dichiara i suoi e li segnate qui.</p>
      <div class="score">${rows.map(r => `<div class="sc ${r.pts === best && best > 0 ? "top" : ""}"><span><span class="p">${esc(pname(r.p))}</span><span class="c">${esc(r.e.n)}${r.right ? ", voto giusto +3" : ""}${r.esc5 ? ", assassino impunito +5" : ""}</span></span><span class="g">obiettivi <button data-a="goal" data-p="${r.p}" data-d="-1" aria-label="Un obiettivo in meno">−</button><b>${r.g}/${r.e.obj.length}</b><button data-a="goal" data-p="${r.p}" data-d="1" aria-label="Un obiettivo in più">+</button></span><span class="pt2">${r.pts}</span></div>`).join("")}</div></div></div>`;
}

/* ---------- regole ---------- */
function vRegole() {
  const ghosts = CASI.filter(c => c.ghost).map(c => "«" + c.title + "»").join(", "), arcT = SORTED.filter(isArc).map(c => "«" + c.title + "»").join(", ");
  const blocks = [
    ["breve", "In breve", `<p>Una cena con delitto è un gioco di ruolo a tavola. Ognuno riceve in una busta segreta un personaggio, con un segreto da nascondere, degli obiettivi e delle azioni da fare a ogni portata. Durante la cena avviene un omicidio: l'assassino è uno di voi, e solo lui lo sa.</p><p>Portata dopo portata l'app mette in scena la storia con una breve cinematica, racconta e svela gli indizi; voi recitate, fate domande, nascondete i vostri segreti e cercate di capire chi è stato. Al dolce si vota, al caffè si apre la busta finale con la soluzione.</p><p><b>Non c'è un master.</b> Giocano tutti, anche chi prepara la serata: l'app indica di volta in volta chi deve leggere, e la soluzione non la vede nessuno fino alla fine.</p>`, 1],
    ["serve", "Cosa serve", `<ul><li><b>Il telefono della serata</b>: quello di chi prepara. Resta sul tavolo e passa di mano quando serve: per leggere, per svelare gli indizi, per usare i poteri, per votare. Se riuscite a collegarlo a una TV, le cinematiche fanno un altro effetto.</li><li><b>Il telefono di ognuno</b> (consigliato): per leggere la propria busta con il codice segreto, senza passarsi il telefono.</li><li><b>Spazio per muoversi</b>: le azioni chiedono di parlare con gli altri, cambiare posto, prendere qualcuno in disparte.</li><li><b>Costumi e menù a tema</b>: suggeriti nella scheda di ogni storia. Non obbligatori, ma fanno metà della serata.</li></ul>`],
    ["prima", "Prima della cena", `<ol><li>In «Le storie» sfogliate le schede: ce ne sono ${CASI.length}, classiche e Arcane, dal mito al futuro. La prima volta provate «L'ultima carbonara», più corta. Toccate «Gioca questa storia».</li><li>In «Prepara» impostate il numero di giocatori e scrivete i nomi. Ogni storia ha un minimo di giocatori, scritto sulla sua scheda: sotto quel numero mancherebbero personaggi necessari alla soluzione. Se siete più dei personaggi disponibili, l'app crea ruoli aggiuntivi.</li><li>L'app assegna i personaggi a caso. Chi prepara vede solo nomi e mestieri, mai i segreti né il colpevole. Se volete scambiare dei ruoli a mano, fatelo adesso: dopo, cambiare qualcosa ridistribuisce i personaggi.</li><li>Nell'invito indicate il dress code e, se volete, il personaggio di ciascuno: nome e mestiere sono pubblici.</li><li>Consegnate le buste qualche giorno prima o almeno mezz'ora prima di sedervi, così ognuno ha il tempo di leggere e prepararsi.</li></ol>`],
    ["buste", "Consegnare le buste", `<ul><li><b>Sul telefono di ognuno (consigliato).</b> Chi prepara condivide il link dell'app nel gruppo. In «Le buste», sotto ogni busta, c'è un codice: mandatelo solo a quella persona (il tasto WhatsApp prepara il messaggio). Ognuno apre l'app, va su «La mia busta», inserisce il codice e può rileggerla quando vuole.</li><li><b>Passando il telefono.</b> Toccate la busta di una persona e dategli il telefono: conferma di essere lui, legge e richiude. Durante la cena può riaprirla toccandola di nuovo.</li><li><b>Su carta.</b> «Copia tutte le buste», incollate in un documento, stampate e mettete ogni foglio in una busta vera con il nome sopra.</li></ul><p>In ogni caso: la busta di un altro non si apre. Rovina il gioco prima di tutto a chi la sbircia.</p>`],
    ["regole", "Le regole d'oro", `<ol><li><b>La tua busta è solo tua.</b> Non mostrarla e non leggerla ad alta voce, tranne la parte «Cosa sanno tutti di te».</li><li><b>Sui tuoi segreti puoi mentire o tacere.</b> Sono tuoi: difendili.</li><li><b>Sul delitto mente solo l'assassino.</b> Su dove eri, cosa hai fatto e cosa hai visto al momento del delitto, tutti gli altri dicono la verità oppure si rifiutano di rispondere. Rifiutarsi è lecito, ma fa sospettare.</li><li><b>Resta nel personaggio.</b> Le azioni sono una traccia, non un copione: improvvisa, reagisci, esagera.</li><li><b>Quello che sai è una carta da giocare.</b> Rivelalo quando ti conviene, come dice la tua busta.</li><li><b>Nessuno guarda avanti.</b> Le portate si sbloccano in ordine, gli indizi si svelano solo quando tocca, la busta finale si apre solo al caffè.</li></ol>`],
    ["portate", "Durante la cena, portata per portata", `<p>Aprite la scheda «Serata» sul telefono della serata. In alto vedete le portate; ognuna si sblocca premendo «Avanti». A ogni cambio di portata parte una cinematica di pochi secondi: toccate lo schermo per andare avanti, «Salta» per chiuderla. Si può rivedere o spegnere dalla stessa scheda. Poi ogni schermata dice chi legge e cosa fare.</p><div class="steps"><div class="st"><b>Aperitivo</b><span>Una persona indicata dall'app legge l'introduzione. Poi giro di presentazioni nell'ordine mostrato: ognuno presenta il proprio personaggio. Circa 15 minuti.</span></div><div class="st"><b>Il delitto</b><span>Un'altra persona legge il racconto dell'omicidio. Da qui l'assassino è tra voi. In «Una canzone per morire» il delitto arriva dopo l'antipasto, e la vittima la interpreta un giocatore.</span></div><div class="st"><b>Antipasto, primo, secondo</b><span>Le tre fasi dell'indagine, circa 25 minuti l'una. Si legge il testo della portata, poi si svelano gli indizi uno alla volta: ognuno lo legge ad alta voce un giocatore diverso. Intanto ognuno svolge le azioni della propria busta per quella portata.</span></div><div class="st"><b>Dolce</b><span>Le accuse: chi vuole, un minuto a testa, dice chi è stato, come e perché. Poi il voto segreto.</span></div><div class="st"><b>Caffè</b><span>La busta finale: soluzione, spiegazione completa e classifica.</span></div></div>`, 1],
    ["arcani", "Le storie Arcane", `<p>Le storie con il sigillo ${SIGIL.replace('class="glyph"', 'class="glyph" style="width:18px;height:18px;vertical-align:-3px;color:var(--arc)"')} sono Arcane (${arcT}). Valgono tutte le regole di sempre, più un potere per ogni personaggio, descritto nella sua busta. I poteri cambiano l'indagine: fanno leggere un pensiero, anticipano un indizio, zittiscono un sospettato, proteggono o fanno pesare di più un voto.</p><ul><li><b>Come si usa.</b> Nella scheda «Serata» premete «Usa un potere: passa il telefono». Chi lo usa tocca il proprio nome, legge il potere in privato, sceglie il bersaglio se serve e conferma.</li><li><b>Quando.</b> Dall'antipasto al dolce, al massimo un potere per giocatore a ogni portata.</li><li><b>Quante volte.</b> Ogni potere ha i suoi usi, quasi sempre uno. Quando finiscono, il potere è esaurito.</li><li><b>Pubblici, privati e segreti.</b> Verità, Silenzio, Gelo, Cura, Ricarica, Evento, Prova in più e Rivelazione vengono annunciati alla tavola. Visione, Lettura del pensiero, Guida, Profezia, Due volti, Tentazione, Legame, Riscatto e Fortuna mostrano qualcosa solo a chi li usa: la tavola sa soltanto che un potere è stato usato. Protezione e Voto doppio restano segreti.</li><li><b>Condizioni.</b> Alcuni poteri si sbloccano solo dalla seconda portata di indagine: lo dice la busta. Il Gelo blocca un potere per due portate, la Cura e l'Evento lo sciolgono. La Tentazione si paga: chi la usa resta ammutolito.</li><li><b>Protezione.</b> Respinge il primo potere usato contro chi la possiede (tutti quelli con un bersaglio, tranne Cura e Ricarica, che aiutano). Chi l'ha lanciato perde comunque il suo uso.</li><li><b>Il tavolo.</b> Nella scheda «Serata» il riquadro «Il tavolo» mostra chi interpreta chi e lo stato di ogni potere: pronto, usato, gelato, esaurito. Toccando un nome pronto si apre direttamente il suo potere.</li><li><b>Nessun potere svela la soluzione.</b> Mostrano indizi, ricordi e segreti, mai il nome dell'assassino. E anche con un potere, sul delitto mente solo l'assassino.</li></ul><div class="ptypes">${Object.entries(PWT).map(([k, t]) => `<div>${pg(k)}<b>${esc(t.l)}</b><span>${esc(t.h)}</span></div>`).join("")}</div>`, 1, 1],
    ["voto", "Il voto segreto", `<p>Al dolce premete «Vota: passa il telefono». Il telefono gira: ognuno tocca il proprio nome, sceglie il colpevole tra i personaggi e conferma. Non si può votare il proprio personaggio; anche l'assassino vota, ovviamente qualcun altro. Nessuno vede i voti finché non si chiude la votazione. Se qualcuno sbaglia, si può riaprire.</p>`],
    ["finale", "La busta finale", `<p>Contiene la soluzione: chi è stato, perché, come, quali indizi portavano a lui e la verità sugli altri sospettati. Si apre tenendo premuto il sigillo per due secondi, così nessuno la apre per sbaglio. Consiglio: prima di aprirla, chiedete all'assassino di alzarsi e confessare in modo teatrale. Poi una persona legge tutto ad alta voce.</p>`],
    ["punti", "Il punteggio", `<ul><li><b>+3</b> a chi ha votato l'assassino.</li><li><b>+5</b> all'assassino se non è stato il più votato. Se è il più votato, anche a pari merito, è stato scoperto.</li><li><b>+1</b> per ogni obiettivo della propria busta completato. Ognuno li dichiara sul proprio onore e si segnano nella busta finale.</li></ul><p>L'app calcola la classifica. Vince chi ha più punti; i premi per il miglior attore li decidete voi.</p>`],
    ["giocati", "Le storie già giocate", `<p>Ogni storia è a botta singola: dopo la busta finale chi c'era conosce la soluzione, e rigiocarla con lo stesso gruppo non ha senso. Quando aprite la busta finale, l'app segna la storia come giocata, con la data, e la timbra nel catalogo.</p><ul><li>In «Le storie» vedete <b>tutte</b> le storie, solo quelle <b>da giocare</b> o solo quelle <b>già giocate</b>, e potete filtrare per tipo e per epoca.</li><li>Sotto ogni storia il pulsante «Già giocata?» vi permette di segnarla o di toglierla a mano, per esempio se l'avete giocata senza l'app o se una parte del gruppo è nuova.</li><li>«Pesca una storia nuova» sceglie a sorpresa tra quelle che non avete ancora giocato.</li></ul><p>L'elenco resta salvato sul telefono di chi prepara.</p>`],
    ["casi", "Casi particolari", `<ul><li><b>Il Fantasma</b>, in ${ghosts || "alcune storie"}: chi interpreta la vittima gioca da vivo nell'antipasto, muore in scena e poi risponde solo «sì», «no» o «non lo so». Non sa chi l'ha ucciso. Vota anche lui.</li><li><b>Personaggi con regole speciali</b>: un androide che non sa mentire, un pappagallo che ripete le parole, un draghetto che non parla. La regola è scritta nella loro busta e vale più delle regole generali.</li><li><b>Ruoli aggiuntivi</b>: quando siete più dei personaggi della storia, alcuni ricevono un ruolo extra. Non sono sospettati e non possono essere l'assassino, ma hanno segreto, obiettivi, azioni (e nelle storie Arcane un potere) e partecipano alla classifica.</li><li><b>I personaggi citati nella tua busta sono sempre a tavola.</b> Se apri la busta dal telefono della serata, accanto ai nomi vedi anche chi li interpreta.</li><li><b>Manca qualcuno all'ultimo?</b> Non cambiate il numero di giocatori: ridistribuirebbe tutti i ruoli. Un volontario prende anche la busta dell'assente e la gioca insieme alla propria.</li></ul>`]
  ];
  const faq = [["Chi prepara può giocare?", "Sì. Vede solo nomi, mestieri e codici, mai segreti o colpevole. Basta che non apra le buste degli altri."], ["Se ricarico la pagina perdo tutto?", "No. Su questo telefono restano salvati storia, giocatori, buste aperte, indizi svelati, poteri usati, voti e l'elenco delle storie giocate."], ["Si può tornare indietro?", "Sì, alle portate già giocate. Quelle future restano chiuse finché non premete «Avanti»."], ["Le cinematiche si possono saltare?", "Sì: toccate lo schermo per passare alla scena successiva o «Salta» per chiuderla. Nella scheda «Serata» potete rivederle o spegnerle. Se sul telefono è attiva la riduzione del movimento, non partono da sole e anche la scena della home resta ferma."], ["Nelle storie Arcane chi ha quale potere?", "Lo sa solo chi apre la propria busta. La scheda della storia mostra quali poteri sono in gioco, non a chi spettano."], ["Un potere può svelare l'assassino?", "No. Può mostrare un indizio in anticipo, un ricordo di un altro personaggio o una risposta sincera su un segreto, ma mai la soluzione: tocca sempre a voi mettere insieme i pezzi."], ["Abbiamo già giocato una storia: possiamo rigiocarla?", "Con lo stesso gruppo no: la soluzione la conoscete. Con un gruppo nuovo sì: toglietela dalle giocate con il pulsante sotto la sua scheda."], ["Ho cambiato telefono e l'elenco delle giocate è vuoto.", "L'elenco è salvato sul telefono di chi prepara. Su un telefono nuovo segnate a mano le storie già giocate."], ["E se qualcuno capisce subito chi è stato?", "Se lo tiene per sé o sospetta ad alta voce, ma le accuse ufficiali si fanno al dolce. Spesso chi è sicuro presto sbaglia."], ["L'assassino deve mentire su tutto?", "No: sulle cose innocue conviene dire la verità. Mentire su tutto è il modo più veloce per farsi scoprire."], ["E se non indovina nessuno?", "Vince l'assassino, con 5 punti. La busta finale spiega comunque tutto."], ["Quanto dura?", "Circa un'ora e mezza «L'ultima carbonara», due ore e mezza le altre. Il timer di ogni portata è solo indicativo."], ["Il codice non funziona.", "Controllate lettera, numeri e trattino (per esempio V27-418). Se nel frattempo chi prepara ha cambiato storia, numero o ruoli, i codici sono cambiati: fateveli rimandare."]];
  return `<div class="wrap page"><header class="phead"><h1>Come si gioca</h1><p class="lead">Tutto quello che serve sapere, per chi prepara e per chi gioca. Leggetelo una volta prima della serata: evita incomprensioni a tavola.</p></header>
    <div class="toc">${blocks.map(b => `<button data-a="goto" data-t="r-${b[0]}">${b[1]}</button>`).join("")}<button data-a="goto" data-t="r-faq">Domande frequenti</button></div>
    <div class="rules">${blocks.map(b => `<div class="tile ${b[3] ? "wide" : ""} ${b[4] ? "arcr" : ""}" id="r-${b[0]}"><h3>${b[1]}</h3>${b[2]}</div>`).join("")}
    <div class="tile wide" id="r-faq"><h3>Domande frequenti</h3>${faq.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div></div></div>`;
}

/* ---------- la mia busta ---------- */
/* codici QR: la libreria si carica solo quando serve */
let qrP = null;
const qrLib = () => qrP || (qrP = new Promise((ok, no) => { if (window.qrcode) return ok(); const x = document.createElement("script"); x.src = "qr.js"; x.onload = ok; x.onerror = () => { qrP = null; no(); }; document.head.appendChild(x); }));
function qrSVG(t) {
  const q = qrcode(0, t.length > 400 ? "L" : "M"); q.addData(t); q.make();
  const n = q.getModuleCount(); let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let w = 1; while (x + w < n && q.isDark(y, x + w)) w++; d += `M${x} ${y}h${w}v1h-${w}z`; x += w; }
  return `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges" role="img" aria-label="Codice QR"><rect x="-3" y="-3" width="${n + 6}" height="${n + 6}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
const qrFail = () => toast("Non riesco a creare il codice QR: controlla la connessione e riprova");
function qrBusta(p) {
  const c = C(), ri = S.perm[p], e = entry(c, ri, S.seed), code = codeFor(c, ri, S.seed), nm = pname(p);
  qrLib().then(() => showOv(`<div class="dlg tile"><h2>Busta di ${esc(nm)}</h2><div class="qrb">${qrSVG(appLink(code))}</div><span class="codeb">${code}</span><p>${esc(nm)} lo inquadra con la fotocamera del suo telefono e trova la busta di ${esc(e.n)}. Gli altri non devono inquadrarlo.</p><div class="row"><button class="btn main" data-a="close" data-focus>Fatto</button></div></div>`), qrFail);
}
function printDoc(html) {
  document.getElementById("prn").innerHTML = html; document.body.classList.add("printing");
  /* ogni busta sta in un foglio solo: quella dell'assassino, più lunga, non si deve riconoscere dal numero di pagine */
  const pr = document.getElementById("prn"); pr.classList.add("mis");
  pr.querySelectorAll(".sheet").forEach(x => { for (let z = .8; z >= .46; z -= .04) { x.style.zoom = z.toFixed(2); if (x.getBoundingClientRect().height <= 1000) break; } });
  pr.classList.remove("mis");
  const end = () => { document.body.classList.remove("printing"); document.getElementById("prn").innerHTML = ""; removeEventListener("afterprint", end); };
  addEventListener("afterprint", end); setTimeout(() => print(), 60);
}
function printSeg() {
  const c = C();
  qrLib().then(() => printDoc(`<div class="pseg">${S.perm.map((ri, p) => { const e = entry(c, ri, S.seed), code = codeFor(c, ri, S.seed); return `<div><div><b>${esc(pname(p))}</b><p>stasera è<br><strong>${esc(e.n)}</strong><br>${esc(e.r)}</p><p>Inquadra il codice per aprire la tua busta. Non mostrarla a nessuno.</p></div><div>${qrSVG(appLink(code))}<small>${code}</small></div></div>`; }).join("")}</div>`), qrFail);
}
function printAll() { const c = C(), map = pmap(); printDoc(S.perm.map((ri, p) => `<div class="sheet">${cardHTML(c, entry(c, ri, S.seed), pname(p), map)}</div>`).join("")); }

/* cambio di telefono: la serata intera viaggia dentro un link, dopo il #, quindi non passa da nessun server */
const b64u = t => btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), x => x.charCodeAt(0)));
function packS() {
  const o = { cid: S.cid, n: S.n, seed: S.seed, perm: S.perm, names: S.names.slice(0, S.n), opened: S.opened, tm:S.tm, distributed:!!S.distributed, notes:S.notes||'', pace:S.pace||1 }, d = NIGHT0();
  for (const k in d) if (k !== "tm" && JSON.stringify(S[k]) !== JSON.stringify(d[k])) o[k] = S[k];
  return b64u(JSON.stringify(o));
}
/* il link può arrivare da chiunque: si tiene solo ciò che ha la forma giusta */
function unpackS(t) {
  let o; try { o = JSON.parse(unb64u(t)); } catch (e) { return null; }
  const c = o && CASI.find(x => x.id === o.cid), int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  if (!c || !int(o.n, MIN_P, MAX_P) || !int(o.seed, 0, 999) || !Array.isArray(o.perm) || o.perm.length !== o.n || !Array.isArray(o.names)) return null;
  if (o.perm.slice().sort((a, b) => a - b).some((v, i) => v !== i)) return null;
  const r = { cid: c.id, n: o.n, seed: o.seed, perm: o.perm.slice(), names: o.names.slice(0, o.n).map(x => String(x || "").slice(0, 60)), sample: false, opened: {} }, d = NIGHT0();
  const flat = (v, okKey) => { const q = {}; if (v && typeof v === "object" && !Array.isArray(v)) for (const k in v) if (/^[\w.>-]{1,16}$/.test(k) && (!okKey || okKey(k)) && (typeof v[k] === "number" || typeof v[k] === "boolean" || (typeof v[k] === "string" && /^\w{1,20}$/.test(v[k])))) q[k] = v[k]; return q; };
  const isClue = k => { const [a, b] = k.split(".").map(Number); return !!(c.steps[a] && c.steps[a].clues && c.steps[a].clues[b]); };
  r.opened = flat(o.opened);
  for (const k in d) {
    if (k === "tm" || o[k] === undefined) continue;
    if (k === "step" || k === "reached") { if (int(o[k], 0, c.steps.length - 1)) r[k] = o[k]; }
    else if (k === "pwLog") { if (Array.isArray(o.pwLog)) r.pwLog = o.pwLog.slice(-60).filter(x => x && int(x.st, 0, 20)).map(x => ({ st: x.st, txt: String(x.txt || "").replace(/<[^>]*>/g, "").replace(/[<>]/g, "").slice(0, 600) })); }
    else if (typeof d[k] === "boolean") r[k] = o[k] === true;
    else if (typeof d[k] === "number") { if (int(o[k], 0, 999)) r[k] = o[k]; }
    else r[k] = flat(o[k], k === "clues" || k === "early" ? isClue : k === "bon" ? x => !!(c.bonus && c.bonus[x]) : null);
  }
  r.distributed=o.distributed===true; r.notes=String(o.notes||"").slice(0,1500);
  r.pace=[.75,1,1.25].includes(o.pace)?o.pace:1;
  r.tm=SessionRules.timer(o.tm,c.steps.length);
  const candidates=o.perm.map(i=>entry(c,i,o.seed)).filter(e=>!e.extra&&e.key!==c.ghost).map(e=>e.key);
  r.ballots=SessionRules.votes(r.ballots||{},o.perm.map(i=>entry(c,i,o.seed).key),candidates);
  r.reached = Math.max(r.reached || 0, r.step || 0);
  return fix(r);
}
function moveOut() {
  const url = appBase() + "#riprendi-" + packS(), ok = url.length < 2300;
  const go = q => showOv(`<div class="dlg tile"><h2>Continua su un altro telefono</h2>${q ? `<div class="qrb big">${qrSVG(url)}</div><p>Inquadratelo con l'altro telefono: ritrova storia, nomi, buste, indizi e voti a questo punto della serata.</p>` : "<p>I giocatori sono tanti e un QR non basta: copiate il link e apritelo sull'altro telefono. Ritrova storia, nomi, buste, indizi e voti a questo punto della serata.</p>"}<p class="small">Da quel momento usate solo l'altro telefono: i due non si aggiornano tra loro. Il link contiene la vostra serata, non mandatelo nel gruppo.</p><div class="row"><button class="btn" data-a="copy" data-t="${esc(url)}">Copia il link</button><button class="btn main" data-a="close" data-focus>Fatto</button></div></div>`);
  if (ok) qrLib().then(() => go(true), () => go(false)); else go(false);
}
let moveT = "";
function moveIn() {
  if (!moveT) return; const t = moveT; moveT = ""; history.replaceState(null, "", "#serata");
  const n = unpackS(t); if (!n) return toast("Questo link non contiene una serata valida: fatevelo rimandare");
  const c = CASI.find(x => x.id === n.cid);
  confirmOv("Riprendere la serata qui?", `«${esc(c.title)}», ${n.n} giocatori, arrivata a «${esc(c.steps[n.step].course)}». La serata salvata su questo telefono verrà sostituita.`, () => { snapshot(); S = n; T.step = -1; T.run = false; save(); }, "Riprendi");
}
const moveTile = () => `<div class="tile ctl"><h3>Cambia telefono</h3><p class="small" style="margin:0 0 10px">Il link include nomi, appunti e voti. Condividilo solo con chi gestisce la serata. Portate la serata su un altro telefono, al punto in cui siete.</p><button class="btn sm" data-a="mv-out">Continua altrove</button></div>`;
let bcode = "";
function vBusta() {
  return `<div class="wrap page"><section class="pentry ${bcode ? "linked" : ""}"><div class="tile"><h1 style="font-size:clamp(38px,5vw,54px)">Apri la tua busta</h1>
      <p class="forme" style="margin-top:12px"><b>Il codice è già inserito.</b> Controlla che nessuno guardi lo schermo, poi tocca «Apri».</p>
      <p class="mute" style="margin-top:12px">Inserisci il codice segreto che ti ha mandato chi prepara la serata, per esempio V27-418. Il codice apre solo la tua busta: non darlo a nessuno.</p>
      <form id="cf"><input id="codeIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Codice" aria-label="Codice segreto" value="${esc(bcode)}"><button class="btn main" type="submit">Apri</button></form>
      <p id="cerr" class="warn" hidden>Codice non valido. Controlla lettera, numeri e trattino; se i ruoli sono stati rimescolati, fattelo rimandare.</p></div>
    <div class="tile" style="display:grid;place-items:center">${ILL.env("?", false)}</div></section><div class="pcard" id="pcard"></div></div>`;
}

/* ---------- finestre sovrapposte ---------- */
const ov = document.getElementById("ov");
function showOv(html) { if(ov.hidden) returnFocus=document.activeElement; ov.innerHTML = html; ov.hidden = false; ov.scrollTop = 0; document.body.style.overflow = "hidden"; const f = ov.querySelector("[data-focus]") || ov.querySelector("button"); if (f) try { f.focus({ preventScroll: true }); } catch (e) {} }
function hideOv() { ov.hidden = true; ov.innerHTML = ""; document.body.style.overflow = ""; if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null; }
const envHTML = (letter, id) => `<div class="bigenv" id="${id}"><div class="bk"></div><div class="lt"></div><div class="fr"></div><div class="fl"></div><span class="sl" aria-hidden="true">${esc(letter)}</span></div>`;
function gate(p) {
  const nm = pname(p);
  showOv(`<div class="dlg">${envHTML(nm.charAt(0).toUpperCase(), "genv")}<h2>Busta di ${esc(nm)}</h2><p>Passa il telefono a <b style="color:var(--ink)">${esc(nm)}</b>. Tutti gli altri, occhi altrove.</p><div class="row"><button class="btn" data-a="close">Annulla</button><button class="btn main" data-a="show" data-p="${p}" data-focus>Sono ${esc(nm)}: apri</button></div></div>`);
}
function showCard(p) {
  const env = document.getElementById("genv");
  const go = () => { const c = C(), e = entry(c, S.perm[p], S.seed); showOv(`<div class="sheet">${cardHTML(c, e, pname(p), pmap())}<div class="bar"><button class="btn" data-a="seal" data-p="${p}" data-focus>Ho letto: richiudi la busta</button></div></div>`); };
  if (env && !RM()) { env.classList.add("opened"); ov.querySelectorAll(".row button").forEach(b => { b.disabled = true; }); setTimeout(go, 1000); } else go();
}
let pending = null;
function confirmOv(title, text, yes, label) { pending = yes; showOv(`<div class="dlg tile"><h2>${title}</h2><p>${text}</p><div class="row"><button class="btn" data-a="close">Annulla</button><button class="btn main" data-a="yes" data-focus>${label || "Continua"}</button></div></div>`); }
function snapshot() {
  if(started() || !S.sample || !lget(KEY+".previous",null)) lset(KEY+".previous",{saved:Date.now(),data:packS()});
}
function guard(fn) {
  const go=()=>{snapshot();fn()};
  if(started()) confirmOv("Ridistribuire i ruoli?", "I progressi verranno azzerati. Invia di nuovo tutte le buste. I link precedenti restano leggibili. Puoi recuperare l’ultima configurazione da Prepara.",go,"Azzera e continua");
  else go();
}
function showText(t) { showOv(`<div class="sheet"><h2 class="cn" style="font-size:34px">Copia il testo</h2><p class="who">Il copia automatico non è disponibile qui: selezionate tutto e copiate a mano.</p><textarea class="dump" readonly>${esc(t)}</textarea><div class="bar"><button class="btn" data-a="close">Chiudi</button></div></div>`); const ta = ov.querySelector("textarea"); ta.focus(); ta.select(); }
async function copy(t, btn) { try { await navigator.clipboard.writeText(t); if (btn) { const o = btn.textContent; btn.textContent = "Copiato"; setTimeout(() => { btn.textContent = o; }, 1400); } } catch (e) { showText(t); } }
function voteWho() {
  const left = S.perm.map((ri, p) => p).filter(p => !(p in S.ballots));
  if (!left.length) { hideOv(); render(); return; }
  showOv(`<div class="dlg wide"><h2>Chi sta votando?</h2><p>Tocca il tuo nome. Mancano ${left.length} ${left.length === 1 ? "voto" : "voti"}.</p><div class="picks">${left.map(p => `<button data-a="vwho" data-p="${p}"><b>${esc(pname(p))}</b></button>`).join("")}</div><div class="row"><button class="btn" data-a="close">Chiudi</button></div></div>`);
}
function votePick(p) {
  const c = C(), mine = entry(c, S.perm[p], S.seed).key, map = pmap();
  showOv(`<div class="dlg wide"><h2>${esc(pname(p))}, chi è l'assassino?</h2><p>Gli altri non guardano. Puoi scegliere chiunque tranne il tuo personaggio.</p><div class="picks">${suspects(c).filter(e => e.key !== mine).map(e => `<button data-a="vpick" data-p="${p}" data-k="${e.key}"><b>${esc(e.n)}</b><span>${esc(e.r)}${map[e.key] ? ", " + esc(map[e.key]) : ""}</span></button>`).join("")}</div><div class="row"><button class="btn" data-a="vstart">Non sono io</button></div></div>`);
}
let toastT = 0;
function toast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2600); }

/* ---------- poteri arcani ---------- */
/* Un solo sistema per tutte le storie: ogni tipo (PWT) ha la sua logica qui, ogni storia la sua veste (pfx). */
const pfxOf = c => c.pfx || "arc";
const attoN = (c, i) => c.steps.slice(0, i + 1).filter(x => x.k === "atto").length;
const attoAt = (c, n) => { let a = 0; for (const s of c.steps) if (s.k === "atto" && ++a === n) return s; return null; };
const isFrozen = p => S.frozen[p] !== undefined && S.step <= S.frozen[p];
function pwState(c, p) {
  const w = entry(c, S.perm[p], S.seed).pow;
  if (!w) return "none";
  if ((S.pw[p] || 0) >= w.u) return "out";
  if (S.pwLast[p] === S.step) return "cool";
  if (w.t === "double" && (S.closed || S.double[p])) return "closed";
  if (w.from && c.steps[S.step].k === "atto" && attoN(c, S.step) < w.from) return "early";
  if (isFrozen(p) && w.t !== "redeem") return "frozen";
  return "ok";
}
const PWS = { ok: "potere pronto", cool: "già usato in questa portata", out: "usi esauriti", closed: "votazione già chiusa", none: "nessun potere", frozen: "potere gelato", early: "non ancora sbloccato" };
function pwLab(c, p, st) {
  if (st === "early") { const s = attoAt(c, entry(c, S.perm[p], S.seed).pow.from); return s ? "si sblocca da «" + s.course + "»" : PWS.early; }
  if (st === "frozen") return S.frozen[p] > S.step ? "gelato fino alla prossima portata" : "gelato in questa portata";
  return PWS[st];
}
function pwWho() {
  const c = C();
  showOv(`<div class="dlg wide arcdlg pfx-${pfxOf(c)}"><span class="sig big">${SIGIL}</span><h2>Chi usa un potere?</h2><p>Tocca il tuo nome, poi gli altri distolgono lo sguardo.</p><div class="picks">${S.perm.map((ri, p) => { const st = pwState(c, p); return `<button data-a="pw-who" data-p="${p}" class="st-${st}" ${st !== "ok" ? 'aria-disabled="true"' : ""}><b>${esc(pname(p))}</b><span>${esc(pwLab(c, p, st))}</span></button>`; }).join("")}</div><div class="row"><button class="btn" data-a="close">Chiudi</button></div></div>`);
}
function clueCands(c, from) { const out = []; c.steps.forEach((s, k) => { if (k < from || !s.clues) return; s.clues.forEach((t, j) => { if (!S.clues[k + "." + j]) out.push({ k, j, t }); }); }); return out; }
const nextBonus = c => (c.bonus || []).findIndex((t, k) => S.bon[k] === undefined);
const hasKnow = (c, q) => (entry(c, S.perm[q], S.seed).know || []).length > 0;
/* bersagli validi per ogni tipo: la scelta mostra solo chi ha senso colpire */
function pwTargets(c, p, w) {
  const all = S.perm.map((ri, q) => q).filter(q => q !== p);
  if (w.t === "mind" || w.t === "dual" || w.t === "risk") return all.filter(q => hasKnow(c, q));
  if (w.t === "link") return all.filter(q => entry(c, S.perm[q], S.seed).pow);
  if (w.t === "boost") return all.filter(q => pwState(c, q) === "cool");
  return all;
}
/* quando un potere non ha niente su cui agire, lo si conserva: niente usi sprecati */
function pwEmpty(c, p, w) {
  const i = S.step;
  if (w.t === "reveal") return !clueCands(c, i).length && "Non ci sono più indizi da svelare: tieni il potere per dopo, se serve.";
  if (w.t === "bonus") return nextBonus(c) < 0 && !clueCands(c, i).length && "Non ci sono più prove da aggiungere: tieni il potere per dopo.";
  if (w.t === "boost") return !pwTargets(c, p, w).length && "Nessuno ha già usato il suo potere in questa portata: la tua pozione servirà più tardi.";
  if (w.t === "event") return false;
  if ((PWT[w.t] || {}).tg && !pwTargets(c, p, w).length) return "Nessun bersaglio possibile, per ora.";
  return false;
}
function pwCard(p) {
  const c = C(), e = entry(c, S.perm[p], S.seed), w = e.pow, Tp = PWT[w.t] || PWT.free, left = w.u - (S.pw[p] || 0), st = pwState(c, p);
  let body;
  const empty = st === "ok" && pwEmpty(c, p, w);
  if (st !== "ok") body = `<p class="warn">${esc(pwLab(c, p, st))}.</p><div class="row"><button class="btn" data-a="close">Chiudi</button></div>`;
  else if (empty) body = `<p class="warn">${esc(empty)}</p><div class="row"><button class="btn" data-a="close">Chiudi</button></div>`;
  else if (Tp.tg) {
    body = `<h3 class="pick-h">${Tp.ally ? "Chi vuoi aiutare?" : "Su chi lo usi?"}</h3><div class="picks">${pwTargets(c, p, w).map(q => { const f = entry(c, S.perm[q], S.seed), sq = pwState(c, q); return `<button data-a="pw-use" data-p="${p}" data-q="${q}"><b>${esc(pname(q))}</b><span>${esc(f.n)}${S.silenced[q] === S.step ? " · ammutolito" : ""}${sq === "frozen" ? " · gelato" : ""}</span></button>`; }).join("")}</div><div class="row"><button class="btn" data-a="close">Non ora</button></div>`;
  } else body = `<div class="row"><button class="btn" data-a="close">Non ora</button><button class="btn arc" data-a="pw-use" data-p="${p}" data-focus>Usa ora</button></div>`;
  showOv(`<div class="dlg wide arcdlg pfx-${pfxOf(c)}"><p class="who2">Guarda solo ${esc(pname(p))}</p><h2>${esc(e.n)}</h2>${powCard(w, left)}${w.from ? `<p class="small">Condizione: si usa da «${esc((attoAt(c, w.from) || {}).course || "")}» in poi.</p>` : ""}${body}</div>`);
}
/* oscura le parole più lunghe di un indizio: la profezia si vede a frammenti */
function veil(t, seed) {
  let n = seed;
  return t.replace(/[A-Za-zÀ-ÿ']{5,}/g, wd => (n = (n * 9301 + 49297) % 233280) / 233280 < .42 ? `<span class="veil">${"·".repeat(Math.min(7, wd.length))}</span>` : wd);
}
const pickClue = (c, from, p) => { const r = clueCands(c, from); return r.length ? r[(p + S.seed) % Math.min(2, r.length)] : null; };
function someKnow(c, p) {
  const pool = S.perm.map((ri, z) => z).filter(z => z !== p && hasKnow(c, z)), z = pool[(p + S.seed + S.step) % pool.length], f = entry(c, S.perm[z], S.seed);
  return `<p class="vt">Non restano indizi da vedere. Vedi invece un ricordo di ${esc(f.n)}</p><p>${fmt(f.know[(p + S.step) % f.know.length], c, pmap())}</p>`;
}
function pwUse(p, q) {
  const c = C(), w = entry(c, S.perm[p], S.seed).pow, i = S.step, me = pname(p), map = pmap();
  if (!w || pwState(c, p) !== "ok" || pwEmpty(c, p, w)) { hideOv(); render(); return; }
  const tgt = q === undefined || q === "" ? null : +q, tn = tgt === null ? "" : pname(tgt), Tp = PWT[w.t] || PWT.free;
  if (Tp.tg && tgt === null) { hideOv(); render(); return; }
  const log = txt => { S.pwLog.push({ st: i, txt }); };
  S.pw[p] = (S.pw[p] || 0) + 1; S.pwLast[p] = i;
  if (Tp.tg && !Tp.ally && S.shield[tgt]) { auSfx("deflect"); delete S.shield[tgt]; const txt = `${me} ha usato «${w.n}» su ${tn}, ma una protezione l'ha respinto.`; log(txt); save(); return pwAnnounce("Potere respinto", txt, ""); }
  const fe = tgt === null ? null : entry(c, S.perm[tgt], S.seed);
  auPower(w.t, pfxOf(c));
  switch (w.t) {
    case "vision": case "redeem": {
      const x = pickClue(c, i + 1, p) || pickClue(c, i, p);
      let html = x ? `<p class="vt">Un indizio di «${esc(c.steps[x.k].course)}»</p><p>${fmt(x.t, c, map)}</p>` : someKnow(c, p);
      if (w.t === "redeem") {
        const was = S.silenced[p] === i || isFrozen(p); delete S.silenced[p]; delete S.frozen[p];
        html = (was ? `<p class="vt">Silenzi e geli su di te si sciolgono.</p>` : "") + html;
        log(`${me} ha usato «${w.n}»: è libero da ogni silenzio e gelo, e ha avuto una visione che vede solo lui.`);
      } else log(`${me} ha usato «${w.n}»: una visione che vede solo chi l'ha avuta.`);
      save(); return pwPrivate(p, w, "La tua visione", html);
    }
    case "luck": {
      const r = clueCands(c, i + 1).length ? clueCands(c, i + 1) : clueCands(c, i), x = r[Math.floor(Math.random() * r.length)];
      const html = x ? `<p class="vt">Ti capita sotto gli occhi un indizio di «${esc(c.steps[x.k].course)}»</p><p>${fmt(x.t, c, map)}</p>` : someKnow(c, p);
      log(`${me} ha usato «${w.n}»: il caso gli ha mostrato qualcosa.`); save();
      return pwPrivate(p, w, "Un colpo di fortuna", html);
    }
    case "oracle": {
      const r = clueCands(c, i + 1), x = r.length ? r[(p + S.seed + (S.pw[p] || 0)) % r.length] : null;
      const html = x ? `<p class="vt">Una visione da «${esc(c.steps[x.k].course)}», a frammenti</p><p class="veiled">${veil(fmt(x.t, c, map), S.seed + p * 7 + i)}</p>` : someKnow(c, p);
      log(`${me} ha usato «${w.n}»: ha intravisto il futuro, a frammenti.`); save();
      return pwPrivate(p, w, "La profezia", html);
    }
    case "hint": {
      const H = c.hints || [], h = H.length ? H[(S.hintN + S.seed) % H.length] : null; S.hintN++;
      const html = h ? `<p class="vt">Un suggerimento per la tua indagine</p><p>${fmt(h, c, map)}</p>` : someKnow(c, p);
      log(`${me} ha usato «${w.n}»: ha ricevuto un suggerimento in privato.`); save();
      return pwPrivate(p, w, "La guida", html);
    }
    case "mind": case "risk": {
      const K = fe.know, key = p + ">" + tgt, n = S.pwSeen[key] || 0; S.pwSeen[key] = n + 1;
      const html = `<p class="vt">${esc(fe.n)} sa che</p><p>${fmt(K[(n + S.seed + p) % K.length], c, map)}</p>`;
      if (w.t === "risk") { S.silenced[p] = i; log(`${me} ha ceduto alla tentazione e ha letto nel pensiero di ${tn}: ora resta ammutolito fino alla prossima portata.`); }
      else log(`${me} ha letto nel pensiero di ${tn}.`);
      save(); return pwPrivate(p, w, "Nella mente di " + fe.n, html + (w.t === "risk" ? `<p class="small">Il prezzo: fino alla prossima portata puoi parlare solo per rispondere sì o no.</p>` : ""));
    }
    case "dual": {
      const K = fe.know, L = c.lies || [], key = p + ">" + tgt, n = S.pwSeen[key] || 0; S.pwSeen[key] = n + 1;
      const t = K[(n + S.seed + p) % K.length], f = L[(n + S.seed + tgt) % L.length], two = (S.seed + p + n) % 2 ? [t, f] : [f, t];
      log(`${me} ha usato «${w.n}» su ${tn}: due voci gli hanno parlato.`); save();
      return pwPrivate(p, w, "Due volti di " + fe.n, two.map((x, k) => `<p class="vt">Voce ${k ? "due" : "uno"}</p><p>${fmt(x, c, map)}</p>`).join("") + `<p class="small">Una delle due voci mente. Sta a te capire quale.</p>`);
    }
    case "link": {
      const v = fe.pow, lt = v.u - (S.pw[tgt] || 0), sq = pwState(c, tgt);
      log(`${me} ha usato «${w.n}»: un legame segreto con ${tn}.`); save();
      return pwPrivate(p, w, "Il legame con " + fe.n, `<p class="vt">${esc(pname(tgt))} ha questo potere</p>${powCard(v, lt)}<p class="small">In questo momento: ${esc(pwLab(c, tgt, sq))}.</p>`);
    }
    case "shield": S.shield[p] = 1; log("È stato attivato un potere segreto."); save(); return pwPrivate(p, w, "Protezione attiva", "<p>Il primo potere che qualcuno userà contro di te verrà respinto. Nessuno sa che sei protetto.</p>", 1);
    case "double": S.double[p] = 1; log("È stato attivato un potere segreto."); save(); return pwPrivate(p, w, "Il tuo voto vale doppio", "<p>Al voto finale il tuo voto conterà due volte. Nessuno lo sa.</p>", 1);
    case "silence": S.silenced[tgt] = i; log(`${me} ha usato «${w.n}» su ${tn}: silenzio fino alla prossima portata.`); save(); return pwAnnounce(`${me} usa «${w.n}» su ${tn}.`, w.d, `${tn} resta sotto l'effetto fino alla prossima portata.`);
    case "freeze": S.frozen[tgt] = i + 1; log(`${me} ha usato «${w.n}» su ${tn}: il suo potere è gelato in questa portata e nella prossima.`); save(); return pwAnnounce(`${me} usa «${w.n}» su ${tn}.`, w.d, `Il potere di ${tn} non si può usare in questa portata né nella prossima. Una cura o un evento possono sciogliere il gelo.`);
    case "heal": { delete S.silenced[tgt]; delete S.frozen[tgt]; S.shield[tgt] = 1; log(`${me} ha usato «${w.n}» su ${tn}: libero da silenzi e geli, e protetto dal prossimo potere.`); save(); return pwAnnounce(`${me} usa «${w.n}» su ${tn}.`, w.d, `${tn} può parlare e usare il suo potere liberamente, e il prossimo potere usato contro di lui o di lei verrà respinto.`); }
    case "boost": delete S.pwLast[tgt]; log(`${me} ha usato «${w.n}» su ${tn}: può usare di nuovo il suo potere in questa portata.`); save(); return pwAnnounce(`${me} usa «${w.n}» su ${tn}.`, w.d, `${tn} può usare di nuovo il suo potere, ora o più avanti in questa portata.`);
    case "event": {
      Object.keys(S.pwLast).forEach(z => { if (+z !== p && S.pwLast[z] === i) delete S.pwLast[z]; });
      Object.keys(S.silenced).forEach(z => { if (S.silenced[z] === i) delete S.silenced[z]; });
      S.frozen = {}; S.evt[i] = me;
      log(`${me} ha usato «${w.n}»: in questa portata i poteri si ricaricano e silenzi e geli si sciolgono.`); save();
      return pwAnnounce(`${me} usa «${w.n}».`, w.d, "Chi ha già usato il suo potere in questa portata può usarlo di nuovo, se gli restano usi. Nessuno è più ammutolito o gelato.");
    }
    case "truth": log(`${me} ha usato «${w.n}» su ${tn}.`); save(); return pwAnnounce(`${me} usa «${w.n}» su ${tn}.`, w.d, `${tn} deve rispondere sinceramente, sì o no, a una domanda di ${me} su un proprio segreto. Sul delitto valgono le regole di sempre.`);
    case "bonus": {
      const b = nextBonus(c);
      if (b >= 0) { S.bon[b] = i; log(`${me} ha usato «${w.n}»: una prova in più per tutta la tavola.`); save(); return pwAnnounce(`${me} usa «${w.n}».`, w.d, "", `<div class="vbox"><p class="vt">Prova in più, la legge ${esc(me)}</p><p>${fmt(c.bonus[b], c, map)}</p></div>`); }
    } /* senza prove scritte, svela come «reveal» */
    case "reveal": {
      let r = clueCands(c, i + 1); if (!r.length) r = clueCands(c, i);
      const x = r[0], k = x.k + "." + x.j; S.clues[k] = 1; S.early[k] = i;
      log(`${me} ha usato «${w.n}»: un indizio di «${c.steps[x.k].course}» è stato svelato a tutti.`); save();
      return pwAnnounce(`${me} usa «${w.n}».`, w.d, "", `<div class="vbox"><p class="vt">Indizio di «${esc(c.steps[x.k].course)}», lo legge ${esc(pname(reader(x.k, x.j)))}</p><p>${fmt(x.t, c, map)}</p></div>`);
    }
  }
  log(`${me} ha usato «${w.n}».`); save();
  pwAnnounce(`${me} usa «${w.n}».`, w.d, "Effetto da recitare: la tavola lo rispetta fino alla fine della portata, se non è detto altrimenti.");
}
/* veste tematica dei poteri: versi e luce d'oro, rune, ghiaccio, incantesimi */
const VERSI = ["Nel mezzo del cammin di nostra vita", "E quindi uscimmo a riveder le stelle", "Amor, ch'a nullo amato amar perdona", "Considerate la vostra semenza", "L'amor che move il sole e l'altre stelle"];
function pfxFx(k) {
  const R = (n, f) => Array.from({ length: n }, (_, j) => f(j)).join("");
  if (k === "dante") return `<svg class="pfx-svg" viewBox="0 0 400 400" aria-hidden="true">${R(9, j => `<circle cx="200" cy="200" r="${30 + j * 19}" style="--d:${(j * .07).toFixed(2)}s"/>`)}${R(12, j => `<path class="ray" d="M200 200L${(200 + 190 * Math.cos(j * Math.PI / 6)).toFixed(0)} ${(200 + 190 * Math.sin(j * Math.PI / 6)).toFixed(0)}" style="--d:${(.2 + j * .03).toFixed(2)}s"/>`)}<text x="200" y="380" text-anchor="middle">${esc(VERSI[(S.pwLog.length + S.seed) % VERSI.length])}</text></svg>`;
  if (k === "rune") { const G = ["M-6-8v16M-6-8l10 6-10 6", "M-6 8V-8l12 16V-8", "M0-9v18M-7-3l7-6 7 6", "M-7-8l14 16M7-8L-7 8", "M-6-9v18M-6-2l11-5", "M-7 9L0-9l7 18", "M-5-9v18M-5 0h10M5-9v18", "M0-9v18M0 0l-7-6M0 0l7-6"]; return `<svg class="pfx-svg" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="150"/><circle cx="200" cy="200" r="118"/><g class="rot">${R(16, j => { const a = j * Math.PI / 8; return `<path class="rn" d="${G[j % G.length]}" transform="translate(${(200 + 134 * Math.cos(a)).toFixed(1)} ${(200 + 134 * Math.sin(a)).toFixed(1)}) rotate(${(j * 22.5 + 90).toFixed(1)})" style="--d:${(j * .05).toFixed(2)}s"/>`; })}</g></svg>`; }
  if (k === "frost") return `<svg class="pfx-svg" viewBox="0 0 400 400" aria-hidden="true"><g class="flake">${R(6, j => `<g transform="rotate(${j * 60} 200 200)"><path d="M200 200V60M200 120l-22-22M200 120l22-22M200 86l-14-14M200 86l14-14M200 156l-30-16M200 156l30-16"/></g>`)}<circle cx="200" cy="200" r="14"/></g>${R(14, j => `<circle class="fl" cx="${20 + (j * 97) % 360}" cy="-10" r="${2 + j % 3}" style="--d:${(j * .19).toFixed(2)}s;--x:${(j % 5) * 6 - 12}px"/>`)}</svg>`;
  if (k === "spell") return `<svg class="pfx-svg" viewBox="0 0 400 400" aria-hidden="true"><path class="trail" d="M40 330C120 300 140 150 230 140S330 230 360 80"/>${R(14, j => { const x = 40 + (j * 61) % 320, y = 60 + (j * 113) % 280, s = 4 + j % 4; return `<path class="sp" d="M${x} ${y - s * 2}Q${x} ${y} ${x + s * 2} ${y}Q${x} ${y} ${x} ${y + s * 2}Q${x} ${y} ${x - s * 2} ${y}Q${x} ${y} ${x} ${y - s * 2}Z" style="--d:${(j * .08).toFixed(2)}s"/>`; })}</svg>`;
  return `<svg class="pfx-svg" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="120"/><circle cx="200" cy="200" r="80"/>${R(8, j => `<path class="ray" d="M200 200L${(200 + 170 * Math.cos(j * Math.PI / 4)).toFixed(0)} ${(200 + 170 * Math.sin(j * Math.PI / 4)).toFixed(0)}" style="--d:${(j * .05).toFixed(2)}s"/>`)}</svg>`;
}
function pwPrivate(p, w, title, html, secret) {
  const k = pfxOf(C());
  showOv(`<div class="dlg wide arcdlg act pfx-${k}">${pfxFx(k)}<p class="who2">Legge solo ${esc(pname(p))}</p><span class="sig big">${pg(w.t)}</span><h2>${esc(title)}</h2><div class="vbox">${html}</div><p class="small" style="margin-top:14px">${secret ? "Quando ridai il telefono, la tavola vedrà solo che è stato usato un potere segreto." : "Memorizzalo: non potrai rileggerlo. La tavola saprà solo che hai usato un potere."}</p><div class="row"><button class="btn arc" data-a="pw-done" data-focus>Ho letto: chiudi</button></div></div>`);
}
function pwAnnounce(title, rule, note, extra) {
  const k = pfxOf(C());
  showOv(`<div class="annc act pfx-${k}">${pfxFx(k)}<span class="sig">${SIGIL}</span><p class="k">Annuncio per la tavola</p><h2>${esc(title)}</h2>${rule ? `<p class="rule">${esc(rule)}</p>` : ""}${note ? `<p class="rule" style="margin-top:10px">${esc(note)}</p>` : ""}${extra || ""}<div class="row"><button class="btn arc" data-a="pw-ok" data-focus>Fatto</button></div></div>`);
}
/* il tavolo: chi gioca chi, e a che punto è ogni potere */
const PWSC = { ok: "pronto", cool: "usato in questa portata", out: "esaurito", closed: "voto chiuso", none: "", frozen: "gelato", early: "non ancora" };
function tableHTML(c, i) {
  const arc = isArc(c), open = arc && pwOpen(c.steps[i]);
  return `<div class="tile tavolo"><h3>Il tavolo</h3><ul class="tv-list${arc ? "" : " duo"}">${S.perm.map((ri, p) => {
    const e = entry(c, ri, S.seed), st = arc ? pwState(c, p) : "none", sil = S.silenced[p] === i, w = e.pow;
    const chip = arc && w ? `<span class="pst st-${st}" title="${esc(pwLab(c, p, st))}"><i>${esc(st === "early" ? pwLab(c, p, st) : PWSC[st])}</i></span>` : "";
    const inner = `<span class="tv-n"><b>${esc(pname(p))}</b><span>${esc(e.n)}${sil ? ' · <em class="sil">ammutolito</em>' : ""}</span></span>${chip}`;
    return `<li>${open && st === "ok" ? `<button class="tv-row" data-a="pw-who" data-p="${p}" aria-label="Usa il potere di ${esc(pname(p))}">${inner}</button>` : `<div class="tv-row">${inner}</div>`}</li>`;
  }).join("")}</ul>${open ? `<p class="small" style="margin:8px 0 0">Tocca un nome «pronto» per usare quel potere: il telefono passa a chi lo possiede.</p>` : ""}</div>`;
}

/* ---------- cinematiche ---------- */
let CN = null;
const SVC = inner => `<svg class="ill cin" viewBox="0 0 400 240" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
function typed(t) { let n = 0; return t.split(" ").map(w => `<span class="wd">${Array.from(w).map(ch => `<span class="ch" style="animation-delay:${(.3 + (n++) * .026).toFixed(3)}s">${esc(ch)}</span>`).join("")}</span>`).join(" "); }
function drawPrep(svg) {
  let n = 0;
  svg.querySelectorAll("path,circle,ellipse,rect,line,polyline,polygon").forEach(e => {
    if ([...e.classList].some(x => NODRAW.has(x)) || e.hasAttribute("stroke-dasharray")) return;
    let len = 0; try { len = e.getTotalLength(); } catch (err) { return; }
    if (!(len > 0)) return;
    e.style.setProperty("--len", len.toFixed(1)); e.style.setProperty("--dl", Math.min(1.3, n++ * .045).toFixed(2) + "s"); e.classList.add("dr");
  });
}
function cineShots(c, s) { return s.cine && s.cine.length ? s.cine : (CDEF[s.k] || CDEF.atto)(c, s); }
function playCine(c, i) {
  if (CN) return;
  const s = c.steps[i], el = document.getElementById("cine"), shots = cineShots(c, s).concat([null]), prev = document.activeElement;
  el.style.setProperty("--acc", accOf(c));
  el.setAttribute("aria-label", "Cinematica: " + s.course + ", " + s.title);
  el.innerHTML = `<div class="cbar t"></div><div class="cbar b"></div><div class="cst"></div><div class="cvig"></div><p class="ccap"></p><div class="cdots">${shots.map(() => "<i></i>").join("")}</div><button class="cskip" data-a="cskip">Salta <span aria-hidden="true">›</span></button><p class="chint">Tocca per andare avanti</p>`;
  el.hidden = false; document.body.classList.add("cine-on");
  const stg = el.querySelector(".cst"), cap = el.querySelector(".ccap"), dots = el.querySelectorAll(".cdots i");
  let k = -1, tm = 0;
  const show = () => {
    dots.forEach((d, j) => d.classList.toggle("on", j <= k));
    const sh = shots[k];
    if (!sh) { auSfx("title", { v: .45 }); stg.innerHTML = `<div class="ctitle"><span class="ck">${esc(s.course)}, portata ${i + 1} di ${c.steps.length}</span><h2>${esc(s.title)}</h2>${s.read ? `<span class="cn">Legge ad alta voce <b>${esc(pname(narrator(i)))}</b></span>` : ""}</div>`; cap.innerHTML = ""; tm = setTimeout(next, 2700); return; }
    stg.innerHTML = `<div class="shot">${SVC((MOT[sh[0]] || MOT.question)())}</div>`; auStopSfx(); auSfx(MSFX[sh[0]] || "swell", {}, 250);
    drawPrep(stg.querySelector("svg"));
    const t = sh[1] || ""; cap.innerHTML = typed(t); cap.setAttribute("aria-label", t);
    tm = setTimeout(next, 2400 + Math.min(80, t.length) * 30);
  };
  const next = () => { clearTimeout(tm); k++; if (k >= shots.length) end(true); else show(); };
  const end = nat => {
    if (!CN) return; clearTimeout(tm); CN = null; el.classList.add("out");
    if (nat === true) auSfx("end", { root: rootOf(c) - 12, v: .4 }); else auStopSfx();
    auOver(null);
    setTimeout(() => { el.hidden = true; el.classList.remove("out"); el.innerHTML = ""; document.body.classList.remove("cine-on"); fxStart(); if (prev && prev.focus && document.contains(prev)) try { prev.focus({ preventScroll: true }); } catch (e) {} }, 420);
  };
  CN = { next, end };
  auOver({ a: c.id });
  next();
  try { el.focus({ preventScroll: true }); } catch (e) {}
}
function autoCine() {
  const c = C(); if (!P.cine || RM() || CN || S.n < c.min || cur !== "serata") return;
  const i = Math.min(S.step, c.steps.length - 1); if (S.seen[i]) return;
  S.seen[i] = 1; save(); playCine(c, i);
}

/* ---------- particelle d'atmosfera (solo durante la serata, leggere) ---------- */
const cv = document.getElementById("fx"), g2 = cv.getContext("2d");
let fxT = "", fxCol = "#c9a76b", fxP = [], fxB = [], W = 0, H = 0, fxOn = false, fxLast = 0;
const INK = "#efe7da", MUTE = "#a89e92", WAX = "#b8142c", GOLD = "#c9a76b";
function fxSize() { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W * d); cv.height = Math.round(H * d); g2.setTransform(d, 0, 0, d, 0, 0); }
function fxNew(t, init) {
  const r = Math.random, up = t === "embers" || t === "bubbles";
  const p = { x: r() * W, y: init ? r() * H : (up ? H + 12 : -12), z: .4 + r() * .8, ph: r() * 6.3, rot: r() * 6.3 };
  if (t === "snow") Object.assign(p, { vx: (r() - .5) * .3, vy: .35 + r() * .6, rad: 1 + r() * 2.2 });
  else if (t === "ash") Object.assign(p, { vx: (r() - .5) * .25, vy: .2 + r() * .35, rad: .8 + r() * 1.6 });
  else if (t === "embers") Object.assign(p, { vx: (r() - .5) * .3, vy: -(.25 + r() * .6), rad: .8 + r() * 1.8 });
  else if (t === "bubbles") Object.assign(p, { vx: 0, vy: -(.3 + r() * .5), rad: 1.5 + r() * 3 });
  else if (t === "stars" || t === "sparkle") Object.assign(p, { vx: (r() - .5) * .05, vy: t === "sparkle" ? -.08 : 0, rad: .5 + r() * 1.4 });
  else if (t === "rain") Object.assign(p, { vx: -1.2, vy: 7 + r() * 5, rad: 8 + r() * 10 });
  else if (t === "petals") Object.assign(p, { vx: (r() - .3) * .6, vy: .5 + r() * .7, rad: 3 + r() * 3 });
  else if (t === "confetti") Object.assign(p, { vx: (r() - .5) * .6, vy: .6 + r(), rad: 2 + r() * 2.5, col: [null, WAX, GOLD, INK][Math.floor(r() * 4)] });
  else Object.assign(p, { vx: (r() - .5) * .18, vy: (r() - .5) * .12, rad: .6 + r() * 1.4 });
  return p;
}
function fxSet(t, col) {
  fxCol = col || fxCol;
  if (t === "none") { fxT = "none"; fxP = []; if (!fxB.length) g2.clearRect(0, 0, W, H); return; }
  if (t === fxT && fxP.length) { fxStart(); return; }
  fxT = t; fxSize(); const n = Math.round(Math.min(t === "rain" ? 50 : 36, W * H / (t === "rain" ? 24000 : 38000))); fxP = Array.from({ length: n }, () => fxNew(t, true)); fxStart();
}
function fxStart() { if (fxOn) return; fxOn = true; fxLast = 0; requestAnimationFrame(fxLoop); }
function fxDraw(now, dt) {
  g2.clearRect(0, 0, W, H);
  const sy = scrollY, t = fxT;
  for (const p of fxP) {
    if (dt) { p.x += (p.vx + (t === "snow" || t === "petals" || t === "ash" ? Math.sin(now / 1400 + p.ph) * .3 : 0)) * dt; p.y += p.vy * dt; p.rot += .02 * dt; }
    if (p.y > H + 24 || p.y < -24 || p.x < -24 || p.x > W + 24) { if (t === "stars" || t === "sparkle" || t === "dust") { p.x = (p.x + W) % W; p.y = (p.y + H) % H; } else Object.assign(p, fxNew(t, false)); }
    let y = p.y; if (t === "stars" || t === "sparkle" || t === "dust") y = ((p.y - sy * .06 * p.z) % H + H) % H;
    const tw = .35 + .65 * Math.abs(Math.sin(now / 900 + p.ph));
    g2.save();
    if (t === "rain") { g2.strokeStyle = MUTE; g2.globalAlpha = .18; g2.lineWidth = 1; g2.beginPath(); g2.moveTo(p.x, y); g2.lineTo(p.x + p.vx * 2, y + p.rad); g2.stroke(); }
    else if (t === "bubbles") { g2.strokeStyle = fxCol; g2.globalAlpha = .25; g2.lineWidth = 1; g2.beginPath(); g2.arc(p.x, y, p.rad, 0, 6.3); g2.stroke(); }
    else if (t === "petals") { g2.fillStyle = fxCol; g2.globalAlpha = .3; g2.translate(p.x, y); g2.rotate(p.rot); g2.beginPath(); g2.ellipse(0, 0, p.rad, p.rad * .55, 0, 0, 6.3); g2.fill(); }
    else if (t === "confetti") { g2.fillStyle = p.col || fxCol; g2.globalAlpha = .35; g2.translate(p.x, y); g2.rotate(p.rot); g2.fillRect(-p.rad, -p.rad * .4, p.rad * 2, p.rad * .8); }
    else if (t === "sparkle") { g2.strokeStyle = fxCol; g2.globalAlpha = .38 * tw; g2.lineWidth = 1; const s = p.rad * 2.2 * tw; g2.beginPath(); g2.moveTo(p.x - s, y); g2.lineTo(p.x + s, y); g2.moveTo(p.x, y - s); g2.lineTo(p.x, y + s); g2.stroke(); }
    else { g2.fillStyle = t === "embers" ? (p.ph > 3 ? fxCol : GOLD) : t === "ash" ? MUTE : t === "dust" ? GOLD : INK; g2.globalAlpha = t === "stars" ? .45 * tw : t === "embers" ? .4 * tw : t === "dust" ? .15 : t === "ash" ? .28 : .32; g2.beginPath(); g2.arc(p.x, y, p.rad, 0, 6.3); g2.fill(); }
    g2.restore();
  }
  for (let j = fxB.length - 1; j >= 0; j--) {
    const b = fxB[j]; b.vy += .18 * dt; b.vx *= .99; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; b.life -= .008 * dt;
    if (b.life <= 0 || b.y > H + 30) { fxB.splice(j, 1); continue; }
    g2.save(); g2.globalAlpha = Math.min(1, b.life * 1.4); g2.fillStyle = b.col; g2.translate(b.x, b.y); g2.rotate(b.rot); g2.fillRect(-b.s, -b.s * .45, b.s * 2, b.s * .9); g2.restore();
  }
  cv.style.zIndex = fxB.length ? 60 : 0;
}
function fxLoop(now) {
  if (document.hidden || document.body.classList.contains("cine-on") || (!fxP.length && !fxB.length)) { fxOn = false; if (!fxB.length) g2.clearRect(0, 0, W, H); return; }
  const dt = fxLast ? Math.min(3, (now - fxLast) / 16.7) : 1; fxLast = now;
  fxDraw(now, RM() ? 0 : dt);
  if (RM() && !fxB.length) { fxOn = false; return; }
  requestAnimationFrame(fxLoop);
}
function fxBurst() {
  if (RM() || !P.fx) return;
  fxSize();
  const cols = [fxCol, WAX, GOLD, INK, "#e9d3a4"];
  for (let k = 0; k < 140; k++) { const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9; fxB.push({ x: W / 2, y: H * .38, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, s: 3 + Math.random() * 4, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, life: 1 + Math.random() * .5, col: cols[k % cols.length] }); }
  fxStart();
}
let rsT = 0;
addEventListener("resize", () => { if (fxT && fxT !== "none") { const t = fxT; fxT = ""; fxSet(t, fxCol); } clearTimeout(rsT); rsT = setTimeout(mbSize, 120); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) fxStart(); });

/* ---------- scorrimento ---------- */
let io = null;
function reveal(root, anim) {
  if (io) { io.disconnect(); io = null; }
  if (!anim || RM() || !("IntersectionObserver" in window)) return;
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px", threshold: .06 });
  const cnt = new Map();
  root.querySelectorAll(".tile, .case, .envt, .sc, .person, .mode, .hls li, .pchip").forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight * .92) return;
    const p = el.parentElement, k = cnt.get(p) || 0; cnt.set(p, k + 1); el.style.setProperty("--i", Math.min(k, 6)); el.classList.add("rv"); io.observe(el);
  });
}
let sTick = false;
function onScroll() {
  if (sTick) return; sTick = true;
  requestAnimationFrame(() => {
    sTick = false; const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    /* solo la locandina usa questo valore: scriverlo sulla radice farebbe ricalcolare gli stili di tutta la pagina */
    const po = document.querySelector(".arch .post"); if (po) po.style.setProperty("--sy", RM() ? 0 : Math.round(y));
    document.getElementById("ptop").style.width = (h > 0 ? Math.min(100, y / h * 100) : 0).toFixed(1) + "%";
    document.querySelector(".top").classList.toggle("scrolled", cur === "home" ? y > ((document.getElementById("mb") || {}).offsetHeight || 0) - innerHeight - 10 : y > 8);
    if (RM() && fxP.length) fxDraw(performance.now(), 0);
  });
}
addEventListener("scroll", onScroll, { passive: true });

/* ---------- menu a tendina ---------- */
const mb = document.getElementById("mbtn"), menu = document.getElementById("menu");
function navOn(h) { return h === cur || (h === "storie" && cur === "storia"); }
function menuHTML() {
  const c = C(), L = (h, t, s) => `<a href="#${h}" ${navOn(h) ? 'aria-current="page"' : ""}>${t}${s !== undefined ? `<small>${s}</small>` : ""}</a>`;
  const na = CASI.filter(isArc).length;
  return `<div class="mcol"><h4>Esplora</h4>${L("home", "Home")}${L("storie", "Le storie", CASI.length)}${L("regole", "Come si gioca")}</div>
  <div class="mcol"><h4>La serata</h4>${L("prepara", "Prepara")}${L("buste", "Le buste")}${L("serata", "Serata")}${L("busta", "La mia busta")}</div>
  <div class="mcol ty"><h4>Tipologie</h4><button data-a="nav-kind" data-v="classic">Storie classiche<small>${CASI.length - na}</small></button><button class="ar2" data-a="nav-kind" data-v="arc">${SIGIL}Storie Arcane<small>${na}</small></button>${WORLDS.map(w => `<button data-a="nav-world" data-v="${w.k}">${esc(w.n)}<small>${byWorld(w.k).length}</small></button>`).join("")}</div>
  <div class="mcur" style="--acc:${accOf(c)}"><h4>La storia scelta</h4><a class="mcard" href="#storia-${c.id}">${posterOf(c)}<b>${esc(c.title)}</b><span>${esc(c.era)}</span></a><div class="row"><a class="btn main sm" href="${started() ? "#serata" : "#prepara"}">${started() ? "Torna alla serata" : "Prepara la serata"}</a></div></div>`;
}
const started=()=>SessionRules.started(S);
function menuOpen() { menu.innerHTML = `<div class="wrap">${menuHTML()}</div>`; menu.classList.add("open"); menu.inert = false; mb.setAttribute("aria-expanded", "true"); document.querySelector(".top").classList.add("mo"); if (innerWidth <= 760) document.body.classList.add("lock"); const f = menu.querySelector("a,button"); if (f) setTimeout(() => { try { f.focus({ preventScroll: true }); } catch (e) {} }, 60); }
function menuClose(focus) { if (!menu.classList.contains("open")) return; menu.classList.remove("open"); menu.inert = true; mb.setAttribute("aria-expanded", "false"); document.querySelector(".top").classList.remove("mo"); document.body.classList.remove("lock"); if (focus) mb.focus(); }
function topSync() {
  document.querySelectorAll(".tright .tlink").forEach(a => { if (navOn(a.getAttribute("href").slice(1))) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const cta = document.getElementById("tcta"); cta.href = started() ? "#serata" : "#prepara"; cta.textContent = started() ? "Torna alla serata" : "Prepara la serata";
  document.getElementById("mlab").textContent = { home: "Menu", storie: "Le storie", storia: "Le storie", prepara: "Prepara", buste: "Le buste", serata: "Serata", regole: "Regole", busta: "Busta" }[cur] || "Menu";
}

/* ---------- schermo acceso durante la serata ---------- */
let WL = null, wlBusy = false;
async function wakeSync() {
  const want = cur === "serata" && !document.hidden;
  if (!want) { if (WL) { const w = WL; WL = null; w.release().catch(() => {}); } return; }
  if (WL || wlBusy || !navigator.wakeLock) return;
  wlBusy = true;
  try { const w = await navigator.wakeLock.request("screen"); w.addEventListener("release", () => { if (WL === w) WL = null; }); WL = w; } catch (e) {} /* negato, per esempio con batteria scarica */
  wlBusy = false;
  if (WL && (cur !== "serata" || document.hidden)) wakeSync();
}
document.addEventListener("visibilitychange", wakeSync);

/* ---------- router e render ---------- */
const VIEWS = { home: vHome, storie: vStorie, prepara: vPrepara, buste: vBuste, serata: vSerata, regole: vRegole, busta: vBusta };
let cur = "home", arg = "", lastKey = "";
function render() {
  const c = C(), sx = cur === "storia" ? (CASI.find(x => x.id === arg) || c) : c;
  document.body.dataset.view = cur; document.body.classList.toggle("home", cur === "home");
  document.body.style.setProperty("--acc", cur === "home" ? "#e2bd6e" : cur === "storie" || cur === "regole" ? "#c9a76b" : accOf(sx));
  if (P.fx && (cur === "serata" || cur === "storia")) fxSet(sx.fx || "dust", accOf(sx)); else fxSet("none");
  const key = cur + "|" + arg + "|" + c.id + "|" + (cur === "serata" ? S.step : ""), anim = key !== lastKey && !RM(); lastKey = key;
  const v = document.getElementById("view");
  v.innerHTML = (FLOW.includes(cur) ? flowHTML(cur) : "") + (cur === "storia" ? vStoria(arg) : VIEWS[cur]());
  if(cur==="storie")applySearch(); if(cur==="prepara")checkNames();
  v.classList.remove("vin"); if (anim && cur !== "home") { void v.offsetWidth; v.classList.add("vin"); }
  topSync();
  const on = document.querySelector(".courses .cs.on"), m = on && on.parentElement;
  if (on && m.scrollWidth > m.clientWidth) m.scrollLeft = on.offsetLeft - (m.clientWidth - on.offsetWidth) / 2;
  mbInit(); ceInit();
  reveal(v, anim);
  bindHold();
  if (freshReveal) { freshReveal = false; setTimeout(fxBurst, 250); }
  justPlayed = null; freshClue = null;
  onScroll();
  autoCine();
  if (cur === "storia") introAuto(CASI.find(x => x.id === arg));
  auPage(cur, c, arg);
  wakeSync();
}
/* dove sono e cosa viene dopo: storia › prepara › buste › serata */
const FLOW = ["prepara", "buste", "serata"];
function flowHTML(v) {
  const c = C(), i = FLOW.indexOf(v), st = [["storia-" + c.id, "La storia"], ["prepara", "Prepara"], ["buste", "Buste"], ["serata", "Serata"]];
  return `<nav class="wrap flow" aria-label="Passi della serata"><ol>${st.map(([h, l], k) => `<li class="${k - 1 < i ? "done" : k - 1 === i ? "now" : ""}"><a href="#${h}" ${k - 1 === i ? 'aria-current="step"' : ""}><span class="fn">${k - 1 < i ? "✓" : k + 1}</span>${esc(l)}</a></li>`).join("")}</ol><p class="fsub">«${esc(c.title)}» · ${S.n} giocatori</p></nav>`;
}
function route() {
  if (IN) IN.end(false);
  if (CN) CN.end();
  let h="";try{h=decodeURIComponent(location.hash.slice(1))}catch{history.replaceState(null,"","#home");toast("Link incompleto. Richiedi un nuovo invito.")} let nv = "home", a = "";
  bcode = "";
  if (h.startsWith("busta-")) { nv = "busta"; const m = decode(h.slice(6)); bcode = m ? codeFor(m.c, m.ri, m.seed) : h.slice(6, 20); }
  else if (h.startsWith("riprendi-")) { nv = "serata"; moveT = h.slice(9); setTimeout(moveIn, 120); } else
  if (h.startsWith("storia-") && CASI.some(c => c.id === h.slice(7))) { nv = "storia"; a = h.slice(7); } else if (Object.hasOwn(VIEWS,h)) nv = h;
  if(!ov.hidden){pending=null;hideOv()}
  if (nv !== cur || a !== arg) scrollTo(0, 0);
  cur = nv; arg = a; menuClose(); render();
}
setInterval(() => {
  if (!T.run) return;
  tmTick();
  const tv = document.getElementById("tv"); if (tv) tv.textContent = Math.floor(T.left / 60) + ":" + String(T.left % 60).padStart(2, "0");
  const quick=document.getElementById("quickTime");if(quick&&tv)quick.textContent=tv.textContent;
  if (T.left === 0 && cur === "serata") render();
}, 1000);
function openFinal() { if(S.revealed)return; S.closed=true; S.revealed = true; freshReveal = true; markPlayed(S.cid); save(); auSfx("reveal"); }
function bindHold() {
  const b = document.getElementById("hold"); if (!b) return;
  const ring = document.getElementById("ringc"); let t0 = 0, raf = 0;
  const done = () => { cancelAnimationFrame(raf); document.getElementById("fenv").classList.add("opened"); openFinal(); setTimeout(() => { render(); }, RM() ? 0 : 1100); };
  const loop = now => { const p = Math.min(1, (now - t0) / 1800); ring.setAttribute("stroke-dasharray", (p * 100).toFixed(1) + " 100"); b.style.transform = `translate(-50%,-50%) scale(${1 + p * .12}) rotate(${(Math.sin(now / 40) * p * 6).toFixed(1)}deg)`; if (p >= 1) done(); else raf = requestAnimationFrame(loop); };
  const stop = () => { if (!t0) return; t0 = 0; cancelAnimationFrame(raf); ring.setAttribute("stroke-dasharray", "0 100"); b.style.transform = ""; };
  b.addEventListener("pointerdown", ev => { ev.preventDefault(); t0 = performance.now(); raf = requestAnimationFrame(loop); });
  ["pointerup", "pointerleave", "pointercancel"].forEach(x => b.addEventListener(x, stop));
  b.addEventListener("contextmenu", ev => ev.preventDefault());
  b.addEventListener("click", ev => { if (ev.detail === 0) confirmOv("Aprire la busta finale?", "Contiene la soluzione. Assicuratevi che abbiano votato tutti.", () => { openFinal(); }, "Apri"); });
}
function setN(v) {
  const n = Math.max(MIN_P, Math.min(MAX_P, Math.round(+v) || MIN_P));
  if (n === S.n) { render(); return; }
  guard(() => { while (S.names.length < n) S.names.push(S.sample && SAMPLE[S.names.length] ? SAMPLE[S.names.length] : ""); S.n = n; S.perm = shuffle(n, S.seed); resetGame(); save(); });
  render();
}
let luckyOn = false;
function lucky() {
  if (luckyOn) return;
  const pool = CASI.filter(x => !PL[x.id] && (cur !== "storie" || (matchesSearch(x) && (P.kind === "all" || (P.kind === "arc") === isArc(x)) && (P.world === "all" || x.world === P.world))));
  if (!pool.length) { toast("Non restano storie da giocare con questi filtri."); return; }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const finish = () => { luckyOn = false; document.querySelectorAll(".case.flash").forEach(e => e.classList.remove("flash")); location.hash = "storia-" + pick.id; toast("Pescata: «" + pick.title + "»"); };
  const cards = [...document.querySelectorAll(".case")].filter(e => pool.some(x => x.id === e.dataset.cid));
  if (RM() || !cards.length) { finish(); return; }
  luckyOn = true; let t = 0;
  const tick = () => {
    document.querySelectorAll(".case.flash").forEach(e => e.classList.remove("flash"));
    const el = t < 11 ? cards[Math.floor(Math.random() * cards.length)] : document.querySelector(`.case[data-cid="${pick.id}"]`);
    if (el) el.classList.add("flash");
    if (++t < 13) setTimeout(tick, 60 + t * 18); else setTimeout(finish, 260);
  };
  tick();
}
function navFilter(kind, world) { P.kind = kind; P.world = world; P.filt = P.filt === "done" ? "all" : P.filt; saveP(); if (cur === "storie") { menuClose(); render(); scrollTo(0, 0); } else location.hash = "storie"; }

document.addEventListener("click", ev => {
  if (CN && ev.target.closest("#cine")) { if (ev.target.closest("[data-a=cskip]")) CN.end(); else CN.next(); return; }
  if (IN && ev.target.closest("#intro")) {
    const ib = ev.target.closest("[data-a]"), a = ib && ib.dataset.a;
    if (a === "intro-skip") IN.end(false); else if (a === "intro-enter") IN.end(true); else if (a === "intro-again") IN.again(); else if (!IN.title()) IN.next();
    return;
  }
  if (ev.target.closest("#mbtn")) { if (menu.classList.contains("open")) menuClose(); else menuOpen(); return; }
  if (menu.classList.contains("open") && (!ev.target.closest("#menu") || ev.target.closest("#menu a"))) setTimeout(() => menuClose(), 0);
  const b = ev.target.closest("[data-a]");
  if (!b) { if (ev.target === ov && !ov.querySelector("[data-a=seal]") && !ov.querySelector(".arcdlg,.annc")) hideOv(); return; }
  if (b.getAttribute("aria-disabled") === "true" || b.disabled) return;
  const a = b.dataset.a, c = C();
  if(S.revealed && ["vstart","vwho","vpick","vok","vclose","vreopen","pw-use","pw-start","pw-who"].includes(a)) return toast("La partita è conclusa");
  if(S.closed && ["vstart","vwho","vpick","vok"].includes(a))return;
  if(a==="filters"){search.expanded=!search.expanded;render();document.getElementById("filtersBtn").focus({preventScroll:true});return}
  if(a==="turn")return turn(+b.dataset.dir);
  if(handleArchive(a,b))return;
  if (a === "choose") { const id = b.dataset.id, go = () => { S.cid = id; resetGame(); save(); location.hash = "prepara"; }; if (id === S.cid) location.hash = "prepara"; else guard(go); }
  else if (a === "played") { const id = b.dataset.id, x = CASI.find(y => y.id === id); if (PL[id]) { delete PL[id]; toast("«" + x.title + "» torna tra le storie da giocare"); } else { PL[id] = { d: today() }; justPlayed = id; toast("«" + x.title + "» segnata come giocata"); } savePL(); render(); }
  else if (a === "filt") { P.filt = b.dataset.v; saveP(); render(); }
  else if (a === "kind") { P.kind = b.dataset.v; saveP(); render(); }
  else if (a === "world") { P.world = b.dataset.v; saveP(); render(); }
  else if (a === "nav-kind") navFilter(b.dataset.v, "all");
  else if (a === "nav-world") navFilter("all", b.dataset.v);
  else if (a === "lucky") lucky();
  else if (a === "mbgo") RM()?document.getElementById("porte")?.scrollIntoView():mbGo(+b.dataset.p);
  else if (a === "n") setN(S.n + +b.dataset.d);
  else if (a === "shuffle") { guard(() => { const last=S.seed;do {S.seed=rseed()}while(S.seed===last); S.perm = shuffle(S.n, S.seed); resetGame(); save(); }); render(); }
  else if (a === "goto") { const el = document.getElementById(b.dataset.t); if (el) el.scrollIntoView({ behavior: RM() ? "auto" : "smooth", block: "start" }); }
  else if (a === "open") gate(+b.dataset.p);
  else if (a === "show") showCard(+b.dataset.p);
  else if (a === "seal") { auSfx("seal"); S.opened[b.dataset.p] = 1; save(); hideOv(); render(); }
  else if (a === "qr") qrBusta(+b.dataset.p);
  else if (a === "prseg") printSeg();
  else if (a === "prall") confirmOv("Stampare tutte le buste?", "Escono " + S.n + " buste con segreti e colpevole. Chi le ritira dalla stampante le pieghi senza leggerle.", printAll, "Stampa");
  else if (a === "mv-out") moveOut();
  else if (a === "close") { pending = null; hideOv(); }
  else if (a === "yes") { const f = pending; pending = null; hideOv(); if (f) f(); save(); render(); }
  else if (a === "copy") copy(b.dataset.t, b);
  else if (a === "copyall") { const map = pmap(); copy(S.perm.map((ri, p) => cardText(c, entry(c, ri, S.seed), pname(p), map)).join("\n\n------------------------------\n\n"), b); }
  else if (a === "step") { const i = +b.dataset.i; if (i >= 0 && i <= S.reached) { S.step = i; save(); render(); scrollTo({ top: 0, behavior: RM() ? "auto" : "smooth" }); } }
  else if (a === "next") {
    const advance=()=>{ S.step=Math.min(c.steps.length-1,S.step+1);S.reached=Math.max(S.reached,S.step);save();render();scrollTo({top:0,behavior:RM()?"auto":"smooth"}); };
    if(c.steps[S.step].k==="accuse"&&!S.closed){
      const left=S.n-Object.keys(S.ballots).length;
      if(left) return confirmOv("Passare alla soluzione?", "Voti mancanti: "+left+". Dopo la rivelazione nessuno potrà più votare.",()=>{S.closed=true;advance()},"Chiudi e prosegui");
      S.closed=true;
    }
    advance();
  }
  else if (a === "clue") { if (b.classList.contains("breaking")) return; auSfx("clue"); const k = b.dataset.k, go = () => { S.clues[k] = 1; freshClue = k; save(); render(); }; if (RM()) go(); else { b.classList.add("breaking"); setTimeout(go, 480); } }
  else if (a === "cine-play") playCine(c, Math.min(S.step, c.steps.length - 1));
  else if (a === "cine-tog") { P.cine = !P.cine; saveP(); render(); setSync(); toast(P.cine ? "Cinematiche attive" : "Cinematiche spente"); }
  else if (a === "snd-tog") sndToggle();
  else if (a === "set-open") setOpen();
  else if (a === "cego") ceGo(+b.dataset.i);
  else if (a === "set-close") setClose();
  else if (a === "set-sw") setToggle(b.dataset.k);
  else if (a === "set-reset") setReset();
  else if (a === "intro") playIntro(CASI.find(x => x.id === b.dataset.id) || C());
  else if (a === "pw-start") pwWho();
  else if (a === "pw-who") pwCard(+b.dataset.p);
  else if (a === "pw-use") pwUse(+b.dataset.p, b.dataset.q);
  else if (a === "pw-done") { const l = S.pwLog[S.pwLog.length - 1]; pwAnnounce(l ? l.txt : "È stato usato un potere.", "", ""); }
  else if (a === "pw-ok") { hideOv(); render(); }
  else if (a === "vstart") voteWho();
  else if (a === "vwho") votePick(+b.dataset.p);
  else if (a === "vpick") { const p = +b.dataset.p, k = b.dataset.k; showOv(`<div class="dlg tile"><h2>Confermi?</h2><p>${esc(pname(p))}, voti <b style="color:var(--ink)">${esc(nameOf(c, k))}</b>.</p><div class="row"><button class="btn" data-a="vwho" data-p="${p}">Cambia</button><button class="btn main" data-a="vok" data-p="${p}" data-k="${k}" data-focus>Conferma il voto</button></div></div>`); }
  else if (a === "vok") { if(Object.hasOwn(S.ballots,b.dataset.p))return; S.ballots[b.dataset.p] = b.dataset.k; save(); auSfx("seal", { v: .35 }); const left = S.n - Object.keys(S.ballots).length; showOv(`<div class="dlg tile"><span class="seal" style="width:60px;height:60px;font-size:28px;margin:0 auto">✓</span><h2>Voto registrato</h2><p>${left ? "Passa il telefono a chi deve ancora votare. Mancano " + left + "." : "Hanno votato tutti. Potete chiudere la votazione."}</p><div class="row">${left ? '<button class="btn main" data-a="vstart" data-focus>Prossimo voto</button>' : '<button class="btn main" data-a="close" data-focus>Fatto</button>'}</div></div>`); render(); }
  else if (a === "vclose") { const left = S.n - Object.keys(S.ballots).length; if (left) confirmOv("Chiudere la votazione?", `Mancano ancora ${left} ${left === 1 ? "voto" : "voti"}. Chi non ha votato non prenderà i 3 punti del voto giusto.`, () => { S.closed = true; }, "Chiudi"); else { S.closed = true; save(); render(); } }
  else if (a === "vreopen") { S.closed = false; save(); render(); }
  else if (a === "goal") { const p = +b.dataset.p, e = entry(c, S.perm[p], S.seed); S.goals[p] = Math.max(0, Math.min(e.obj.length, (S.goals[p] || 0) + +b.dataset.d)); save(); render(); }
  else if (a === "newnight") confirmOv("Ricominciare la serata?", "Indizi, poteri, voti e busta finale tornano chiusi. Personaggi e buste restano gli stessi.", () => { snapshot(); resetNight(); }, "Ricomincia");
  else if (a === "t-run") { if (T.left === 0) T.left = Math.round((MINUTES[c.steps[S.step].k] || 20) * 60 * (S.pace||1)); T.run = !T.run; tmSave(); render(); }
  else if (a === "t-add") { T.left = Math.max(0, T.left + +b.dataset.d); if (T.left === 0) T.run = false; tmSave(); render(); }
  else if (a === "hidecard") document.getElementById("pcard").innerHTML = "";
});
document.addEventListener("change", ev => {
  const t = ev.target;
  if (t.id === "nIn") setN(t.value);
  else if (t.dataset.swap !== undefined) {
    const p = +t.dataset.swap, ri = +t.value;
    guard(() => { const q = S.perm.indexOf(ri); if (q >= 0) [S.perm[p], S.perm[q]] = [S.perm[q], S.perm[p]]; resetGame(); save(); });
    document.getElementById("assign").innerHTML = assignHTML();
  }
});
document.addEventListener("input", ev => {
  const t = ev.target;
  if (t.dataset.name !== undefined) { S.names[+t.dataset.name] = t.value; S.sample = false; save();checkNames(); document.getElementById("assign").innerHTML = assignHTML(); }
});
document.addEventListener("submit", ev => {
  if (ev.target.id !== "cf") return;
  ev.preventDefault();
  const d = decode(document.getElementById("codeIn").value), err = document.getElementById("cerr"), pc = document.getElementById("pcard");
  if (!d) { err.hidden = false; pc.innerHTML = ""; return; }
  err.hidden = true; document.body.style.setProperty("--acc", accOf(d.c));
  pc.innerHTML = `<div class="sheet">${cardHTML(d.c, entry(d.c, d.ri, d.seed), "", null)}<div class="bar"><button class="btn" data-a="hidecard">Nascondi la busta</button></div></div>`;
  pc.scrollIntoView({ behavior: RM() ? "auto" : "smooth", block: "start" });
});
document.addEventListener("keydown", ev => {
  if(ev.key==="Tab"&&!ov.hidden){cycleDialog(ev);return}
  const sp = document.getElementById("setp");
  if (sp && !sp.hidden) {
    if (ev.key === "Escape") { ev.preventDefault(); setClose(); }
    else if (ev.key === "Tab") { const f = [...sp.querySelectorAll("button,input:not([disabled])")]; const i = f.indexOf(document.activeElement); ev.preventDefault(); f[(i + (ev.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    return;
  }
  if (IN) { if (ev.key === "Escape") { ev.preventDefault(); IN.end(false); } else if (ev.key === "ArrowRight" || ((ev.key === " " || ev.key === "Enter") && !(ev.target.closest && ev.target.closest("button")))) { ev.preventDefault(); IN.next(); } else if (ev.key === "ArrowLeft") { ev.preventDefault(); IN.back(); } else if (ev.key === "Tab") { const f = [...document.querySelectorAll("#intro button")]; if (f.length) { const i = f.indexOf(document.activeElement); ev.preventDefault(); f[(i + (ev.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } } return; }
  if (CN) { if (ev.key === "Escape") { ev.preventDefault(); CN.end(); } else if (ev.key === " " || ev.key === "Enter" || ev.key === "ArrowRight") { if (ev.target.closest && ev.target.closest(".cskip") && ev.key !== "ArrowRight") return; ev.preventDefault(); CN.next(); } return; }
  if (ev.key === "Escape" && menu.classList.contains("open")) { menuClose(true); return; }
  if (ev.key === "Escape" && !ov.hidden && !ov.querySelector("[data-a=seal]")) { pending = null; hideOv(); if (ov.dataset) render(); }
});
window.addEventListener("hashchange", route);
/* dopo la prima visita il sito si apre anche senza connessione */
if ("serviceWorker" in navigator && location.protocol === "https:" && !/claude/i.test(location.hostname) && window.top === window) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

/* Archivio e strumenti al tavolo */
let returnFocus=null;
const search={q:"",n:"",only:false,time:""};
function searchBar(){
 return '<div class="finder"><input type="search" id="findTitle" aria-label="Cerca per titolo o luogo" placeholder="Cerca per titolo o luogo…" value="'+esc(search.q)+'">'+
 '<select id="findN" aria-label="Numero di invitati"><option value="">Invitati</option>'+Array.from({length:33},(_,i)=>'<option value="'+(8+i)+'" '+(+search.n===8+i?'selected':'')+'>'+(8+i)+' persone</option>').join("")+'</select>'+
 '<select id="findTime" aria-label="Durata"><option value="">Durata</option><option value="1" '+(search.time==="1"?"selected":"")+'>1 h 30</option><option value="2" '+(search.time==="2"?"selected":"")+'>2 h 30</option></select>'+
 '<button data-a="onlySaved" aria-pressed="'+search.only+'">♥ Preferiti</button><button data-a="resetSearch">Azzera filtri</button></div>';
}
function matchesSearch(c){
 const fold=t=>t.toLocaleLowerCase("it").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"");
 return (!search.only||P.saved?.[c.id])&&(!search.n||+search.n>=c.min)&&(!search.time||c.durata.includes(search.time+" or"))&&fold([c.title,c.era,c.place,c.genre].join(" ")).includes(fold(search.q.trim()));
}
function applySearch(){
 let count=0;
 document.querySelectorAll(".case[data-cid]").forEach(el=>{
  const c=CASI.find(x=>x.id===el.dataset.cid);
  el.hidden=!matchesSearch(c);
  if(!el.hidden)count++;
  const extra=+search.n-c.chars.length;
  el.querySelector(".fit").textContent=search.n?(extra>0?extra+" ruoli aggiuntivi al tavolo":"Tutti con un ruolo originale"):"";
 });
 const status=document.getElementById("found");
 if(status)status.textContent=count?count+(count===1?" storia":" storie"):"Nessun caso trovato. Prova ad azzerare i filtri.";
}
function checkNames(){
 const ids=SessionRules.duplicates(Array.from({length:S.n},(_,i)=>pname(i)));
 const note=document.getElementById("duplicates");
 if(note){note.hidden=!ids.length;note.textContent="Nomi ripetuti alle posizioni "+ids.map(i=>i+1).join(", ")+". Usate un soprannome per distinguere i voti."}
}
function recoveryTile(){
 const prev=lget(KEY+".previous",null);
 return prev?'<div class="restorebar"><span>Ultima copia · '+esc(new Date(prev.saved).toLocaleString("it-IT"))+'</span><button class="btn" data-a="restore">Recupera partita</button></div>':"";
}
function cycleDialog(ev){
 const controls=Array.from(ov.querySelectorAll("button:not(:disabled),a[href],input,textarea,select")).filter(e=>e.getClientRects().length);
 if(!controls.length)return;
 ev.preventDefault();
 const i=controls.indexOf(document.activeElement);
 controls[(i+(ev.shiftKey?-1:1)+controls.length)%controls.length].focus();
}
function witnessMission(j,p){
 const roles=["Archivisti","Cronisti","Mediatori","Investigatori"];
 const tasks=[
 "Ricostruisci con [A] l’ordine degli eventi. Confrontalo con il racconto di [B].",
 "Intervista [B] sul movente di [C]. Riporta le parole esatte prima di votare.",
 "Fai incontrare [A] e [C]. Chiedi a entrambi quale indizio scagionerebbe l’altro.",
 "Chiedi a [C] di confermare l’alibi di [B]. Se i racconti divergono, chiedi spiegazioni a tavola."
 ];
 return "Squadra "+roles[j%4]+". "+tasks[j%4].replace(/\[([ABC])\]/g,(_,k)=>"[["+p["ABC".indexOf(k)]+"]]");
}
function deskDialog(title,body){
 showOv('<div class="dlg wide tile ledger"><h2>'+esc(title)+'</h2>'+body+'<div class="row"><button class="btn main" data-a="close">Torna al tavolo</button></div></div>');
}
function handleArchive(a,b){
 switch(a){
 case "restore":{
   const data=lget(KEY+".previous",null), n=data&&unpackS(data.data);
   if(!n){toast("Copia non disponibile");break}
   const c=CASI.find(x=>x.id===n.cid);
   confirmOv("Recuperare la partita?",esc(c.title)+" · "+n.n+" persone · "+esc(c.steps[n.step].course)+". La partita attuale verrà sostituita.",()=>{
     snapshot(); S=n;T.step=-1;T.run=false;save();location.hash="serata"
   },"Recupera"); break;
 }
 case "notebook":{
   const c=C(), map=pmap();
   const clues=c.steps.map((s,i)=>{
     const list=(s.clues||[]).filter((_,j)=>S.clues[i+"."+j]).map(t=>"<li>"+fmt(t,c,map)+"</li>").join("");
     return list?"<h3>"+esc(s.course)+"</h3><ol>"+list+"</ol>":"";
   }).join("");
   deskDialog("Taccuino",'<label>Appunti del tavolo<textarea maxlength="1500" rows="4" id="notes" placeholder="Orari, contraddizioni, sospetti…">'+esc(S.notes||"")+'</textarea></label><p class="small">Salvataggio automatico su questo dispositivo. Inclusi nel trasferimento.</p>'+(clues||"<p>Qui ritroverete gli indizi aperti.</p>"));
   break;
 }
 case "seating":
   deskDialog("Al tavolo","<ol>"+S.perm.map((ri,i)=>{const e=entry(C(),ri,S.seed);return "<li><b>"+esc(pname(i))+"</b> · "+esc(e.n)+"<br>"+esc(e.r)+"</li>"}).join("")+"</ol>");break;
 case "timerJump":document.querySelector(".timer")?.scrollIntoView({block:"center",behavior:RM()?"instant":"smooth"});document.querySelector("[data-a=t-run]")?.focus({preventScroll:true});break;
 case "favorite":{
   P.saved=P.saved||{};const id=b.dataset.id;
   P.saved[id]=!P.saved[id];saveP();b.setAttribute("aria-pressed",P.saved[id]);b.textContent=P.saved[id]?"♥":"♡";applySearch();break;
 }
 case "onlySaved":search.only=!search.only;b.setAttribute("aria-pressed",search.only);applySearch();break;
 case "resetSearch":Object.assign(search,{q:"",n:"",only:false,time:""});P.filt=P.kind=P.world="all";saveP();render();document.getElementById("findTitle")?.focus();break;
 default:return false;
 }
 return true;
}
document.addEventListener("input",e=>{
 const t=e.target, field={findN:"n",findTime:"time",findTitle:"q"}[t.id];
 if(field){search[field]=t.value;applySearch()}
 if(t.id==="pace"){S.pace=+t.value;save()}
 if(t.id==="notes"){S.notes=t.value;save()}
});

function start(d) { if (d && d.cid && Array.isArray(d.perm) && "reached" in d) S = fix(d); if (!CASI.some(c => c.id === S.cid)) S = fresh(); menu.inert = true; visApply(); sndSync(); route(); }
try { window.claude?.hot?.snapshot?.(() => S); } catch (e) {}
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? null);

}
