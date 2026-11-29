/* Passaporte Digital XR – Uma viagem pelo património cultural
 * Minijogo educativo 2D. Sem dependências: todo o grafismo é desenhado em canvas e SVG.
 */
(() => {
'use strict';

/* =========================================================================
 * 1. CONTEÚDOS
 * ========================================================================= */
const POIS = [
  {
    id: 'ra', short: 'RA', tech: 'Realidade Aumentada', place: 'Ruínas Romanas',
    color: '#12b5d6', ink: '#0a7fa0',
    tx: 398, ty: 670, r: 58,          // zona de ativação (na estrada, em frente às ruínas)
    pinX: 330, pinY: 292,             // holograma flutuante
    intro: 'Chegou às ruínas de uma antiga cidade romana. Dos templos e das casas restam apenas colunas e alicerces… mas a tecnologia pode devolver-lhes a vida!',
    explain: 'A <b>Realidade Aumentada (RA)</b> acrescenta elementos digitais ao mundo real. No setor do turismo, promove um maior envolvimento dos visitantes, facilita a aprendizagem e permite a exploração de áreas frágeis sem comprometer a sua integridade física.',
    example: 'Ao apontar o telemóvel para estas ruínas, o visitante vê o templo romano <b>reconstruído sobre as pedras originais</b>, com as colunas e as cores da época, e pode tocar nos elementos para saber mais sobre cada um.',
    question: 'O que caracteriza a Realidade Aumentada?',
    options: [
      { t: 'Sobrepõe conteúdos digitais ao mundo real, que continua visível.', ok: true,
        fb: 'Exatamente! A RA não substitui a realidade: acrescenta-lhe informação digital.' },
      { t: 'Substitui por completo o mundo real por um ambiente virtual.',
        fb: 'Isso descreve a Realidade Virtual. Na RA, o mundo real continua visível e é “aumentado” com conteúdos digitais.' },
      { t: 'Exige sempre uma sala especial equipada com projetores.',
        fb: 'Não é preciso uma sala especial: um simples telemóvel ou tablet com câmara é suficiente para usar RA.' },
    ],
  },
  {
    id: 'rv', short: 'RV', tech: 'Realidade Virtual', place: 'Castelo Medieval',
    color: '#8b5cf6', ink: '#6431d6',
    tx: 1340, ty: 628, r: 72,
    pinX: 1340, pinY: 262,
    intro: 'Bem-vindo ao castelo medieval! As muralhas resistiram ao tempo, mas muitas salas, torres e histórias desapareceram há séculos.',
    explain: 'A <b>Realidade Virtual (RV)</b> cria um ambiente totalmente digital e imersivo. No setor do turismo, permite explorar locais inacessíveis ou frágeis e ultrapassar limitações físicas.',
    example: 'Com óculos de RV, o visitante viaja até ao século XIII: percorre o castelo <b>tal como era na Idade Média</b>, assiste à vida quotidiana dentro das muralhas e visita torres que já não existem ou que estão fechadas ao público.',
    question: 'Qual destas situações é um exemplo de Realidade Virtual?',
    options: [
      { t: 'Colocar uns óculos que transportam o visitante para uma reconstituição 3D completa do castelo.', ok: true,
        fb: 'Muito bem! A RV isola o utilizador do mundo real e mergulha-o num ambiente totalmente virtual.' },
      { t: 'Ver no ecrã do telemóvel informações sobre a torre enquanto se olha para ela.',
        fb: 'Isso é Realidade Aumentada: o mundo real continua visível e recebe informação digital. Na RV, o ambiente é totalmente virtual.' },
      { t: 'Ler um painel informativo à entrada do castelo.',
        fb: 'Um painel informativo é útil, mas não é uma tecnologia imersiva. A RV cria um ambiente digital onde o visitante “entra”.' },
    ],
  },
  {
    id: 'rm', short: 'RM', tech: 'Realidade Mista', place: 'Museu Arqueológico',
    color: '#10b981', ink: '#0a8a5f',
    tx: 800, ty: 402, r: 70,
    pinX: 800, pinY: 52,
    intro: ' Entrou no museu arqueológico. Entre os vestígios do passado, surgem personagens históricas virtuais que percorrem o espaço. E se pudesse interagir com elas e descobrir como se vivia naquela época?',
    explain: 'A <b>Realidade Mista (RM)</b> combina o mundo real e o virtual de forma interativa. No setor do turismo, permite criar encenações históricas em que personagens virtuais interagem com o espaço físico e respondem aos gestos, à voz e à aproximação dos visitantes.',
    example: 'Com óculos de RM, o visitante vê um <b>oleiro romano virtual</b> junto à vitrina real das ânforas. A personagem cumprimenta-o, responde às suas perguntas e mostra como se fabricavam e usavam aquelas peças, enquanto o visitante continua a ver a sala e as pessoas à sua volta.',
    question: 'O que distingue a Realidade Mista?',
    options: [
      { t: 'Os objetos virtuais interagem com o espaço real e podem ser manipulados pelo utilizador.', ok: true,
        fb: 'Correto! Na RM, o real e o virtual coexistem e interagem: os hologramas respondem ao espaço e aos gestos.' },
      { t: 'O mundo real fica totalmente escondido atrás de um ambiente virtual.',
        fb: 'Isso acontece na Realidade Virtual. Na RM continua a ver o espaço real, onde os hologramas ficam integrados.' },
      { t: 'Apenas mostra textos e imagens fixos no ecrã, sem qualquer interação.',
        fb: 'Na RM os conteúdos não são fixos: os hologramas adaptam-se ao espaço e reagem aos gestos do utilizador.' },
    ],
  },
];
const POI = Object.fromEntries(POIS.map(p => [p.id, p]));

/* Ilustrações (SVG) mostradas em cada janela */
const ILLUS = {
ra: `<svg viewBox="0 0 320 190" role="img" aria-label="Telemóvel a mostrar o templo romano reconstruído sobre as ruínas reais">
<defs>
 <linearGradient id="raSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcff"/><stop offset="1" stop-color="#e9f8ff"/></linearGradient>
 <linearGradient id="raScr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5dbdf2"/><stop offset=".64" stop-color="#c4ecff"/><stop offset=".64" stop-color="#8fd06a"/><stop offset="1" stop-color="#6db650"/></linearGradient>
</defs>
<rect width="320" height="190" fill="url(#raSky)"/>
<circle cx="276" cy="34" r="16" fill="#ffe27a"/>
<path d="M0 140 Q80 126 160 136 T320 130 V190 H0Z" fill="#9fd57a"/>
<g fill="#ece4d2" stroke="#6b5d45" stroke-width="2.5" stroke-linejoin="round">
 <rect x="23" y="64" width="16" height="80"/><rect x="17" y="56" width="28" height="8"/>
 <path d="M56 144 V98 l5 -5 l4 6 l4 -7 l3 4 V144Z"/>
 <path d="M254 144 V86 l5 -6 l4 7 l3 -5 l5 4 V144Z"/>
 <rect x="286" y="118" width="16" height="26"/>
 <rect x="226" y="150" width="36" height="12" rx="5"/>
 <rect x="12" y="143" width="66" height="7"/><rect x="246" y="143" width="62" height="7"/>
</g>
<g transform="rotate(-6 160 110)">
 <rect x="102" y="18" width="116" height="166" rx="16" fill="#1d2340"/>
 <rect x="110" y="32" width="100" height="136" rx="7" fill="url(#raScr)"/>
 <g stroke="#0a7fa0" stroke-width="1.6" stroke-linejoin="round">
  <path d="M120 84 L160 60 L200 84Z" fill="#fff6e0"/>
  <path d="M136 80 L160 66 L184 80Z" fill="#f2c9a0"/>
  <rect x="118" y="84" width="84" height="9" fill="#f4e6c4"/>
  <g fill="#fff6e0"><rect x="124" y="93" width="9" height="36"/><rect x="141" y="93" width="9" height="36"/><rect x="170" y="93" width="9" height="36"/><rect x="187" y="93" width="9" height="36"/></g>
  <rect x="116" y="129" width="88" height="8" fill="#f4e6c4"/>
 </g>
 <g fill="#12b5d6"><rect x="136" y="38" width="72" height="16" rx="8"/></g>
 <text x="172" y="49.5" font-size="8.5" font-weight="700" fill="#fff" text-anchor="middle" font-family="Trebuchet MS, sans-serif">Templo · séc. I</text>
 <line x1="160" y1="54" x2="160" y2="60" stroke="#12b5d6" stroke-width="2"/>
 <g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M116 62 v-8 h8 M204 62 v-8 h-8 M116 140 v8 h8 M204 140 v8 h-8"/></g>
 <circle cx="160" cy="25" r="2.5" fill="#3a4470"/>
</g>
<g fill="#f2c29b" stroke="#a8714b" stroke-width="2.5" stroke-linejoin="round">
 <path d="M124 192 C120 176 124 164 134 160 L194 154 C204 158 206 176 202 192Z"/>
 <path d="M104 170 C96 162 98 148 108 146 C114 146 120 154 122 166Z"/>
</g>
<g fill="#12b5d6"><path d="M244 58 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z"/><path d="M86 34 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z"/><path d="M228 112 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2Z"/></g>
</svg>`,
rv: `<svg viewBox="0 0 320 190" role="img" aria-label="Óculos de realidade virtual que mostram o castelo medieval reconstruído a 360 graus">
<defs>
 <linearGradient id="rvBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22174a"/><stop offset="1" stop-color="#5a3aa6"/></linearGradient>
 <linearGradient id="rvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa86b"/><stop offset="1" stop-color="#ffe6ae"/></linearGradient>
 <clipPath id="rvClip"><circle cx="160" cy="78" r="64"/></clipPath>
</defs>
<rect width="320" height="190" fill="url(#rvBg)"/>
<g fill="#fff"><circle cx="30" cy="28" r="1.6"/><circle cx="70" cy="62" r="1.1"/><circle cx="262" cy="24" r="1.8"/><circle cx="292" cy="72" r="1.2"/><circle cx="246" cy="118" r="1"/><circle cx="40" cy="112" r="1.4"/><circle cx="108" cy="16" r="1"/><circle cx="214" cy="12" r="1.2"/></g>
<g clip-path="url(#rvClip)">
 <rect x="90" y="10" width="140" height="140" fill="url(#rvSky)"/>
 <circle cx="198" cy="50" r="12" fill="#fff3c4"/>
 <path d="M90 116 Q128 96 160 106 T232 100 V150 H90Z" fill="#6fae4f"/>
 <g fill="#cfc7b7" stroke="#4a4438" stroke-width="2" stroke-linejoin="round">
  <rect x="148" y="56" width="24" height="40"/><path d="M148 56 v-5 h5 v5 h4 v-5 h6 v5 h4 v-5 h5 v5"/>
  <rect x="124" y="92" width="72" height="26"/><path d="M124 92 v-5 h6 v5 h6 v-5 h6 v5 h6 v-5 h6 v5 h12 v-5 h6 v5 h6 v-5 h6 v5 h6 v-5 h6 v5"/>
  <rect x="112" y="72" width="18" height="46"/><path d="M112 72 v-5 h5 v5 h3 v-5 h5 v5 h5 v-5"/>
  <rect x="190" y="72" width="18" height="46"/><path d="M190 72 v-5 h5 v5 h3 v-5 h5 v5 h5 v-5"/>
 </g>
 <path d="M153 118 v-10 a7 7 0 0 1 14 0 v10Z" fill="#4a2f1e"/>
 <path d="M160 51 V36" stroke="#4a4438" stroke-width="2"/><path d="M160 36 h14 l-4 4 4 4 h-14Z" fill="#e0453a"/>
 <rect x="157" y="64" width="6" height="10" fill="#4a4438"/>
</g>
<circle cx="160" cy="78" r="64" fill="none" stroke="#c4b5fd" stroke-width="3"/>
<ellipse cx="160" cy="98" rx="116" ry="22" fill="none" stroke="#c4b5fd" stroke-width="2.5" stroke-dasharray="7 6"/>
<path d="M58 112 l-12 -3 6 -9Z" fill="#c4b5fd"/>
<text x="276" y="58" font-size="17" font-weight="900" fill="#fff" font-family="Trebuchet MS, sans-serif">360°</text>
<path d="M88 160 C62 156 40 160 22 176" stroke="#1d2340" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M232 160 C258 156 280 160 298 176" stroke="#1d2340" stroke-width="7" fill="none" stroke-linecap="round"/>
<rect x="86" y="134" width="148" height="50" rx="22" fill="#f5f3ff" stroke="#1d2340" stroke-width="3"/>
<rect x="98" y="144" width="54" height="30" rx="13" fill="#3b2a7a"/><rect x="168" y="144" width="54" height="30" rx="13" fill="#3b2a7a"/>
<ellipse cx="114" cy="153" rx="8" ry="4" fill="#a78bfa" opacity=".8"/><ellipse cx="184" cy="153" rx="8" ry="4" fill="#a78bfa" opacity=".8"/>
<path d="M148 186 q12 -16 24 0" fill="#1d2340"/>
<rect x="150" y="137" width="20" height="4" rx="2" fill="#8b5cf6"/>
</svg>`,
rm: `<svg viewBox="0 0 320 190" role="img" aria-label="Personagem romana virtual em holograma junto à vitrina do museu, a conversar com um visitante que usa óculos de realidade mista">
<defs>
 <linearGradient id="rmWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7ecd6"/><stop offset="1" stop-color="#ead6b2"/></linearGradient>
 <linearGradient id="rmHolo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ef7d6"/><stop offset="1" stop-color="#10b981"/></linearGradient>
 <linearGradient id="rmBeam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#10b981" stop-opacity=".45"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></linearGradient>
 <pattern id="rmScan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.5" fill="#fff" fill-opacity=".4"/></pattern>
</defs>
<rect width="320" height="190" fill="url(#rmWall)"/>
<rect y="152" width="320" height="38" fill="#c99f6e"/>
<path d="M0 152 H320 M50 152 L34 190 M120 152 L114 190 M190 152 L194 190 M260 152 L274 190" stroke="#a9804f" stroke-width="2"/>
<path d="M232 152 V70 a34 34 0 0 1 68 0 V152Z" fill="#e2cfa8" stroke="#c9b48a" stroke-width="3"/>
<!-- vitrina real -->
<rect x="22" y="116" width="84" height="10" fill="#fffdf8" stroke="#1d2340" stroke-width="3"/>
<rect x="30" y="126" width="68" height="50" fill="#fffdf8" stroke="#1d2340" stroke-width="3"/>
<rect x="26" y="50" width="76" height="66" fill="#bfeaff" fill-opacity=".25" stroke="#8ccfe6" stroke-width="2.5"/>
<path d="M32 58 h12 M32 64 h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
<g transform="translate(64 84) scale(.6) translate(-160 -78)">
 <path d="M152 40 h16 v6 c0 4 -2 5 -2 8 c12 6 16 18 14 30 c-2 12 -10 20 -20 30 c-10 -10 -18 -18 -20 -30 c-2 -12 2 -24 14 -30 c0 -3 -2 -4 -2 -8z" fill="#c9743f" stroke="#6b3a1f" stroke-width="3.5"/>
 <path d="M154 50 c-12 -2 -16 10 -10 16 M166 50 c12 -2 16 10 10 16" fill="none" stroke="#6b3a1f" stroke-width="4"/>
 <path d="M146 70 h28" stroke="#e7a676" stroke-width="3"/>
</g>
<!-- projetor e feixe -->
<path d="M146 150 L120 40 H200 L174 150Z" fill="url(#rmBeam)"/>
<ellipse cx="160" cy="152" rx="26" ry="6" fill="#3b4160" stroke="#1d2340" stroke-width="2.5"/>
<ellipse cx="160" cy="150" rx="18" ry="3.5" fill="#10b981"/>
<!-- personagem romana em holograma -->
<g stroke="#0a8a5f" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
 <path d="M144 76 H176 L186 146 H134Z" fill="url(#rmHolo)" fill-opacity=".75"/>
 <path d="M144 76 H176 L186 146 H134Z" fill="url(#rmScan)" stroke="none"/>
 <path d="M144 78 L182 120" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>
 <path d="M146 82 L120 98" fill="none"/>
 <circle cx="117" cy="100" r="4.5" fill="#7ef7d6"/>
 <path d="M174 82 L188 96" fill="none"/>
 <circle cx="160" cy="60" r="14" fill="url(#rmHolo)" fill-opacity=".8"/>
 <path d="M147 54 q13 -14 26 0" fill="none" stroke="#0a8a5f" stroke-width="3"/>
 <path d="M146 53 l-3 -4 M174 53 l3 -4 M150 48 l-2 -4 M170 48 l2 -4" stroke="#0a8a5f" stroke-width="2"/>
</g>
<path d="M155 60 h2 M164 60 h2 M156 66 q4 3 8 0" stroke="#0a6a49" stroke-width="2" stroke-linecap="round" fill="none"/>
<!-- balão de fala -->
<path d="M180 20 H292 a8 8 0 0 1 8 8 V44 a8 8 0 0 1 -8 8 H198 L184 62 L188 52 H180 a8 8 0 0 1 -8 -8 V28 a8 8 0 0 1 8 -8Z" fill="#fff" stroke="#1d2340" stroke-width="2.5"/>
<text x="236" y="40" font-size="12" font-weight="800" fill="#0a8a5f" text-anchor="middle" font-family="Trebuchet MS, sans-serif">Salve, viajante!</text>
<!-- visitante com óculos de RM -->
<g stroke="#2a2540" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
 <path d="M246 190 V140 q0 -22 22 -22 q22 0 22 22 V190Z" fill="#ef6a3a"/>
 <path d="M252 132 L222 112" fill="none"/>
 <circle cx="219" cy="110" r="5.5" fill="#f5c7a0"/>
 <circle cx="268" cy="100" r="16" fill="#f5c7a0"/>
 <path d="M254 96 q6 -20 28 -10 q4 8 0 18 q-8 -12 -28 -8Z" fill="#6b3f22"/>
 <rect x="249" y="94" width="18" height="9" rx="4" fill="#10b981" fill-opacity=".7"/>
 <path d="M267 98 h12" fill="none"/>
</g>
<g fill="#10b981"><path d="M208 100 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z"/><path d="M108 74 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5Z"/></g>
<rect x="112" y="162" width="96" height="20" rx="10" fill="#10b981"/>
<text x="160" y="176" font-size="10.5" font-weight="800" fill="#fff" text-anchor="middle" font-family="Trebuchet MS, sans-serif">Personagem virtual</text>
<text x="314" y="182" font-size="9.5" font-weight="800" fill="#fff" text-anchor="end" font-family="Trebuchet MS, sans-serif">Óculos de RM</text>
</svg>`,
};

/* Ícones dos selos (desenhados em torno de 0,0) */
const STAMP_ICONS = {
  ra: `<rect x="-17" y="-26" width="34" height="7"/><rect x="-11" y="-19" width="22" height="35"/>
       <path d="M-5 -16 v28 M0 -16 v28 M5 -16 v28"/><rect x="-15" y="16" width="30" height="5"/><rect x="-19" y="21" width="38" height="5"/>`,
  rv: `<path d="M-22 24 V-18 h4 v4 h4 v-4 h4 V-4 h4 v-4 h4 v4 h4 v-4 h4 v4 h4 V-18 h4 v4 h4 v-4 h4 V24 Z"/>
       <path d="M-6 24 V14 a6 6 0 0 1 12 0 V24"/><path d="M0 -8 V-26 h10 l-3 3 3 3 H0"/>`,
  rm: `<path d="M-7 -26 h14 M-4 -26 v7 M4 -26 v7 M-4 -19 C-17 -12 -18 8 0 26 C18 8 17 -12 4 -19"/>
       <path d="M-4 -16 C-13 -20 -15 -9 -10 -6 M4 -16 C13 -20 15 -9 10 -6"/><path d="M-11 2 H11"/>`,
};

/* =========================================================================
 * 2. UTILITÁRIOS
 * ========================================================================= */
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const TAU = Math.PI * 2;
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function distSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
  const t = l ? clamp(((px - ax) * dx + (py - ay) * dy) / l, 0, 1) : 0;
  const x = ax + t * dx - px, y = ay + t * dy - py; return Math.sqrt(x * x + y * y);
}
function distPoly(px, py, pts) { let m = 1e9; for (let i = 0; i < pts.length - 1; i++) m = Math.min(m, distSeg(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1])); return m; }
function smooth(pts, n = 10) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || pts[i + 1];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  out.push(pts[pts.length - 1]); return out;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function ell(g, x, y, rx, ry, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fillStyle = fill; g.fill(); }
function strokePoly(g, pts) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* =========================================================================
 * 3. ESTADO, GRAVAÇÃO E SOM
 * ========================================================================= */
const SAVE_KEY = 'passaporte-digital-xr-v1';
let save = { name: '', stamps: {}, sound: true };
try { Object.assign(save, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) { /* sem gravação */ }
if (!save.stamps || typeof save.stamps !== 'object') save.stamps = {};
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* ignora */ } };
const stampCount = () => POIS.filter(p => save.stamps[p.id]).length;
const today = () => new Date().toLocaleDateString('pt-PT');

const Snd = {
  ctx: null,
  init() {
    if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(f, d, type = 'sine', v = .12, when = 0, slide = 0) {
    if (!save.sound || !this.ctx) return;
    const c = this.ctx, t = c.currentTime + when, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .05);
  },
  noise(d, v = .25, when = 0) {
    if (!save.sound || !this.ctx) return;
    const c = this.ctx, t = c.currentTime + when, n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), data = b.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 900; s.buffer = b; g.gain.value = v;
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
  },
  open() { this.tone(660, .12, 'triangle', .1); this.tone(990, .18, 'triangle', .08, .08); },
  click() { this.tone(740, .06, 'square', .035); },
  correct() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, .24, 'triangle', .12, i * .09)); },
  wrong() { this.tone(240, .16, 'square', .05); this.tone(170, .3, 'square', .05, .14); },
  stamp() { this.tone(130, .2, 'sine', .4, 0, 45); this.noise(.18, .35); },
  fanfare() { [523, 659, 784, 659, 784, 1047].forEach((f, i) => this.tone(f, i === 5 ? .6 : .18, 'triangle', .12, i * .13)); },
};

/* =========================================================================
 * 4. MUNDO
 * ========================================================================= */
const W = 1600, H = 1200;
const PATHS = [
  [[800, 1240], [800, 1040], [800, 800]],
  [[800, 800], [620, 722], [430, 668], [338, 640]],
  [[800, 800], [800, 560], [800, 372]],
  [[800, 800], [960, 702], [1200, 692], [1335, 632]],
].map(p => smooth(p, 12));
const RIVER = smooth([[1080, -60], [1030, 250], [1112, 560], [1060, 860], [1150, 1260]], 14);
const RIVER_HALF = 37;
// Ponte: onde o caminho do castelo atravessa o rio
const bridgeX = (() => { let best = RIVER[0], bd = 1e9; for (const p of RIVER) { const d = Math.abs(p[1] - 696); if (d < bd) { bd = d; best = p; } } return best[0]; })();
const BRIDGE = { x0: bridgeX - 72, x1: bridgeX + 72, y0: 668, y1: 722 };

const circles = [];  // obstáculos circulares {x,y,r}
const rects = [];    // obstáculos retangulares {x,y,w,h}
const items = [];    // objetos ordenados por profundidade {y,x0,x1,y0,y1,draw}
const addItem = (y, x0, x1, y0, y1, draw) => items.push({ y, x0, x1, y0, y1, draw });

// Zonas sem árvores
const ZONES = [
  [195, 300, 480, 750], [600, 20, 1000, 425], [1160, 230, 1520, 700], [690, 940, 930, 1200],
];
const inZone = (x, y, m = 0) => ZONES.some(z => x > z[0] - m && x < z[2] + m && y > z[1] - m && y < z[3] + m);
const nearPath = (x, y, d) => PATHS.some(p => distPoly(x, y, p) < d);

const player = { x: 800, y: 1010, dir: 'up', moving: false, walk: 0, dust: 0 };
let time = 0;

/* ---------- Canvas e câmara ---------- */
const canvas = $('#game'), ctx = canvas.getContext('2d');
let vw = 0, vh = 0, dpr = 1, zoom = 1, camX = 0, camY = 0, PR = 1;
function resize() {
  vw = window.innerWidth; vh = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
  const short = Math.min(vw, vh);
  zoom = clamp(short < 600 ? short / 430 : short / 560, .75, 1.5);
  if (vw / zoom > W) zoom = vw / W; if (vh / zoom > H) zoom = Math.max(zoom, vh / H);
}
resize();
PR = clamp(zoom * dpr, 1, 2);

function makeSprite(w, h, draw) {
  const c = document.createElement('canvas'); c.width = Math.ceil(w * PR); c.height = Math.ceil(h * PR);
  const g = c.getContext('2d'); g.scale(PR, PR); draw(g); return c;
}

/* ---------- Árvores ---------- */
const TREE_PAL = {
  round: [
    { base: '#5fb548', dark: '#3e8c34', hi: '#8fd86c', out: '#22421b' },
    { base: '#76c450', dark: '#52a03a', hi: '#a5e27f', out: '#2a4a1e' },
    { base: '#4fa041', dark: '#357a2e', hi: '#7cc663', out: '#1f3d19', fruit: '#f39b2b' },
  ],
  pine: [{ base: '#3f8c4d', dark: '#2b6a39', hi: '#5cab63', out: '#183a22' }],
  cypress: [{ base: '#3d7a3c', dark: '#2a5c2b', hi: '#5c9b52', out: '#1a3a1a' }],
};
function treeSprite(type, pal) {
  return makeSprite(84, 116, g => {
    g.translate(42, 106); g.lineJoin = 'round';
    if (type === 'round') {
      g.fillStyle = '#6b4226'; rr(g, -5, -32, 10, 32, 3); g.fill(); g.lineWidth = 2; g.strokeStyle = '#3a2414'; g.stroke();
      const cs = [[0, -54, 27], [-18, -42, 19], [18, -42, 19], [-10, -68, 17], [11, -67, 17]];
      g.lineWidth = 6; g.strokeStyle = pal.out; cs.forEach(c => { g.beginPath(); g.arc(c[0], c[1], c[2], 0, TAU); g.stroke(); });
      g.fillStyle = pal.dark; cs.forEach(c => { g.beginPath(); g.arc(c[0], c[1], c[2], 0, TAU); g.fill(); });
      g.fillStyle = pal.base; cs.forEach(c => { g.beginPath(); g.arc(c[0] - 2, c[1] - 3, c[2] - 3, 0, TAU); g.fill(); });
      g.fillStyle = pal.hi; [[-9, -66, 7], [-21, -46, 5], [6, -60, 5]].forEach(c => { g.beginPath(); g.arc(c[0], c[1], c[2], 0, TAU); g.fill(); });
      if (pal.fruit) { g.fillStyle = pal.fruit; [[-14, -36], [10, -48], [18, -34], [-4, -58], [-20, -54], [4, -36]].forEach(c => { g.beginPath(); g.arc(c[0], c[1], 3.2, 0, TAU); g.fill(); }); }
    } else if (type === 'pine') {
      g.fillStyle = '#6b4226'; g.fillRect(-4, -22, 8, 22); g.lineWidth = 2; g.strokeStyle = '#3a2414'; g.strokeRect(-4, -22, 8, 22);
      const tri = [[-96, -54, 18], [-76, -34, 25], [-56, -16, 31]];
      g.lineWidth = 6; g.strokeStyle = pal.out;
      const path = t => { g.beginPath(); g.moveTo(0, t[0]); g.lineTo(t[2], t[1]); g.lineTo(-t[2], t[1]); g.closePath(); };
      tri.forEach(t => { path(t); g.stroke(); });
      tri.forEach(t => { path(t); g.fillStyle = pal.base; g.fill(); g.beginPath(); g.moveTo(0, t[0]); g.lineTo(t[2], t[1]); g.lineTo(2, t[1]); g.closePath(); g.fillStyle = pal.dark; g.fill(); });
      g.fillStyle = pal.hi; g.beginPath(); g.moveTo(-3, -90); g.lineTo(-10, -62); g.lineTo(-5, -62); g.closePath(); g.fill();
    } else {
      g.fillStyle = '#6b4226'; g.fillRect(-3, -12, 6, 12);
      g.lineWidth = 6; g.strokeStyle = pal.out; g.beginPath(); g.ellipse(0, -52, 13, 46, 0, 0, TAU); g.stroke();
      g.fillStyle = pal.dark; g.fill();
      g.fillStyle = pal.base; g.beginPath(); g.ellipse(-2, -56, 10, 40, 0, 0, TAU); g.fill();
      g.fillStyle = pal.hi; g.beginPath(); g.ellipse(-5, -64, 4, 24, 0, 0, TAU); g.fill();
    }
  });
}

/* ---------- Construção do mundo ---------- */
let ground, museumSprite, castleSprite;
const trees = [];
function buildWorld() {
  const rnd = mulberry32(2024);
  const sprites = {};
  for (const type in TREE_PAL) sprites[type] = TREE_PAL[type].map(p => treeSprite(type, p));

  // Árvores: mais densas junto às margens do mapa
  for (let i = 0; i < 2600 && trees.length < 175; i++) {
    const x = 20 + rnd() * (W - 40), y = 40 + rnd() * (H - 40);
    const edge = Math.min(x, W - x, y, H - y);
    if (rnd() > .22 + .78 * clamp(1 - edge / 260, 0, 1)) continue;
    if (inZone(x, y) || nearPath(x, y, 50) || distPoly(x, y, RIVER) < 70) continue;
    if (Math.hypot(x - 800, y - 800) < 115 || Math.hypot(x - 870, y - 835) < 95) continue;
    if (trees.some(t => Math.hypot(t.x - x, t.y - y) < 46)) continue;
    const r = rnd(), type = r < .55 ? 'round' : r < .8 ? 'cypress' : 'pine';
    const list = sprites[type];
    trees.push({ x, y, type, spr: list[Math.floor(rnd() * list.length)], s: .85 + rnd() * .35, ph: rnd() * TAU });
  }
  for (const t of trees) {
    circles.push({ x: t.x, y: t.y - 2, r: 11 * t.s });
    addItem(t.y, t.x - 45, t.x + 45, t.y - 120 * t.s, t.y + 10, () => drawTree(t));
  }

  // Ruínas romanas
  const COLS = [
    { x: 262, y: 515, h: 120, cap: true }, { x: 304, y: 515, h: 120, cap: true },
    { x: 356, y: 515, h: 74, broken: true }, { x: 398, y: 515, h: 38, broken: true },
    { x: 250, y: 624, h: 30, broken: true }, { x: 412, y: 624, h: 54, broken: true },
  ];
  for (const c of COLS) { circles.push({ x: c.x, y: c.y - 3, r: 12 }); addItem(c.y, c.x - 20, c.x + 20, c.y - c.h - 30, c.y + 10, () => drawColumn(c)); }
  addItem(515.2, 240, 330, 370, 400, drawArchitrave);
  addItem(515.4, 230, 430, 300, 520, drawGhostTemple);
  rects.push({ x: 424, y: 590, w: 52, h: 18 });
  addItem(608, 420, 480, 580, 615, drawFallenColumn);
  circles.push({ x: 226, y: 652, r: 12 });
  addItem(652, 205, 250, 610, 660, () => drawQRPlaque(226, 652));

  // Museu
  museumSprite = makeSprite(340, 276, drawMuseum);
  rects.push({ x: 645, y: 205, w: 310, h: 128 });
  addItem(335, 630, 970, 60, 345, () => ctx.drawImage(museumSprite, 800 - 170, 335 - 266, 340, 276));
  circles.push({ x: 908, y: 392, r: 12 });
  addItem(392, 880, 940, 300, 400, () => drawProjector(908, 392));

  // Castelo
  castleSprite = makeSprite(330, 282, drawCastle);
  rects.push({ x: 1192, y: 432, w: 296, h: 134 });
  addItem(565, 1170, 1510, 250, 575, () => {
    ctx.drawImage(castleSprite, 1340 - 165, 565 - 272, 330, 282);
    drawFlag(1340, 565 - 252, '#e0453a', 1.2); drawFlag(1340 - 125, 565 - 182, '#f6c445', .9, 1); drawFlag(1340 + 125, 565 - 182, '#f6c445', .9, 2);
  });

  // Sinalética e tecnologia
  circles.push({ x: 870, y: 835, r: 8 });
  addItem(835, 840, 960, 740, 840, () => drawSignpost(870, 835));
  circles.push({ x: 708, y: 1062, r: 8 }, { x: 768, y: 1062, r: 8 });
  addItem(1062, 680, 800, 1000, 1070, () => drawWelcome(738, 1062));
  circles.push({ x: 878, y: 1048, r: 13 });
  addItem(1048, 860, 900, 980, 1055, () => drawTotem(878, 1048));
  addItem(BRIDGE.y1 - 4, BRIDGE.x0, BRIDGE.x1, BRIDGE.y1 - 30, BRIDGE.y1, () => drawRail(BRIDGE.y1 - 6));

  items.sort((a, b) => a.y - b.y);
  ground = makeSprite(W, H, g => drawGround(g, mulberry32(77)));
}

/* ---------- Chão (pré-desenhado) ---------- */
function drawGround(g, rnd) {
  g.fillStyle = '#86c95f'; g.fillRect(0, 0, W, H);
  const pc = ['#7dbf57', '#90d268', '#78b851', '#96d46f', '#82c45b'];
  for (let i = 0; i < 300; i++) { g.globalAlpha = .55; const rx = 30 + rnd() * 80; ell(g, rnd() * W, rnd() * H, rx, rx * (.4 + rnd() * .3), pc[i % pc.length]); }
  g.globalAlpha = 1;
  // escurecer margens
  const vg = g.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 950);
  vg.addColorStop(0, 'rgba(0,40,0,0)'); vg.addColorStop(1, 'rgba(10,50,10,.28)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);

  // colina do castelo
  g.fillStyle = 'rgba(40,90,30,.25)'; g.beginPath(); g.ellipse(1344, 528, 232, 146, 0, 0, TAU); g.fill();
  g.fillStyle = '#9bd673'; g.beginPath(); g.ellipse(1340, 518, 222, 136, 0, 0, TAU); g.fill();
  g.fillStyle = '#ace283'; g.beginPath(); g.ellipse(1320, 490, 170, 90, 0, 0, TAU); g.fill();

  // rio
  g.lineCap = 'round'; g.lineJoin = 'round';
  [['#d8c48d', 96], ['#c2ad74', 84], ['#2f7fc4', 74], ['#3b90d6', 62], ['#56a8e6', 40], ['#7cc3f2', 12]].forEach(([c, w]) => { g.strokeStyle = c; g.lineWidth = w; strokePoly(g, RIVER); });
  for (let i = 0; i < 26; i++) { const p = RIVER[Math.floor(rnd() * RIVER.length)], s = rnd() < .5 ? -1 : 1; ell(g, p[0] + s * (44 + rnd() * 6), p[1] + rnd() * 10, 6 + rnd() * 5, 4, '#9a9a8c'); }
  for (let i = 0; i < 40; i++) { // juncos
    const p = RIVER[Math.floor(rnd() * RIVER.length)], s = rnd() < .5 ? -1 : 1, x = p[0] + s * (46 + rnd() * 8), y = p[1];
    if (y > 640 && y < 750) continue;
    g.strokeStyle = '#4f8f3a'; g.lineWidth = 2; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(x + k * 3, y); g.quadraticCurveTo(x + k * 5, y - 10, x + k * 7, y - 18); g.stroke(); }
    ell(g, x + 6, y - 18, 2, 5, '#8a5a2b');
  }

  // caminhos
  [['#b48a52', 50], ['#dfc088', 42], ['#ead29f', 18]].forEach(([c, w], i) => { g.strokeStyle = c; g.lineWidth = w; g.globalAlpha = i === 2 ? .6 : 1; PATHS.forEach(p => strokePoly(g, p)); });
  g.globalAlpha = 1;
  PATHS.forEach(p => { for (let i = 0; i < p.length; i += 1) if (rnd() < .5) ell(g, p[i][0] + (rnd() - .5) * 34, p[i][1] + (rnd() - .5) * 34, 2 + rnd() * 3, 1.5 + rnd() * 2, rnd() < .5 ? '#c7a56e' : '#f3e2bb'); });

  // praça central
  g.fillStyle = '#b48a52'; g.beginPath(); g.arc(800, 800, 72, 0, TAU); g.fill();
  g.fillStyle = '#e2d3b0'; g.beginPath(); g.arc(800, 800, 66, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(140,110,70,.35)'; g.lineWidth = 2;
  [22, 44].forEach(r => { g.beginPath(); g.arc(800, 800, r, 0, TAU); g.stroke(); });
  for (let a = 0; a < 16; a++) { const an = a / 16 * TAU; g.beginPath(); g.moveTo(800 + Math.cos(an) * 22, 800 + Math.sin(an) * 22); g.lineTo(800 + Math.cos(an) * 66, 800 + Math.sin(an) * 66); g.stroke(); }
  // rosa-dos-ventos
  g.fillStyle = '#c96b3c'; g.beginPath(); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU - Math.PI / 2, r = k % 2 ? 8 : 18; g.lineTo(800 + Math.cos(an) * r, 800 + Math.sin(an) * r); } g.closePath(); g.fill();

  // adro do museu e escadaria
  g.fillStyle = '#e8e0cf'; g.fillRect(680, 335, 240, 46); g.strokeStyle = 'rgba(120,110,90,.3)'; g.lineWidth = 1.5;
  for (let x = 680; x <= 920; x += 24) { g.beginPath(); g.moveTo(x, 335); g.lineTo(x, 381); g.stroke(); }
  for (let y = 335; y <= 381; y += 15) { g.beginPath(); g.moveTo(680, y); g.lineTo(920, y); g.stroke(); }
  ['#d6cdb8', '#e2d9c6', '#ece5d5'].forEach((c, i) => { g.fillStyle = c; g.fillRect(700 + i * 8, 333 + i * 9, 200 - i * 16, 10); g.strokeStyle = '#8f8570'; g.strokeRect(700 + i * 8, 333 + i * 9, 200 - i * 16, 10); });
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(645, 333, 310, 6);

  // mosaico romano
  g.fillStyle = '#b89a6a'; g.fillRect(238, 518, 184, 118);
  const MX = 246, MY = 526, TS = 8, NX = 21, NY = 13;
  const mc = (i, j) => {
    const b = i === 0 || j === 0 || i === NX - 1 || j === NY - 1, b2 = i === 1 || j === 1 || i === NX - 2 || j === NY - 2;
    if (b) return '#7a2e22'; if (b2) return '#efe4c8';
    const cx = i - 10, cy = j - 6, d = Math.abs(cx) + Math.abs(cy);
    if (d < 2) return '#c0502f'; if (d < 4) return (d % 2) ? '#2f5d7a' : '#efe4c8'; if (d === 4) return '#c9a34a';
    return ((i + j) % 2) ? '#efe4c8' : '#dccfae';
  };
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const miss = rnd() < (i > 13 && j > 6 ? .5 : .07); if (miss) continue;
    g.fillStyle = mc(i, j); g.fillRect(MX + i * TS + .5, MY + j * TS + .5, TS - 1, TS - 1);
  }
  // muros baixos das ruínas
  g.fillStyle = '#cfc4ab'; g.strokeStyle = '#7d6f55'; g.lineWidth = 1.5;
  [[226, 530, 12, 10], [226, 548, 10, 12], [228, 572, 12, 9], [226, 596, 11, 10], [434, 530, 12, 11], [436, 552, 10, 9], [212, 680, 16, 9], [470, 520, 14, 10]].forEach(r => { rr(g, r[0], r[1], r[2], r[3], 2); g.fill(); g.stroke(); });

  // canteiro inicial
  g.fillStyle = 'rgba(160,120,70,.25)'; g.beginPath(); g.ellipse(800, 1070, 120, 46, 0, 0, TAU); g.fill();

  // flores, ervas, arbustos e pedras
  const free = (x, y, m) => !nearPath(x, y, m) && distPoly(x, y, RIVER) > 54 && !inZone(x, y, -10);
  const fc = ['#ffffff', '#ffe066', '#ff8fb1', '#b78cff', '#ff7a59'];
  for (let i = 0; i < 700; i++) {
    const x = rnd() * W, y = rnd() * H; if (!free(x, y, 26)) continue;
    g.strokeStyle = rnd() < .5 ? '#5ea844' : '#6db552'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x - 3, y); g.lineTo(x - 5, y - 6); g.moveTo(x, y); g.lineTo(x, y - 8); g.moveTo(x + 3, y); g.lineTo(x + 5, y - 6); g.stroke();
  }
  for (let i = 0; i < 320; i++) {
    const x = rnd() * W, y = rnd() * H; if (!free(x, y, 30)) continue;
    const c = fc[Math.floor(rnd() * fc.length)];
    for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; ell(g, x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.6, 2.2, 2.2, c); }
    ell(g, x, y, 1.6, 1.6, '#f2a516');
  }
  for (let i = 0; i < 60; i++) {
    const x = rnd() * W, y = rnd() * H; if (!free(x, y, 44)) continue;
    const s = .7 + rnd() * .6, bs = [[0, 0, 13], [-11, 3, 9], [11, 3, 9], [0, -6, 9]];
    ell(g, x + 3, y + 10 * s, 18 * s, 6 * s, 'rgba(0,0,0,.15)');
    g.lineWidth = 4; g.strokeStyle = '#2a4a1e'; bs.forEach(b => { g.beginPath(); g.arc(x + b[0] * s, y + b[1] * s, b[2] * s, 0, TAU); g.stroke(); });
    bs.forEach(b => ell(g, x + b[0] * s, y + b[1] * s, b[2] * s, b[2] * s, '#4f9e3f'));
    ell(g, x - 4 * s, y - 6 * s, 4 * s, 3 * s, '#7cc663');
    if (rnd() < .4) [[-6, 2], [6, -2], [2, 6]].forEach(b => ell(g, x + b[0] * s, y + b[1] * s, 2, 2, '#ff8fb1'));
  }
  for (let i = 0; i < 40; i++) {
    const x = rnd() * W, y = rnd() * H; if (!free(x, y, 34)) continue;
    const s = .6 + rnd() * .8;
    ell(g, x + 2, y + 4 * s, 11 * s, 4 * s, 'rgba(0,0,0,.18)');
    g.fillStyle = '#a7a59a'; g.strokeStyle = '#5f5d55'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 10 * s, 7 * s, 0, 0, TAU); g.fill(); g.stroke();
    ell(g, x - 3 * s, y - 2 * s, 4 * s, 2.5 * s, '#c9c7bc');
  }
}

/* ---------- Desenho de objetos ---------- */
const STONE_OUT = '#6b5d45';
function drawTree(t) {
  const g = ctx;
  ell(g, t.x + 4, t.y, 22 * t.s, 7 * t.s, 'rgba(20,40,10,.22)');
  g.save(); g.translate(t.x, t.y);
  g.transform(1, 0, Math.sin(time * 1.4 + t.ph) * .035, 1, 0, 0);
  g.scale(t.s, t.s); g.drawImage(t.spr, -42, -106, 84, 116); g.restore();
}
function drawColumn(c) {
  const g = ctx, { x, y, h } = c, top = y - 8 - h;
  ell(g, x + 6, y, 18, 6, 'rgba(0,0,0,.18)');
  g.lineWidth = 2; g.strokeStyle = STONE_OUT; g.lineJoin = 'round';
  g.fillStyle = '#e2d7bf'; rr(g, x - 13, y - 8, 26, 8, 2); g.fill(); g.stroke();
  g.fillStyle = '#efe7d6'; g.beginPath();
  if (c.broken) { g.moveTo(x - 9, y - 8); g.lineTo(x - 9, top + 6); g.lineTo(x - 4, top); g.lineTo(x, top + 5); g.lineTo(x + 4, top - 2); g.lineTo(x + 9, top + 4); g.lineTo(x + 9, y - 8); g.closePath(); }
  else g.rect(x - 9, top, 18, h);
  g.fill(); g.stroke();
  g.fillStyle = 'rgba(120,100,70,.18)'; g.fillRect(x + 3, top + 6, 5, h - 7);
  g.strokeStyle = 'rgba(107,93,69,.4)'; g.lineWidth = 1;
  for (const fx of [-4, 0, 4]) { g.beginPath(); g.moveTo(x + fx, top + 8); g.lineTo(x + fx, y - 10); g.stroke(); }
  if (c.cap) {
    g.lineWidth = 2; g.strokeStyle = STONE_OUT; g.fillStyle = '#e9dfc8'; rr(g, x - 14, top - 8, 28, 8, 2); g.fill(); g.stroke();
    g.beginPath(); g.arc(x - 12, top - 3, 3, 0, TAU); g.stroke(); g.beginPath(); g.arc(x + 12, top - 3, 3, 0, TAU); g.stroke();
  }
  if (c.broken && h > 40) { // hera
    ell(ctx, x - 7, y - 20, 6, 8, '#5aa845'); ell(ctx, x - 4, y - 32, 4, 6, '#6fc052');
  }
}
function drawArchitrave() {
  const g = ctx, top = 515 - 8 - 120 - 8;
  g.fillStyle = '#e6dcc4'; g.strokeStyle = STONE_OUT; g.lineWidth = 2;
  rr(g, 244, top - 16, 78, 16, 2); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(107,93,69,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(246, top - 8); g.lineTo(320, top - 8); g.stroke();
}
function drawGhostTemple() {
  const g = ctx, flick = Math.random() < .03 ? .25 : 0;
  g.save(); g.globalAlpha = .26 + .12 * Math.sin(time * 3) + flick;
  g.strokeStyle = '#19c6ea'; g.lineWidth = 2; g.setLineDash([6, 4]); g.lineDashOffset = -time * 18;
  const top = 515 - 8 - 120;
  for (const x of [262, 304, 356, 398]) g.strokeRect(x - 9, top, 18, 120);
  g.strokeRect(242, top - 26, 176, 26);
  g.beginPath(); g.moveTo(236, top - 26); g.lineTo(330, top - 74); g.lineTo(424, top - 26); g.closePath();
  g.fillStyle = 'rgba(25,198,234,.12)'; g.fill(); g.stroke();
  g.restore();
}
function drawFallenColumn() {
  const g = ctx; ell(g, 450, 610, 30, 6, 'rgba(0,0,0,.18)');
  g.lineWidth = 2; g.strokeStyle = STONE_OUT;
  [[424, 590, 22], [448, 592, 16], [466, 594, 12]].forEach(([x, y, w]) => { g.fillStyle = '#e9e1cd'; rr(g, x, y, w, 16, 4); g.fill(); g.stroke(); });
  g.fillStyle = '#d8ccb0'; g.beginPath(); g.ellipse(424, 598, 4, 8, 0, 0, TAU); g.fill(); g.stroke();
}
let qrPattern = null;
function drawQRPlaque(x, y) {
  const g = ctx;
  if (!qrPattern) { const r = mulberry32(5); qrPattern = []; for (let i = 0; i < 49; i++) qrPattern.push(r() < .5); }
  ell(g, x + 3, y, 16, 5, 'rgba(0,0,0,.2)');
  g.fillStyle = '#9b9a90'; g.strokeStyle = '#4d4c46'; g.lineWidth = 2; rr(g, x - 4, y - 20, 8, 20, 2); g.fill(); g.stroke();
  g.fillStyle = '#c9c7bc'; rr(g, x - 15, y - 44, 30, 26, 4); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.fillRect(x - 11, y - 40, 22, 18);
  g.fillStyle = '#1d2340'; const s = 2.4;
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
    const corner = (i < 2 && j < 2) || (i > 4 && j < 2) || (i < 2 && j > 4);
    if (corner || qrPattern[i * 7 + j]) g.fillRect(x - 8.5 + i * s, y - 39.5 + j * s, s, s);
  }
  const a = .5 + .5 * Math.sin(time * 4); g.strokeStyle = `rgba(18,181,214,${a})`; g.lineWidth = 2; g.strokeRect(x - 13, y - 42, 26, 22);
}
function drawProjector(x, y) {
  const g = ctx; ell(g, x + 3, y, 15, 5, 'rgba(0,0,0,.22)');
  g.fillStyle = '#3b4160'; g.strokeStyle = '#1d2340'; g.lineWidth = 2; rr(g, x - 10, y - 20, 20, 20, 4); g.fill(); g.stroke();
  g.fillStyle = '#10b981'; g.fillRect(x - 7, y - 23, 14, 4);
  const grd = g.createLinearGradient(0, y - 80, 0, y - 22); grd.addColorStop(0, 'rgba(16,185,129,0)'); grd.addColorStop(1, 'rgba(16,185,129,.4)');
  g.fillStyle = grd; g.beginPath(); g.moveTo(x - 7, y - 22); g.lineTo(x - 22, y - 82); g.lineTo(x + 22, y - 82); g.lineTo(x + 7, y - 22); g.closePath(); g.fill();
  // personagem romana em holograma, a acenar
  g.save(); g.translate(x, y - 58 + Math.sin(time * 2) * 2);
  g.globalAlpha = .8 + (Math.random() < .04 ? -.4 : 0); g.strokeStyle = '#5ff5cf'; g.lineWidth = 2; g.fillStyle = 'rgba(16,185,129,.4)'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-6, -5); g.lineTo(6, -5); g.lineTo(9, 18); g.lineTo(-9, 18); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-6, -4); g.lineTo(8, 11); g.stroke();
  const wave = Math.sin(time * 6) * 4;
  g.beginPath(); g.moveTo(5, -2); g.lineTo(12, -10 + wave * .3); g.stroke();
  g.beginPath(); g.arc(13 + wave * .4, -12 + wave * .3, 2.4, 0, TAU); g.fill(); g.stroke();
  g.beginPath(); g.arc(0, -12, 5.5, 0, TAU); g.fill(); g.stroke();
  g.restore();
}
function drawFlag(x, y, color, s = 1, ph = 0) {
  const g = ctx; g.strokeStyle = '#463f35'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y + 22 * s); g.lineTo(x, y - 18 * s); g.stroke();
  const n = 8, len = 30 * s, hh = 14 * s;
  g.beginPath();
  for (let i = 0; i <= n; i++) { const k = i / n; g.lineTo(x + k * len, y - 18 * s + Math.sin(time * 6 + ph + k * 4) * 3 * k * s); }
  for (let i = n; i >= 0; i--) { const k = i / n; g.lineTo(x + k * len, y - 18 * s + hh + Math.sin(time * 6 + ph + k * 4) * 3 * k * s); }
  g.closePath(); g.fillStyle = color; g.fill(); g.lineWidth = 2; g.stroke();
}
function drawSignpost(x, y) {
  const g = ctx; ell(g, x + 3, y, 12, 4, 'rgba(0,0,0,.22)');
  g.fillStyle = '#7b5232'; g.strokeStyle = '#3a2414'; g.lineWidth = 2; g.fillRect(x - 3, y - 86, 6, 86); g.strokeRect(x - 3, y - 86, 6, 86);
  const fl = .82 + .1 * Math.sin(time * 5);
  const panels = [
    { y: y - 84, col: POI.rm.color, txt: '▲ RM · Museu', dir: 0 },
    { y: y - 62, col: POI.ra.color, txt: 'RA · Ruínas', dir: -1 },
    { y: y - 40, col: POI.rv.color, txt: 'RV · Castelo', dir: 1 },
  ];
  g.font = 'bold 10px Trebuchet MS, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const p of panels) {
    const w = 78, x0 = x - w / 2 + p.dir * 14, h = 17;
    g.save(); g.globalAlpha = fl; g.shadowColor = p.col; g.shadowBlur = 10; g.fillStyle = p.col;
    g.beginPath();
    if (p.dir === -1) { g.moveTo(x0 - 9, p.y + h / 2); g.lineTo(x0, p.y); g.lineTo(x0 + w, p.y); g.lineTo(x0 + w, p.y + h); g.lineTo(x0, p.y + h); }
    else if (p.dir === 1) { g.moveTo(x0, p.y); g.lineTo(x0 + w, p.y); g.lineTo(x0 + w + 9, p.y + h / 2); g.lineTo(x0 + w, p.y + h); g.lineTo(x0, p.y + h); }
    else { g.rect(x0, p.y, w, h); }
    g.closePath(); g.fill(); g.restore();
    g.fillStyle = '#fff'; g.fillText(p.txt, x0 + w / 2, p.y + h / 2 + .5);
  }
  g.fillStyle = '#12b5d6'; g.beginPath(); g.arc(x, y - 90, 4 + Math.sin(time * 6), 0, TAU); g.fill();
}
function drawWelcome(x, y) {
  const g = ctx; ell(g, x + 4, y, 44, 6, 'rgba(0,0,0,.2)');
  g.fillStyle = '#7b5232'; g.strokeStyle = '#3a2414'; g.lineWidth = 2;
  [-30, 30].forEach(dx => { g.fillRect(x + dx - 3, y - 46, 6, 46); g.strokeRect(x + dx - 3, y - 46, 6, 46); });
  g.fillStyle = '#c98e55'; rr(g, x - 50, y - 70, 100, 38, 6); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(58,36,20,.3)'; g.beginPath(); g.moveTo(x - 48, y - 51); g.lineTo(x + 48, y - 51); g.stroke();
  g.fillStyle = '#3a2414'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 10px Trebuchet MS, sans-serif'; g.fillText('PASSAPORTE', x, y - 60);
  g.font = '900 12px Trebuchet MS, sans-serif'; g.fillText('DIGITAL XR', x, y - 42);
}
function drawTotem(x, y) {
  const g = ctx; ell(g, x + 4, y, 15, 5, 'rgba(0,0,0,.22)');
  g.fillStyle = '#2d3354'; g.strokeStyle = '#141830'; g.lineWidth = 2; rr(g, x - 12, y - 64, 24, 64, 6); g.fill(); g.stroke();
  const a = .75 + .25 * Math.sin(time * 3);
  g.save(); g.shadowColor = '#12b5d6'; g.shadowBlur = 12; g.fillStyle = `rgba(18,181,214,${a})`; rr(g, x - 8, y - 58, 16, 30, 3); g.fill(); g.restore();
  g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - 5, y - 36); g.lineTo(x - 1, y - 46); g.lineTo(x + 3, y - 40); g.lineTo(x + 5, y - 52); g.stroke();
  g.fillStyle = '#f6c445'; g.beginPath(); g.arc(x, y - 18, 3, 0, TAU); g.fill();
}
function drawRail(y) {
  const g = ctx; g.strokeStyle = '#5a3a20'; g.lineWidth = 2;
  g.fillStyle = '#8a5a32';
  for (let x = BRIDGE.x0 + 4; x <= BRIDGE.x1 - 4; x += 28) { g.fillRect(x - 3, y - 16, 6, 16); g.strokeRect(x - 3, y - 16, 6, 16); }
  g.fillStyle = '#a0703f'; g.fillRect(BRIDGE.x0, y - 18, BRIDGE.x1 - BRIDGE.x0, 6); g.strokeRect(BRIDGE.x0, y - 18, BRIDGE.x1 - BRIDGE.x0, 6);
}
function drawBridge() {
  const g = ctx, { x0, x1, y0, y1 } = BRIDGE;
  g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x0 + 4, y1 - 2, x1 - x0, 8);
  for (let x = x0, i = 0; x < x1; x += 10, i++) { g.fillStyle = i % 2 ? '#b07a45' : '#a26d3b'; g.fillRect(x, y0, 10, y1 - y0); }
  g.strokeStyle = '#5a3a20'; g.lineWidth = 2; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
  g.strokeStyle = 'rgba(90,58,32,.5)'; g.lineWidth = 1; for (let x = x0 + 10; x < x1; x += 10) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); }
  // corrimão de trás
  g.fillStyle = '#8a5a32'; g.strokeStyle = '#5a3a20'; g.lineWidth = 2;
  for (let x = x0 + 4; x <= x1 - 4; x += 28) { g.fillRect(x - 3, y0 - 14, 6, 16); g.strokeRect(x - 3, y0 - 14, 6, 16); }
  g.fillStyle = '#a0703f'; g.fillRect(x0, y0 - 16, x1 - x0, 6); g.strokeRect(x0, y0 - 16, x1 - x0, 6);
}

function drawMuseum(g) {
  g.translate(170, 266); g.lineJoin = 'round';
  const OUT = '#3b3550';
  // telhado (face superior)
  g.fillStyle = '#cdbfa2'; g.strokeStyle = OUT; g.lineWidth = 3; g.fillRect(-160, -172, 320, 22); g.strokeRect(-160, -172, 320, 22);
  // cúpula de vidro
  g.fillStyle = 'rgba(140,220,245,.92)'; g.beginPath(); g.ellipse(0, -168, 60, 56, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.6;
  [20, 40].forEach(rx => { g.beginPath(); g.ellipse(0, -168, rx, 56, 0, Math.PI, 0); g.stroke(); });
  g.beginPath(); g.moveTo(0, -224); g.lineTo(0, -168); g.stroke();
  [[-186, 54], [-205, 42]].forEach(([y, hw]) => { g.beginPath(); g.moveTo(-hw, y); g.lineTo(hw, y); g.stroke(); });
  g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(-24, -200, 8, 14, -.5, 0, TAU); g.fill();
  g.strokeStyle = OUT; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -168, 60, 56, 0, Math.PI, 0); g.stroke();
  // fachada
  g.fillStyle = '#f3ead8'; g.fillRect(-155, -150, 310, 142); g.strokeRect(-155, -150, 310, 142);
  g.fillStyle = '#e6d9be'; g.fillRect(-160, -154, 320, 8); g.strokeRect(-160, -154, 320, 8);
  // janelas das alas
  for (const sx of [-1, 1]) for (const wx of [108, 136]) for (const wy of [-128, -68]) {
    const x = sx * wx - 9;
    g.fillStyle = '#7cc6e8'; g.strokeStyle = OUT; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(x, wy + 40); g.lineTo(x, wy + 9); g.arc(x + 9, wy + 9, 9, Math.PI, 0); g.lineTo(x + 18, wy + 40); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 9, wy + 2); g.lineTo(x + 9, wy + 40); g.moveTo(x, wy + 22); g.lineTo(x + 18, wy + 22); g.stroke();
  }
  // pórtico
  g.fillStyle = '#e1d3b6'; g.fillRect(-94, -136, 188, 128);
  g.fillStyle = '#5e4129'; g.strokeStyle = OUT; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(-17, -8); g.lineTo(-17, -58); g.arc(0, -58, 17, Math.PI, 0); g.lineTo(17, -8); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#10b981'; g.lineWidth = 2; g.beginPath(); g.moveTo(-13, -8); g.lineTo(-13, -58); g.arc(0, -58, 13, Math.PI, 0); g.lineTo(13, -8); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -72); g.lineTo(0, -8); g.stroke();
  // frontão
  g.strokeStyle = OUT; g.lineWidth = 3; g.fillStyle = '#f7f0e2';
  g.beginPath(); g.moveTo(-104, -136); g.lineTo(0, -198); g.lineTo(104, -136); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#eadfc8'; g.beginPath(); g.moveTo(-82, -141); g.lineTo(0, -188); g.lineTo(82, -141); g.closePath(); g.fill();
  g.fillStyle = '#c9a34a'; g.beginPath(); g.arc(0, -158, 9, 0, TAU); g.fill(); g.lineWidth = 2; g.stroke();
  // friso
  g.fillStyle = '#efe5d0'; g.lineWidth = 3; g.fillRect(-100, -136, 200, 17); g.strokeRect(-100, -136, 200, 17);
  g.fillStyle = '#5c4f38'; g.font = '900 11px Trebuchet MS, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('M U S E U', 0, -127);
  // colunas
  for (const cx of [-84, -58, -32, 32, 58, 84]) {
    g.fillStyle = '#fbf7ee'; g.strokeStyle = OUT; g.lineWidth = 2;
    g.fillRect(cx - 6, -119, 12, 106); g.strokeRect(cx - 6, -119, 12, 106);
    g.fillStyle = 'rgba(120,100,70,.18)'; g.fillRect(cx + 1, -117, 4, 102);
    g.fillStyle = '#efe6d3'; g.fillRect(cx - 9, -119, 18, 6); g.strokeRect(cx - 9, -119, 18, 6); g.fillRect(cx - 9, -15, 18, 7); g.strokeRect(cx - 9, -15, 18, 7);
  }
  // base
  g.fillStyle = '#d8d0c0'; g.strokeStyle = OUT; g.lineWidth = 3; g.fillRect(-160, -8, 320, 10); g.strokeRect(-160, -8, 320, 10);
  // trepadeiras
  [[-152, -24, 10], [-146, -40, 8], [-156, -56, 6], [151, -22, 9], [146, -36, 6]].forEach(([x, y, r]) => { ell(g, x, y, r, r * 1.2, '#4f9e3f'); ell(g, x - 2, y - 2, r * .5, r * .6, '#7cc663'); });
  // vasos com plantas
  [-132, 132].forEach(x => { g.fillStyle = '#c0663a'; g.strokeStyle = OUT; g.lineWidth = 2; rr(g, x - 9, -22, 18, 14, 3); g.fill(); g.stroke(); ell(g, x, -28, 12, 10, '#4f9e3f'); ell(g, x - 3, -31, 5, 4, '#7cc663'); });
}
function drawCastle(g) {
  g.translate(165, 272); g.lineJoin = 'round';
  const OUT = '#463f35', S = '#c9c2b3', SD = '#b0a897';
  g.strokeStyle = OUT; g.lineWidth = 3;
  const block = (x, y, w, h, col) => {
    g.fillStyle = col; g.fillRect(x, y, w, h);
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.strokeStyle = 'rgba(70,63,53,.22)'; g.lineWidth = 1.2;
    for (let yy = y + 12, row = 0; yy < y + h; yy += 12, row++) {
      g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke();
      for (let xx = x + (row % 2 ? 10 : 0); xx < x + w; xx += 20) { g.beginPath(); g.moveTo(xx, yy - 12); g.lineTo(xx, yy); g.stroke(); }
    }
    g.fillStyle = 'rgba(0,0,0,.09)'; g.fillRect(x + w - 8, y, 8, h);
    g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, y, 5, h);
    g.restore(); g.strokeStyle = OUT; g.lineWidth = 3; g.strokeRect(x, y, w, h);
  };
  const merlons = (x, y, w, col) => {
    const mw = 10, n = Math.max(2, Math.round((w + 8) / 18)), gap = (w - n * mw) / (n - 1);
    g.fillStyle = col; g.lineWidth = 2.5;
    for (let i = 0; i < n; i++) { const xx = x + i * (mw + gap); g.fillRect(xx, y - 11, mw, 11); g.strokeRect(xx, y - 11, mw, 11); }
  };
  const slit = (x, y, h = 18) => { g.fillStyle = '#2c241c'; rr(g, x - 3, y, 6, h, 3); g.fill(); };
  // torre de menagem
  block(-46, -226, 92, 140, S); merlons(-46, -226, 92, S);
  slit(0, -206, 22); slit(-24, -168); slit(24, -168);
  // adarve
  g.fillStyle = SD; g.fillRect(-126, -120, 252, 16); g.strokeRect(-126, -120, 252, 16);
  // muralha
  block(-125, -106, 250, 106, S); merlons(-125, -106, 250, S);
  // portão
  g.fillStyle = '#2c2119'; g.beginPath(); g.moveTo(-26, 0); g.lineTo(-26, -44); g.arc(0, -44, 26, Math.PI, 0); g.lineTo(26, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#8a5a32'; g.beginPath(); g.moveTo(-20, 0); g.lineTo(-20, -44); g.arc(0, -44, 20, Math.PI, 0); g.lineTo(20, 0); g.closePath(); g.fill();
  g.strokeStyle = '#5a3a20'; g.lineWidth = 2; for (let x = -12; x <= 12; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, -60); g.stroke(); }
  g.fillStyle = '#3a3a3a'; [[-14, -16], [14, -16], [-14, -36], [14, -36]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 2, 0, TAU); g.fill(); });
  g.strokeStyle = '#3a3a3a'; g.lineWidth = 2; for (let x = -18; x <= 18; x += 6) { g.beginPath(); g.moveTo(x, -62); g.lineTo(x, -54); g.stroke(); }
  // arco de pedra
  g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.arc(0, -44, 29, Math.PI, 0); g.stroke();
  g.strokeStyle = '#ddd7ca'; g.lineWidth = 2; g.beginPath(); g.arc(0, -44, 29, Math.PI, 0); g.stroke();
  // torres
  for (const sx of [-1, 1]) {
    const x = sx > 0 ? 98 : -152; block(x, -162, 54, 162, S); merlons(x - 2, -162, 58, S); slit(x + 27, -136); slit(x + 27, -80);
  }
  // escudo sobre o portão
  g.fillStyle = '#e0453a'; g.strokeStyle = OUT; g.lineWidth = 2;
  g.beginPath(); g.moveTo(-9, -96); g.lineTo(9, -96); g.lineTo(9, -86); g.quadraticCurveTo(9, -78, 0, -74); g.quadraticCurveTo(-9, -78, -9, -86); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f6c445'; g.fillRect(-2, -94, 4, 16); g.fillRect(-7, -88, 14, 4);
  // hera
  [[-150, -20, 12], [-142, -38, 9], [-150, -54, 7], [-118, -10, 8], [150, -26, 10], [142, -44, 7], [118, -8, 7], [-40, -12, 7]].forEach(([x, y, r]) => { ell(g, x, y, r, r * 1.2, '#4f9e3f'); ell(g, x - 2, y - 3, r * .5, r * .55, '#7cc663'); });
}

/* ---------- Personagem ---------- */
function drawPlayer() {
  const g = ctx, { x, y, dir: d } = player, m = player.moving;
  const sw = m ? Math.sin(player.walk) : 0, bob = m ? Math.abs(Math.cos(player.walk)) * 2.5 : Math.sin(time * 2.5) * .6;
  ell(g, x, y, 12, 4.5, 'rgba(0,0,0,.25)');
  g.save(); g.translate(x, y); if (d === 'left') g.scale(-1, 1);
  const OUT = '#2a2540', side = d === 'left' || d === 'right';
  g.lineWidth = 2.2; g.strokeStyle = OUT; g.lineJoin = 'round';
  // pernas
  const leg = (lx, lift) => { g.fillStyle = '#35508f'; rr(g, lx - 3, -13 - lift, 6, 11, 2); g.fill(); g.stroke(); g.fillStyle = '#5b3a22'; rr(g, lx - 3.5, -4 - lift, 7, 5, 2); g.fill(); g.stroke(); };
  if (side) { leg(-2 + sw * 4, Math.max(0, -sw) * 2); leg(2 - sw * 4, Math.max(0, sw) * 2); }
  else { leg(-4, Math.max(0, sw) * 3); leg(4, Math.max(0, -sw) * 3); }
  g.translate(0, -bob);
  // mochila atrás (de lado)
  if (side) { g.fillStyle = '#8b5a2b'; rr(g, -14, -29, 8, 15, 3); g.fill(); g.stroke(); }
  // braços (atrás)
  const arm = (ax, ay) => { g.fillStyle = '#ef6a3a'; rr(g, ax - 3, ay, 6, 11, 3); g.fill(); g.stroke(); ell(g, ax, ay + 12, 2.8, 2.8, '#f5c7a0'); };
  if (!side) { arm(-11, -25 + sw * 2); arm(11, -25 - sw * 2); }
  // tronco
  g.fillStyle = '#ef6a3a'; rr(g, -9, -29, 18, 18, 6); g.fill(); g.stroke();
  if (d === 'up') { g.fillStyle = '#8b5a2b'; rr(g, -8, -28, 16, 15, 4); g.fill(); g.stroke(); g.fillStyle = '#a8713c'; rr(g, -5, -21, 10, 6, 2); g.fill(); }
  else if (d === 'down') {
    g.strokeStyle = '#8b5a2b'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-5, -28); g.lineTo(-5, -14); g.moveTo(5, -28); g.lineTo(5, -14); g.stroke();
    g.fillStyle = `rgba(18,181,214,${.65 + .35 * Math.sin(time * 4)})`; g.beginPath(); g.arc(0, -19, 2.6, 0, TAU); g.fill();
    g.strokeStyle = OUT; g.lineWidth = 2.2;
  }
  if (side) { g.strokeStyle = OUT; g.lineWidth = 2.2; arm(1 + sw * 3, -25); }
  // cabeça
  g.fillStyle = '#f5c7a0'; g.beginPath(); g.arc(0, -39, 10, 0, TAU); g.fill(); g.stroke();
  if (d === 'down') {
    ell(g, -3.6, -38, 1.7, 2.1, OUT); ell(g, 3.6, -38, 1.7, 2.1, OUT);
    ell(g, -6, -34.5, 2.2, 1.3, 'rgba(240,120,110,.55)'); ell(g, 6, -34.5, 2.2, 1.3, 'rgba(240,120,110,.55)');
    g.beginPath(); g.arc(0, -35, 2.4, .2, Math.PI - .2); g.lineWidth = 1.4; g.stroke(); g.lineWidth = 2.2;
  } else if (side) { ell(g, 5.5, -38, 1.6, 2.1, OUT); ell(g, 4, -34.5, 2, 1.2, 'rgba(240,120,110,.55)'); }
  else { g.fillStyle = '#6b3f22'; g.beginPath(); g.arc(0, -38, 9, .1, Math.PI - .1); g.fill(); }
  // chapéu de explorador
  const bx = side ? 2 : 0;
  g.fillStyle = '#e3b866'; g.beginPath(); g.ellipse(bx, -45, 15, 5, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = '#e8c27a'; rr(g, -8, -56, 16, 12, 5); g.fill(); g.stroke();
  g.fillStyle = '#b5532f'; g.fillRect(-7.5, -48.5, 15, 3);
  g.restore();
}

/* ---------- Efeitos ---------- */
const dust = [];
const RIVER_LEN = []; { let L = 0; RIVER_LEN.push(0); for (let i = 1; i < RIVER.length; i++) { L += Math.hypot(RIVER[i][0] - RIVER[i - 1][0], RIVER[i][1] - RIVER[i - 1][1]); RIVER_LEN.push(L); } }
const riverAt = s => {
  const L = RIVER_LEN[RIVER_LEN.length - 1]; s = ((s % L) + L) % L;
  let i = 1; while (i < RIVER_LEN.length - 1 && RIVER_LEN[i] < s) i++;
  const a = RIVER[i - 1], b = RIVER[i], seg = RIVER_LEN[i] - RIVER_LEN[i - 1] || 1, k = (s - RIVER_LEN[i - 1]) / seg;
  const dx = (b[0] - a[0]) / seg, dy = (b[1] - a[1]) / seg;
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, dx, dy];
};
const sparkles = (() => { const r = mulberry32(9); return Array.from({ length: 60 }, () => ({ s: r() * 1500, off: (r() - .5) * 44, sp: 22 + r() * 22, len: 5 + r() * 9, ph: r() * TAU })); })();
const butterflies = (() => { const r = mulberry32(31), c = ['#ffd23f', '#ff8fb1', '#ffffff', '#8fd3ff', '#ffa94d']; return Array.from({ length: 8 }, (_, i) => ({ x: 150 + r() * 1300, y: 150 + r() * 900, a: r() * TAU, ph: r() * TAU, c: c[i % c.length] })); })();
const clouds = [{ x: 100, y: 250, s: 1.2 }, { x: 900, y: 650, s: 1 }, { x: 500, y: 1000, s: 1.4 }, { x: 1300, y: 150, s: .9 }];
const motes = POIS.flatMap(p => Array.from({ length: 12 }, (_, i) => ({ p, a: i / 12 * TAU, ph: i * .37 })));

function drawWater() {
  const g = ctx; g.lineCap = 'round'; g.lineWidth = 2;
  for (const s of sparkles) {
    const [x, y, dx, dy] = riverAt(s.s + time * s.sp), nx = -dy, ny = dx, px = x + nx * s.off, py = y + ny * s.off;
    g.strokeStyle = `rgba(255,255,255,${.25 + .35 * Math.max(0, Math.sin(time * 2 + s.ph))})`;
    g.beginPath(); g.moveTo(px, py); g.lineTo(px + dx * s.len, py + dy * s.len); g.stroke();
  }
}
function drawRings() {
  const g = ctx;
  for (const p of POIS) {
    const done = !!save.stamps[p.id], col = done ? '#f6c445' : p.color;
    g.save(); g.translate(p.tx, p.ty); g.scale(1, .45);
    g.globalAlpha = .18; g.fillStyle = col; g.beginPath(); g.arc(0, 0, p.r, 0, TAU); g.fill();
    g.globalAlpha = .9; g.strokeStyle = col; g.lineWidth = 4; g.setLineDash([14, 10]); g.lineDashOffset = -time * 30;
    g.beginPath(); g.arc(0, 0, p.r, 0, TAU); g.stroke(); g.setLineDash([]);
    if (!done) for (let k = 0; k < 3; k++) {
      const f = (time * .5 + k / 3) % 1; g.globalAlpha = (1 - f) * .7; g.lineWidth = 3;
      g.beginPath(); g.arc(0, 0, 14 + f * (p.r - 10), 0, TAU); g.stroke();
    }
    g.restore();
  }
}
function drawMotes() {
  const g = ctx;
  for (const m of motes) {
    if (save.stamps[m.p.id]) continue;
    const f = (time * .35 + m.ph) % 1, r = m.p.r * .8;
    const x = m.p.tx + Math.cos(m.a + time * .4) * r, y = m.p.ty + Math.sin(m.a + time * .4) * r * .45 - f * 70;
    g.globalAlpha = Math.sin(f * Math.PI) * .9; g.fillStyle = m.p.color; g.fillRect(x - 2, y - 2, 4, 4);
  }
  g.globalAlpha = 1;
}
function drawPins() {
  const g = ctx;
  for (const p of POIS) {
    const done = !!save.stamps[p.id], col = done ? '#f6c445' : p.color, y = p.pinY + Math.sin(time * 2 + p.tx) * 6, x = p.pinX;
    const grd = g.createLinearGradient(0, y + 26, 0, y + 90); grd.addColorStop(0, col); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.globalAlpha = .45; g.fillStyle = grd; g.fillRect(x - 3, y + 24, 6, 66); g.globalAlpha = 1;
    g.save(); g.shadowColor = col; g.shadowBlur = 18;
    g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = 3.5;
    g.beginPath(); g.arc(x, y, 22, Math.PI * .8, Math.PI * .2); g.lineTo(x, y + 32); g.closePath(); g.fill(); g.restore();
    g.strokeStyle = '#fff'; g.lineWidth = 3.5; g.beginPath(); g.arc(x, y, 22, Math.PI * .8, Math.PI * .2); g.lineTo(x, y + 32); g.closePath(); g.stroke();
    g.fillStyle = done ? '#1d2340' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${done ? 20 : 15}px Trebuchet MS, sans-serif`; g.fillText(done ? '✔' : p.short, x, y + 1);
    // etiqueta
    g.font = 'bold 12px Trebuchet MS, sans-serif'; const tw = g.measureText(p.place).width + 16;
    g.fillStyle = 'rgba(29,35,64,.82)'; rr(g, x - tw / 2, y - 48, tw, 20, 10); g.fill();
    g.fillStyle = '#fff'; g.fillText(p.place, x, y - 37.5);
  }
}
function drawDrone() {
  const g = ctx, t = time * .5;
  const x = 800 + 560 * Math.sin(t * .27), y = 640 + 380 * Math.sin(t * .41 + 1), alt = 80 + Math.sin(time * 2) * 6;
  const vx = Math.cos(t * .27);
  ell(g, x, y, 18, 6, 'rgba(0,0,0,.16)');
  g.save(); g.translate(x, y - alt); g.rotate(vx * .12);
  g.strokeStyle = '#1d2340'; g.lineWidth = 2.5;
  [[-16, -6], [16, -6], [-16, 6], [16, 6]].forEach(([ax, ay]) => {
    g.beginPath(); g.moveTo(0, 0); g.lineTo(ax, ay); g.stroke();
    g.fillStyle = 'rgba(200,220,255,.55)'; g.beginPath(); g.ellipse(ax, ay - 2, 10, 2.5 + Math.abs(Math.sin(time * 40 + ax)) * 1.5, 0, 0, TAU); g.fill();
  });
  g.fillStyle = '#f5f5fa'; rr(g, -10, -6, 20, 12, 5); g.fill(); g.stroke();
  g.fillStyle = (Math.floor(time * 3) % 2) ? '#ff4d4d' : '#4dff88'; g.beginPath(); g.arc(0, -1, 2.5, 0, TAU); g.fill();
  g.fillStyle = '#1d2340'; g.beginPath(); g.arc(0, 8, 3, 0, TAU); g.fill();
  g.restore();
}
function drawButterflies(dt) {
  const g = ctx;
  for (const b of butterflies) {
    b.a += (Math.sin(time * .7 + b.ph) * 1.5) * dt; b.x += Math.cos(b.a) * 34 * dt; b.y += Math.sin(b.a) * 24 * dt;
    if (b.x < 60 || b.x > W - 60 || b.y < 60 || b.y > H - 60) b.a += Math.PI * dt * 3;
    b.x = clamp(b.x, 40, W - 40); b.y = clamp(b.y, 40, H - 40);
    const fl = Math.abs(Math.sin(time * 14 + b.ph)), yy = b.y - 26 + Math.sin(time * 3 + b.ph) * 4;
    g.fillStyle = b.c; g.strokeStyle = 'rgba(40,30,30,.6)'; g.lineWidth = 1;
    g.save(); g.translate(b.x, yy);
    for (const s of [-1, 1]) { g.save(); g.scale(s * (.25 + fl * .75), 1); g.beginPath(); g.ellipse(4, -2, 4.5, 3.5, -.4, 0, TAU); g.ellipse(3.5, 3, 3, 2.5, .4, 0, TAU); g.fill(); g.restore(); }
    g.fillStyle = '#3a2a2a'; g.fillRect(-.8, -4, 1.6, 8); g.restore();
  }
}
function drawClouds(dt) {
  const g = ctx; g.fillStyle = 'rgba(20,40,70,.07)';
  for (const c of clouds) {
    c.x += 14 * dt; if (c.x > W + 300) c.x = -300;
    g.beginPath(); g.ellipse(c.x, c.y, 120 * c.s, 50 * c.s, 0, 0, TAU); g.ellipse(c.x + 80 * c.s, c.y + 14 * c.s, 80 * c.s, 40 * c.s, 0, 0, TAU); g.ellipse(c.x - 90 * c.s, c.y + 10 * c.s, 70 * c.s, 34 * c.s, 0, 0, TAU); g.fill();
  }
}
function drawDust(dt) {
  const g = ctx;
  for (let i = dust.length - 1; i >= 0; i--) {
    const d = dust[i]; d.t += dt; if (d.t > .45) { dust.splice(i, 1); continue; }
    const k = d.t / .45; g.globalAlpha = (1 - k) * .5; ell(g, d.x, d.y - k * 4, 3 + k * 6, 2 + k * 3, '#f3e6c4');
  }
  g.globalAlpha = 1;
}
function drawMarker(dt) {
  if (!marker) return;
  const g = ctx; marker.t += dt;
  g.save(); g.translate(marker.x, marker.y); g.scale(1, .5);
  if (marker.t < .45) { const k = marker.t / .45; g.globalAlpha = 1 - k; g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 8 + k * 30, 0, TAU); g.stroke(); }
  const r = 13 + Math.sin(time * 6) * 2;
  g.globalAlpha = .9; g.strokeStyle = '#f6c445'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
  g.strokeStyle = '#1d2340'; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, r + 2.5, 0, TAU); g.stroke();
  g.restore();
  g.fillStyle = '#f6c445'; g.strokeStyle = '#1d2340'; g.lineWidth = 2;
  const by = marker.y - 16 - Math.abs(Math.sin(time * 5)) * 6;
  g.beginPath(); g.moveTo(marker.x, by + 10); g.lineTo(marker.x - 7, by); g.lineTo(marker.x + 7, by); g.closePath(); g.fill(); g.stroke();
}
function drawIndicator() {
  // seta no limite do ecrã para o local por visitar mais próximo
  let best = null, bd = 1e9;
  for (const p of POIS) { if (save.stamps[p.id]) continue; const d = Math.hypot(p.tx - player.x, p.ty - player.y); if (d < bd) { bd = d; best = p; } }
  if (!best) return;
  const sx = (best.tx - camX) * zoom, sy = (best.ty - camY) * zoom;
  const top = vw < 640 ? 150 : 110, bottom = vh - 110, left = isTouch ? 40 : 40, right = vw - 40;
  if (sx > left && sx < right && sy > top && sy < bottom) return;
  const cx = vw / 2, cy = (top + bottom) / 2, dx = sx - cx, dy = sy - cy;
  const k = Math.min(Math.abs((dx > 0 ? right - cx : left - cx) / (dx || 1e-6)), Math.abs((dy > 0 ? bottom - cy : top - cy) / (dy || 1e-6)));
  const ix = cx + dx * k, iy = cy + dy * k, ang = Math.atan2(dy, dx);
  const g = ctx; g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const pulse = 1 + Math.sin(time * 5) * .06;
  g.save(); g.translate(ix, iy); g.scale(pulse, pulse);
  g.save(); g.rotate(ang); g.fillStyle = best.color; g.strokeStyle = '#fff'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(34, 0); g.lineTo(18, -11); g.lineTo(18, 11); g.closePath(); g.fill(); g.stroke(); g.restore();
  g.fillStyle = best.color; g.beginPath(); g.arc(0, 0, 19, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.font = '900 13px Trebuchet MS, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(best.short, 0, 1);
  g.restore();
}

/* =========================================================================
 * 5. CICLO DE JOGO
 * ========================================================================= */
let state = 'intro'; // intro | play | modal | passport | final
const keys = new Set();
let nearPoi = null, moved = 0;
let path = null, marker = null, stuck = 0;   // deslocação por toque/clique

function blocked(x, y) {
  const r = 10;
  if (x < 26 || x > W - 26 || y < 50 || y > H - 22) return true;
  for (const c of circles) { const dx = x - c.x, dy = y - c.y, rr2 = c.r + r; if (dx * dx + dy * dy < rr2 * rr2) return true; }
  for (const b of rects) if (x > b.x - r && x < b.x + b.w + r && y > b.y - 4 && y < b.y + b.h + 4) return true;
  if (distPoly(x, y, RIVER) < RIVER_HALF) {
    const onBridge = x > BRIDGE.x0 && x < BRIDGE.x1 && y > BRIDGE.y0 + 8 && y < BRIDGE.y1 - 4;
    if (!onBridge) return true;
  }
  return false;
}

/* ---------- Cálculo de caminhos (grelha + A*) ---------- */
const CELL = 16, GW = Math.ceil(W / CELL), GH = Math.ceil(H / CELL);
let nav = null;
function buildNav() {
  nav = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) nav[j * GW + i] = blocked((i + .5) * CELL, (j + .5) * CELL) ? 0 : 1;
}
const cellOf = (x, y) => clamp(Math.floor(y / CELL), 0, GH - 1) * GW + clamp(Math.floor(x / CELL), 0, GW - 1);
const cellPos = c => [(c % GW + .5) * CELL, (Math.floor(c / GW) + .5) * CELL];
function nearestFree(c, px, py) {
  if (nav[c]) return c;
  const ci = c % GW, cj = Math.floor(c / GW);
  for (let r = 1; r < 20; r++) {
    let best = -1, bd = 1e9;
    for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
      if (i < 0 || j < 0 || i >= GW || j >= GH || (Math.abs(i - ci) !== r && Math.abs(j - cj) !== r)) continue;
      const k = j * GW + i; if (!nav[k]) continue;
      const [x, y] = cellPos(k), d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = k; }
    }
    if (best >= 0) return best;
  }
  return -1;
}
function lineClear(ax, ay, bx, by) {
  const n = Math.ceil(Math.hypot(bx - ax, by - ay) / 5);
  for (let i = 1; i <= n; i++) if (blocked(ax + (bx - ax) * i / n, ay + (by - ay) * i / n)) return false;
  return true;
}
function findPath(sx, sy, gx, gy) {
  const s = nearestFree(cellOf(sx, sy), sx, sy), g = nearestFree(cellOf(gx, gy), gx, gy);
  if (s < 0 || g < 0) return null;
  const N = GW * GH, cost = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
  const [gcx, gcy] = [g % GW, Math.floor(g / GW)];
  const h = c => { const dx = Math.abs(c % GW - gcx), dy = Math.abs(Math.floor(c / GW) - gcy); return Math.max(dx, dy) + .414 * Math.min(dx, dy); };
  const heap = []; // [f, cell]
  const push = (f, c) => { heap.push([f, c]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], end = heap.pop(); if (heap.length) { heap[0] = end; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  cost[s] = 0; push(h(s), s);
  let found = false;
  while (heap.length) {
    const [, c] = pop(); if (closed[c]) continue; closed[c] = 1;
    if (c === g) { found = true; break; }
    const ci = c % GW, cj = Math.floor(c / GW);
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue;
      const i = ci + di, j = cj + dj; if (i < 0 || j < 0 || i >= GW || j >= GH) continue;
      const k = j * GW + i; if (!nav[k] || closed[k]) continue;
      if (di && dj && (!nav[cj * GW + i] || !nav[j * GW + ci])) continue; // não cortar esquinas
      const nc = cost[c] + (di && dj ? 1.414 : 1);
      if (nc < cost[k]) { cost[k] = nc; from[k] = c; push(nc + h(k), k); }
    }
  }
  if (!found) return null;
  const cells = []; for (let c = g; c !== -1; c = from[c]) cells.push(c);
  cells.reverse();
  const pts = cells.map(cellPos);
  if (!blocked(gx, gy) && cellOf(gx, gy) === g) pts[pts.length - 1] = [gx, gy];
  // suavizar: saltar pontos intermédios quando há linha livre
  const out = []; let cx = sx, cy = sy, i = 0;
  while (i < pts.length) {
    let j = pts.length - 1;
    while (j > i && !lineClear(cx, cy, pts[j][0], pts[j][1])) j--;
    out.push(pts[j]); [cx, cy] = pts[j]; i = j + 1;
  }
  return out;
}
function clearPath() { path = null; marker = null; stuck = 0; }

function update(dt) {
  if (state === 'play') {
    let ix = 0, iy = 0;
    if (keys.has('left')) ix -= 1; if (keys.has('right')) ix += 1; if (keys.has('up')) iy -= 1; if (keys.has('down')) iy += 1;
    if (ix || iy) { if (path) clearPath(); }
    else if (path) {
      while (path.length && Math.hypot(path[0][0] - player.x, path[0][1] - player.y) < 5) path.shift();
      if (!path.length) clearPath();
      else { const dx = path[0][0] - player.x, dy = path[0][1] - player.y, d = Math.hypot(dx, dy); ix = dx / d; iy = dy / d; }
    }
    const len = Math.hypot(ix, iy);
    player.moving = len > .1;
    if (player.moving) {
      ix /= Math.max(1, len); iy /= Math.max(1, len);
      const sp = 185 * dt, ox = player.x, oy = player.y;
      if (!blocked(player.x + ix * sp, player.y)) player.x += ix * sp;
      if (!blocked(player.x, player.y + iy * sp)) player.y += iy * sp;
      const real = Math.hypot(player.x - ox, player.y - oy);
      if (path) { // se ficar preso, recalcula o caminho uma vez; depois desiste
        stuck = real < sp * .3 ? stuck + dt : 0;
        if (stuck > .35) { const goal = path[path.length - 1]; const np = marker && !marker.retried ? findPath(player.x, player.y, goal[0], goal[1]) : null; if (np) { path = np; marker.retried = true; stuck = 0; } else clearPath(); }
      }
      moved += real;
      player.walk += dt * 13 * (real > .1 ? 1 : .3);
      player.dir = Math.abs(ix) > Math.abs(iy) ? (ix > 0 ? 'right' : 'left') : (iy > 0 ? 'down' : 'up');
      player.dust -= dt; if (player.dust <= 0 && real > .1) { player.dust = .16; dust.push({ x: player.x + (Math.random() - .5) * 8, y: player.y, t: 0 }); }
    }
    // proximidade aos pontos de interesse
    let near = null;
    for (const p of POIS) if (Math.hypot(player.x - p.tx, (player.y - p.ty) * 1.25) < p.r) near = p;
    if (near !== nearPoi) {
      nearPoi = near;
      if (near) { if (!save.stamps[near.id]) openModal(near); else toast(`✔ Já tem o selo de ${near.tech}`); }
      refreshAction();
    }
    if (moved > 140 && hintStage === 0) { hintStage = 1; refreshHint(); }
  }
  // câmara
  const viewW = vw / zoom, viewH = vh / zoom;
  let tx, ty;
  if (state === 'intro') { tx = 800 + 360 * Math.sin(time * .11) - viewW / 2; ty = 640 + 260 * Math.sin(time * .16) - viewH / 2; }
  else { tx = player.x - viewW / 2; ty = player.y - 30 - viewH / 2; }
  tx = clamp(tx, 0, Math.max(0, W - viewW)); ty = clamp(ty, 0, Math.max(0, H - viewH));
  if (state === 'intro' || !camInit) { camX = tx; camY = ty; camInit = state !== 'intro'; }
  else { const k = Math.min(1, dt * 5); camX += (tx - camX) * k; camY += (ty - camY) * k; }
}
let camInit = false;

function render(dt) {
  const g = ctx, s = dpr * zoom, viewW = vw / zoom, viewH = vh / zoom;
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#2f5a2a'; g.fillRect(0, 0, vw, vh);
  g.setTransform(s, 0, 0, s, -camX * s, -camY * s);
  const sx = clamp(camX, 0, W), sy = clamp(camY, 0, H), sw = Math.min(viewW, W - sx), sh = Math.min(viewH, H - sy);
  if (sw > 0 && sh > 0) g.drawImage(ground, sx * PR, sy * PR, sw * PR, sh * PR, sx, sy, sw, sh);
  drawWater(); drawBridge(); drawRings(); drawMarker(dt); drawDust(dt);
  const x0 = camX - 60, x1 = camX + viewW + 60, y0 = camY - 40, y1 = camY + viewH + 140;
  let drawnPlayer = false;
  for (const it of items) {
    if (!drawnPlayer && it.y > player.y) { drawPlayer(); drawnPlayer = true; }
    if (it.x1 < x0 || it.x0 > x1 || it.y1 < y0 || it.y0 > y1) continue;
    it.draw();
  }
  if (!drawnPlayer) drawPlayer();
  drawMotes(); drawButterflies(dt); drawPins(); drawDrone(); drawClouds(dt);
  if (state === 'play') drawIndicator();
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; time += dt;
  update(dt); render(dt);
  requestAnimationFrame(frame);
}

/* =========================================================================
 * 6. INTERFACE
 * ========================================================================= */
const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
if (isTouch) document.body.classList.add('touch');
const show = el => el.classList.remove('hidden'), hide = el => el.classList.add('hidden');
const elHud = $('#hud'), elHint = $('#hint'), elAction = $('#btn-action');
let hintStage = 0;

function refreshHint() {
  const n = stampCount();
  let msg;
  if (n === 3) msg = '🎉 Passaporte completo! Toque no passaporte para o ver.';
  else if (hintStage === 0) msg = isTouch ? 'Toque no mapa no sítio para onde quer ir. Siga os caminhos!' : 'Clique no mapa no sítio para onde quer ir (ou use as setas). Siga os caminhos!';
  else if (n === 0) msg = 'Visite os 3 locais assinalados com hologramas e entre no círculo luminoso.';
  else msg = `Já tem ${n} selo${n > 1 ? 's' : ''}! Falta${3 - n > 1 ? 'm' : ''} ${3 - n}. Siga a seta colorida.`;
  elHint.textContent = msg;
}
function refreshSlots(freshId) {
  $('#hud-slots').innerHTML = POIS.map(p => `<span class="slot${save.stamps[p.id] ? ' on' : ''}" style="--sc:${p.color}" ${freshId === p.id ? '' : 'data-old'}>${save.stamps[p.id] ? '✔' : p.short}</span>`).join('');
  $('#hud-slots').querySelectorAll('.slot[data-old]').forEach(s => { s.style.animation = 'none'; });
}
function refreshAction() {
  if (state === 'play' && nearPoi) {
    elAction.style.setProperty('--c', nearPoi.color);
    $('#btn-action-label').textContent = save.stamps[nearPoi.id] ? `Rever: ${nearPoi.short}` : `Explorar ${nearPoi.short}`;
    show(elAction);
  } else hide(elAction);
}
let toastTimer = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200); }

/* ---------- Teclado ---------- */
const KEYMAP = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
window.addEventListener('keydown', e => {
  if (e.target && e.target.tagName === 'INPUT') { if (e.key === 'Enter') startGame(); return; }
  const k = KEYMAP[e.code];
  if (k) { keys.add(k); if (state === 'play') e.preventDefault(); }
  if ((e.code === 'Space' || e.code === 'Enter') && state === 'play' && nearPoi) { e.preventDefault(); openModal(nearPoi); }
  if (e.code === 'Escape') { if (state === 'modal') closeModal(); else if (state === 'passport') closePassport(); }
});
window.addEventListener('keyup', e => { const k = KEYMAP[e.code]; if (k) keys.delete(k); });
window.addEventListener('blur', () => { keys.clear(); });

/* ---------- Deslocação por toque ou clique no mapa ---------- */
// Clicar num local (edifício, ruínas ou holograma) leva o personagem até ao círculo de ativação.
const POI_ZONES = { ra: [215, 250, 485, 640], rm: [630, 20, 970, 340], rv: [1170, 220, 1510, 570] };
const toWorld = e => [camX + e.clientX / zoom, camY + e.clientY / zoom];
function poiAt(x, y) {
  for (const p of POIS) {
    const z = POI_ZONES[p.id];
    if ((x > z[0] && x < z[2] && y > z[1] && y < z[3]) || Math.hypot(x - p.pinX, y - p.pinY) < 36) return p;
  }
  return null;
}
function goTo(wx, wy, tap) {
  const p = poiAt(wx, wy);
  if (p) {
    if (tap && nearPoi === p) { openModal(p); return; }
    wx = p.tx; wy = p.ty;
  }
  const np = findPath(player.x, player.y, wx, wy);
  if (!np || !np.length) return;
  const end = np[np.length - 1];
  path = np; stuck = 0;
  marker = tap || !marker ? { x: end[0], y: end[1], t: 0 } : Object.assign(marker, { x: end[0], y: end[1], retried: false });
}
let ptrId = null, ptrLast = 0;
canvas.addEventListener('pointerdown', e => {
  if (state !== 'play' || (e.pointerType === 'mouse' && e.button !== 0)) return;
  e.preventDefault(); Snd.init();
  ptrId = e.pointerId; ptrLast = performance.now();
  try { canvas.setPointerCapture(e.pointerId); } catch (_) { }
  goTo(...toWorld(e), true);
});
canvas.addEventListener('pointermove', e => {
  // manter o dedo/botão premido e arrastar: o destino acompanha o ponteiro
  if (e.pointerId !== ptrId || state !== 'play') return;
  const now = performance.now(); if (now - ptrLast < 140) return; ptrLast = now;
  const [x, y] = toWorld(e); if (!poiAt(x, y)) goTo(x, y, false);
});
const ptrEnd = e => { if (e.pointerId === ptrId) ptrId = null; };
canvas.addEventListener('pointerup', ptrEnd); canvas.addEventListener('pointercancel', ptrEnd);
canvas.addEventListener('contextmenu', e => e.preventDefault());
window.addEventListener('touchstart', () => document.body.classList.add('touch'), { passive: true, once: true });

elAction.addEventListener('click', () => { if (nearPoi && state === 'play') openModal(nearPoi); });
$('#btn-sound').addEventListener('click', () => { save.sound = !save.sound; persist(); syncSound(); Snd.init(); Snd.click(); });
function syncSound() { $('#btn-sound').textContent = save.sound ? '🔊' : '🔇'; }

/* ---------- Início ---------- */
const nameInput = $('#player-name');
nameInput.value = save.name || '';
function syncIntro() {
  const n = stampCount();
  $('#btn-start').textContent = n > 0 ? 'Continuar a viagem' : 'Começar a viagem';
  $('#btn-reset').classList.toggle('hidden', n === 0);
}
function startGame() {
  Snd.init(); Snd.open();
  save.name = nameInput.value.trim().slice(0, 24); persist();
  nameInput.blur();
  hide($('#screen-intro')); show(elHud); document.body.classList.add('playing');
  
  state = 'play'; camInit = true; // a câmara desliza da vista inicial até ao personagem
  refreshSlots(); refreshHint(); refreshAction();
}
$('#btn-start').addEventListener('click', startGame);
$('#btn-reset').addEventListener('click', () => { save.stamps = {}; persist(); syncIntro(); toast('Progresso apagado. Boa viagem!'); });

/* ---------- Janela do ponto de interesse ---------- */
const elModal = $('#modal'), elCard = $('#modal-card');
let current = null, justCompleted = false;
function step(id) { ['m-learn', 'm-quiz', 'm-win'].forEach(s => $('#' + s).classList.toggle('hidden', s !== id)); elCard.scrollTop = 0; }
function openModal(p) {
  current = p; justCompleted = false; state = 'modal';
  keys.clear(); clearPath(); player.moving = false;
  elModal.style.setProperty('--c', p.color); elModal.style.setProperty('--c-ink', p.ink);
  $('#m-badge').textContent = p.short; $('#m-place').textContent = p.place; $('#m-title').textContent = p.tech;
  $('#m-illus').innerHTML = ILLUS[p.id];
  $('#m-intro').textContent = p.intro; $('#m-explain').innerHTML = p.explain; $('#m-example').innerHTML = p.example;
  const done = !!save.stamps[p.id];
  $('#m-to-quiz').classList.toggle('hidden', done); $('#m-done').classList.toggle('hidden', !done);
  step('m-learn'); show(elModal); hide(elAction);
  Snd.open();
  setTimeout(() => (done ? $('#m-close') : $('#m-to-quiz')).focus({ preventScroll: true }), 50);
}
function closeModal() {
  hide(elModal); state = 'play'; current = null;
  
  refreshAction(); refreshHint();
  if (justCompleted && stampCount() === 3) setTimeout(showFinal, 450);
}
function showQuiz() {
  const p = current; Snd.click();
  $('#q-text').textContent = p.question;
  const opts = p.options.map((o, i) => ({ ...o, i })).sort(() => Math.random() - .5);
  const box = $('#q-opts'); box.innerHTML = '';
  opts.forEach((o, idx) => {
    const b = document.createElement('button'); b.className = 'q-opt';
    b.innerHTML = `<span class="q-letter">${'ABC'[idx]}</span><span>${esc(o.t)}</span>`;
    b.addEventListener('click', () => choose(o, b));
    box.appendChild(b);
  });
  hide($('#q-fb')); step('m-quiz');
}
function choose(o, btn) {
  const fb = $('#q-fb');
  if (o.ok) {
    btn.classList.add('correct');
    $('#q-opts').querySelectorAll('.q-opt').forEach(b => { b.disabled = true; });
    fb.className = 'q-fb good'; fb.innerHTML = `<b>✔ Resposta certa!</b>${esc(o.fb)}`;
    show(fb); Snd.correct();
    setTimeout(showWin, 1100);
  } else {
    btn.classList.add('wrong'); btn.disabled = true;
    fb.className = 'q-fb bad'; fb.innerHTML = `<b>✘ Ainda não…</b>${esc(o.fb)} <br><i>Tente novamente!</i>`;
    show(fb); Snd.wrong();
    fb.style.animation = 'none'; void fb.offsetWidth; fb.style.animation = '';
  }
}
function showWin() {
  const p = current; if (!p) return;
  save.stamps[p.id] = today(); persist(); justCompleted = true;
  const n = stampCount();
  $('#win-stamp').innerHTML = stampSVG(p, save.stamps[p.id]);
  const ws = $('#win-stamp'); ws.style.animation = 'none'; void ws.offsetWidth; ws.style.animation = '';
  $('#win-title').textContent = `Selo «${p.tech}» conquistado!`;
  $('#win-text').textContent = n === 3
    ? 'Fantástico! Conquistou os três selos. O seu passaporte digital está completo!'
    : `Já tem ${n} de 3 selos. Continue a viagem e visite ${n === 2 ? 'o último local' : 'os outros locais'} do mapa.`;
  $('#win-continue').textContent = n === 3 ? 'Ver o meu passaporte 🎉' : 'Continuar a viagem';
  step('m-win'); setTimeout(() => Snd.stamp(), 300);
  refreshSlots(p.id); refreshHint();
}
$('#m-to-quiz').addEventListener('click', showQuiz);
$('#q-back').addEventListener('click', () => { Snd.click(); step('m-learn'); });
$('#m-close').addEventListener('click', closeModal);
$('#win-continue').addEventListener('click', closeModal);
elModal.addEventListener('click', e => { if (e.target === elModal) closeModal(); });

/* ---------- Selos e passaporte ---------- */
let uid = 0;
function stampSVG(p, date) {
  const id = 'sp' + (++uid), c = p.ink;
  return `<svg class="stamp-svg" viewBox="0 0 200 200" aria-label="Selo ${esc(p.tech)}">
  <g filter="url(#ink)" fill="none" stroke="${c}">
    <defs><path id="${id}" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"/></defs>
    <circle cx="100" cy="100" r="93" stroke-width="5"/>
    <circle cx="100" cy="100" r="85" stroke-width="2"/>
    <circle cx="100" cy="100" r="56" stroke-width="2.5"/>
    <text fill="${c}" stroke="none" font-family="Trebuchet MS, sans-serif" font-size="12.5" font-weight="900">
      <textPath href="#${id}" textLength="430" lengthAdjust="spacing">PASSAPORTE DIGITAL XR ★ ${esc(p.place.toUpperCase())} ★</textPath>
    </text>
    <g transform="translate(100 88) scale(.95)" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">${STAMP_ICONS[p.id]}</g>
    <text x="100" y="134" fill="${c}" stroke="none" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="24" font-weight="900" letter-spacing="2">${p.short}</text>
    <text x="100" y="150" fill="${c}" stroke="none" text-anchor="middle" font-family="Courier New, monospace" font-size="10" font-weight="700">${esc(date)}</text>
    <path d="M22 100 h8 M170 100 h8" stroke-width="3"/>
  </g></svg>`;
}
function mrz(name) {
  const clean = (name || 'VIAJANTE XR').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z ]/g, '').trim().replace(/\s+/g, '<');
  const l1 = (`P<XRPT${clean}<<PATRIMONIO<CULTURAL` + '<'.repeat(44)).slice(0, 44);
  const l2 = (`RA${save.stamps.ra ? 1 : 0}RV${save.stamps.rv ? 1 : 0}RM${save.stamps.rm ? 1 : 0}<<IMERSIVO<<TURISMO<CULTURAL` + '<'.repeat(44)).slice(0, 44);
  return esc(l1) + '<br>' + esc(l2);
}
function passportHTML(freshAll) {
  const rot = { ra: '-9deg', rv: '6deg', rm: '-4deg' };
  return `<div class="passport">
    <div class="pp-head">
      <svg class="pp-emblem" viewBox="0 0 60 60"><circle cx="30" cy="30" r="22" fill="none" stroke="#f6c445" stroke-width="3.5"/><path d="M8 30h44M30 8c-9 11-9 33 0 44M30 8c9 11 9 33 0 44" stroke="#f6c445" stroke-width="2.5" fill="none"/></svg>
      <div><div class="pp-title">PASSAPORTE DIGITAL XR</div><div class="pp-sub">Uma viagem pelo património cultural</div></div>
    </div>
    <div class="pp-body">
      <div class="pp-holder">
        <div><span>Titular</span><b>${esc(save.name || 'Viajante XR')}</b></div>
        <div><span>Selos</span><b>${stampCount()} / 3</b></div>
      </div>
      <div class="pp-stamps">
        ${POIS.map(p => {
          const d = save.stamps[p.id];
          return `<div class="pp-slot${d ? ' on' : ''}${d && freshAll ? ' fresh' : ''}" style="--rot:${rot[p.id]}">
            <div class="pp-circle">${d ? stampSVG(p, d) : '?'}</div>
            <div class="pp-label">${p.tech}<small>${p.place}</small></div></div>`;
        }).join('')}
      </div>
      <div class="pp-mrz">${mrz(save.name)}</div>
    </div></div>`;
}
const elPass = $('#screen-passport');
$('#hud-passport').addEventListener('click', () => {
  if (state !== 'play') return;
  Snd.click(); state = 'passport'; $('#passport-view').innerHTML = passportHTML(false);
  show(elPass); hide(elAction);
});
function closePassport() {
  hide(elPass); state = 'play'; refreshAction();
  if (stampCount() === 3) setTimeout(showFinal, 200);
}
$('#pass-close').addEventListener('click', closePassport);
elPass.addEventListener('click', e => { if (e.target === elPass) closePassport(); });

/* ---------- Final ---------- */
const elFinal = $('#screen-final');
function showFinal() {
  if (state === 'final') return;
  state = 'final'; hide(elAction);
  $('#final-title').textContent = save.name ? `Parabéns, ${save.name}!` : 'Parabéns, viajante!';
  $('#final-passport').innerHTML = passportHTML(true);
  show(elFinal); elFinal.querySelector('.final-card').scrollTop = 0;
  Snd.fanfare(); startConfetti();
}
$('#final-replay').addEventListener('click', () => {
  save.stamps = {}; persist(); stopConfetti(); hide(elFinal);
  player.x = 800; player.y = 1010; player.dir = 'up'; nearPoi = null; clearPath(); hintStage = 1;
  state = 'play'; 
  refreshSlots(); refreshHint(); refreshAction(); toast('Nova viagem! Boa sorte 🍀');
});
$('#final-explore').addEventListener('click', () => {
  stopConfetti(); hide(elFinal); state = 'play';
  refreshAction();
});

const cf = $('#confetti'), cfx = cf.getContext('2d');
let confetti = [], cfOn = false, cfLast = 0;
function startConfetti() {
  cf.width = vw * dpr; cf.height = vh * dpr;
  const cols = ['#12b5d6', '#8b5cf6', '#10b981', '#f6c445', '#ef6a3a', '#ff8fb1'];
  confetti = Array.from({ length: 160 }, () => ({ x: Math.random() * vw, y: -20 - Math.random() * vh, vx: (Math.random() - .5) * 60, vy: 80 + Math.random() * 140, r: Math.random() * TAU, vr: (Math.random() - .5) * 8, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
  cfOn = true; cfLast = performance.now(); requestAnimationFrame(confettiFrame);
}
function stopConfetti() { cfOn = false; cfx.clearRect(0, 0, cf.width, cf.height); }
function confettiFrame(now) {
  if (!cfOn) return;
  const dt = Math.min(.05, (now - cfLast) / 1000); cfLast = now;
  cfx.setTransform(dpr, 0, 0, dpr, 0, 0); cfx.clearRect(0, 0, vw, vh);
  for (const c of confetti) {
    c.x += c.vx * dt + Math.sin(now / 400 + c.r) * .6; c.y += c.vy * dt; c.r += c.vr * dt;
    if (c.y > vh + 20) { c.y = -20; c.x = Math.random() * vw; }
    cfx.save(); cfx.translate(c.x, c.y); cfx.rotate(c.r); cfx.fillStyle = c.c; cfx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.r * 2))); cfx.restore();
  }
  requestAnimationFrame(confettiFrame);
}

/* =========================================================================
 * 7. ARRANQUE
 * ========================================================================= */
window.addEventListener('resize', () => { resize(); if (cfOn) { cf.width = vw * dpr; cf.height = vh * dpr; } });
document.addEventListener('visibilitychange', () => { if (document.hidden) keys.clear(); last = performance.now(); });
buildWorld();
buildNav();
syncSound(); syncIntro(); refreshSlots();
requestAnimationFrame(t => { last = t; frame(t); });

// Para testes automáticos
window.__pdxr = { POIS, player, goTo, get path() { return path; }, get state() { return state; } };
})();
