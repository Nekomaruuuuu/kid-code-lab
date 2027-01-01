const TRACK_BADGES = {
  web: ['badges/web-bunny-1.png', 'badges/web-bunny-2.png', 'badges/web-bunny-3.png', 'badges/web-bunny-4.png', 'badges/web-bunny-5.png'],
  portfolio: ['badges/portfolio-bunny-1.png', 'badges/portfolio-bunny-2.png', 'badges/portfolio-bunny-3.png', 'badges/portfolio-bunny-4.png', 'badges/portfolio-bunny-5.png'],
  js: ['badges/java-cat-1.png', 'badges/java-cat-2.png', 'badges/java-cat-3.png', 'badges/java-cat-4.png', 'badges/java-cat-5.png'],
  roblox: ['badges/roblox-fox-1.png', 'badges/roblox-fox-2.png', 'badges/roblox-fox-3.png', 'badges/roblox-fox-4.png', 'badges/roblox-fox-5.png'],
  python: ['badges/python-frog-1.png', 'badges/python-forg-2.png', 'badges/python-frog-3.png', 'badges/python-frog-4.png', 'badges/python-frog-5.png'],
  sql: ['badges/sql-bear-1.png', 'badges/sql-bear-2.png', 'badges/sql-bear-3.png', 'badges/sql-bear-4.png', 'badges/sql-bear-5.png'],
  cyber: ['badges/cyber-owl-1.png', 'badges/cyber-owl-2.png', 'badges/cyber-owl-3.png', 'badges/cyber-owl-4.png', 'badges/cyber-owl-5.png'],
  arduino: ['badges/arduino-dog-1.png', 'badges/arduino-dog-2.png', 'badges/arduino-dog-3.png', 'badges/arduino-dog-4.png', 'badges/arduino-dog-5.png'],
  unity: ['badges/unity-dragon-1.png', 'badges/unity-dragon-2.png', 'badges/unity-dragon-3.png', 'badges/unity-dragon-4.png', 'badges/unity-dragon-5.png'],
  ai: ['badges/ai-bear-1.png', 'badges/ai-bear-2.png', 'badges/ai-bear-3.png', 'badges/ai-bear-4.png', 'badges/ai-bear-5.png']
};

const TRACK_ORDER = ['web', 'portfolio', 'js', 'roblox', 'python', 'sql', 'cyber', 'arduino', 'unity', 'ai'];

function isTrackUnlocked(trackKey, saved) {
  if (trackKey === 'web') return true;
  if ((saved[trackKey] || 0) > 0) return true;
  const idx = TRACK_ORDER.indexOf(trackKey);
  if (idx > 0) {
    const prevTrack = TRACK_ORDER[idx - 1];
    return (saved[prevTrack] || 0) >= 5;
  }
  return false;
}

const STAGES_AND_TRACKS = [
  {
    stageTitle: 'Stage 1: Explore — Web, Portfolio & JavaScript',
    stageIcon: 'logo/web-bunny-logo.png',
    tracks: [
      { key: 'web', num: 1, steps: 15, cat: 'web', live: true, title: 'Web Development', logo: 'logo/web-bunny-logo.png', fallback: 'logo/web-bunny-logo.png', desc: 'Build the animated Pocket Click Store website from scratch using pure HTML5 and CSS3.', pills: ['HTML5', 'CSS3'], badgeLabel: '5 Bunny', time: '3 Hrs' },
      { key: 'portfolio', num: 2, steps: 15, cat: 'web', live: false, title: 'My Portfolio & GitHub', logo: 'logo/portfolio-bunny-logo.png', fallback: 'logo/web-bunny-logo.png', desc: 'Build your personal creator website and deploy it live online using GitHub Pages.', pills: ['Git', 'Pages'], badgeLabel: '5 Star', time: '2 Hrs' },
      { key: 'js', num: 3, steps: 15, cat: 'web', live: false, title: 'JavaScript Programming', logo: 'logo/java-cat-logo.png', fallback: 'logo/java-cat-logo.png', desc: 'Program click counters, sound effects, scoreboards, and interactive mini-games in pure JS.', pills: ['JS ES6', 'APIs'], badgeLabel: '5 Cat', time: '4 Hrs' }
    ]
  },
  {
    stageTitle: 'Stage 2: Design — Python, SQL, Roblox & Cybersecurity',
    stageIcon: 'logo/python-forg-logo.png',
    tracks: [
      { key: 'roblox', num: 4, steps: 15, cat: 'games', live: false, title: 'Roblox Studio (Luau)', logo: 'logo/roblox-fox-logo.png', fallback: 'logo/java-cat-logo.png', desc: 'Code 3D obby worlds in Roblox Studio with lava blocks, speed pads, and coin leaderboards.', pills: ['Luau', '3D'], badgeLabel: '5 Fox', time: '5 Hrs' },
      { key: 'python', num: 5, steps: 15, cat: 'data', live: false, title: 'Python Programming', logo: 'logo/python-forg-logo.png', fallback: 'logo/python-forg-logo.png', desc: 'Master clean Python 3 variables, loops, functions, and build a virtual bunny pet simulator.', pills: ['Python 3', 'Logic'], badgeLabel: '5 Frog', time: '4 Hrs' },
      { key: 'sql', num: 6, steps: 15, cat: 'data', live: false, title: 'SQL Databases', logo: 'logo/sql-bear-logo.png', fallback: 'logo/sql-bear-logo.png', desc: 'Create tables, insert player scores, filter with SELECT, and build real game leaderboards.', pills: ['SQL', 'SQLite'], badgeLabel: '5 Bear', time: '3 Hrs' },
      { key: 'cyber', num: 7, steps: 15, cat: 'data', live: false, title: 'Cybersecurity Lab', logo: 'logo/cyber-owl-logo.png', fallback: 'logo/sql-bear-logo.png', desc: 'Crack secret ciphers, check password strength, and patch vulnerable web forms against hackers.', pills: ['Ciphers', 'Safety'], badgeLabel: '5 Owl', time: '3 Hrs' }
    ]
  },
  {
    stageTitle: 'Stage 3: Invent — Arduino Robotics, Unity (C#) & AI',
    stageIcon: 'logo/arduino-dog-logo.png',
    tracks: [
      { key: 'arduino', num: 8, steps: 15, cat: 'hardware', live: false, title: 'Arduino & Robotics', logo: 'logo/arduino-dog-logo.png', fallback: 'logo/arduino-dog-logo.png', desc: 'Program real LEDs, buzzers, ultrasonic sensors, and servo motors using Arduino C++ sketches.', pills: ['C++', 'Uno'], badgeLabel: '5 Dog', time: '4 Hrs' },
      { key: 'unity', num: 9, steps: 15, cat: 'games', live: false, title: 'Unity 3D Game Studio', logo: 'logo/unity-dragon-logo.png', fallback: 'logo/arduino-dog-logo.png', desc: 'Build 3D platformers in Unity using C#—program player physics, enemy AI, and win screens.', pills: ['C#', 'Unity'], badgeLabel: '5 Dragon', time: '8 Hrs' },
      { key: 'ai', num: 10, steps: 15, cat: 'hardware', live: false, title: 'AI Builder Lab', logo: 'logo/ai-bear-logo.png', fallback: 'logo/ai-bear-logo.png', desc: 'Train pattern classifiers, design safe prompt rules, and build a smart study helper with AI.', pills: ['AI', 'Prompts'], badgeLabel: '5 AI Bear', time: '4 Hrs' }
    ]
  }
];

const SYLLABUS_DATA = {
  web: { badge: 'LIVE NOW • 3 LEVELS', title: 'Web Development: HTML5 & CSS3', desc: '15 bite-sized projects across Basic, Intermediate & Advanced:', live: true, units: ['Level 1 (Basic): 5 Seedling Explorer Projects (1★–2★)', 'Level 2 (Intermediate): 5 Pastel Crafter Projects (3★–4★)', 'Level 3 (Advanced): 5 Master Builder Store Projects (5★)'] },
  portfolio: { badge: 'UNLOCKS AT 5★ WEB', title: 'My Developer Portfolio & GitHub', desc: 'Build and host your personal website on GitHub Pages:', live: false, units: ['Level 1 (Basic): Creator Bio Card & Custom Theme', 'Level 2 (Intermediate): Interactive Project Showcase Grid', 'Level 3 (Advanced): Publishing Live with Git & GitHub Pages'] },
  js: { badge: 'LOCKED • 3 LEVELS', title: 'JavaScript: Interactive Web & Games', desc: 'Learn pure JavaScript programming logic and events:', live: false, units: ['Level 1 (Basic): Variables, Buttons & Click Counters', 'Level 2 (Intermediate): Sound FX & Scoreboards', 'Level 3 (Advanced): Bunny Reaction Mini-Game'] },
  roblox: { badge: 'LOCKED • 3 LEVELS', title: 'Roblox Studio: 3D Worlds (Luau)', desc: 'Write clean Luau scripts for real 3D Roblox games:', live: false, units: ['Level 1 (Basic): Studio Parts & First Script', 'Level 2 (Intermediate): Lava Blocks & Speed Pads', 'Level 3 (Advanced): Checkpoints & Coin Leaderstats'] },
  python: { badge: 'LOCKED • 3 LEVELS', title: 'Python Programming: Logic & Pet Lab', desc: 'Focus 100% on clean Python 3 syntax and problem solving:', live: false, units: ['Level 1 (Basic): Print, Variables & User Input', 'Level 2 (Intermediate): Decisions, Loops & Lists', 'Level 3 (Advanced): Virtual Bunny Pet Simulator'] },
  sql: { badge: 'LOCKED • 3 LEVELS', title: 'SQL Databases: Data & Leaderboards', desc: 'Learn how real apps store, filter, and sort data:', live: false, units: ['Level 1 (Basic): CREATE TABLE & INSERT Player Rows', 'Level 2 (Intermediate): SELECT, WHERE & ORDER BY', 'Level 3 (Advanced): JOIN Tables for a Game Leaderboard'] },
  cyber: { badge: 'LOCKED • 3 LEVELS', title: 'Cybersecurity: Ciphers & Bug Defense', desc: 'Think like a digital defender and patch real bugs:', live: false, units: ['Level 1 (Basic): Caesar Ciphers & Secret Keys', 'Level 2 (Intermediate): Password Strength & Hashing', 'Level 3 (Advanced): Patching XSS & SQL Flaws'] },
  arduino: { badge: 'LOCKED • 3 LEVELS', title: 'Arduino & Robotics (C++ Hardware)', desc: 'Wire sensors, LEDs, and motors with Arduino C++:', live: false, units: ['Level 1 (Basic): Blinking LEDs & Buzzer Melodies', 'Level 2 (Intermediate): Ultrasonic Distance Radar', 'Level 3 (Advanced): Servo Motor Smart Gate'] },
  unity: { badge: 'LOCKED • 3 LEVELS', title: 'Unity 3D Game Studio (C# Pro)', desc: 'Build a complete 3D platformer game in C#:', live: false, units: ['Level 1 (Basic): 3D Scene & Player Movement', 'Level 2 (Intermediate): Jumping, Coins & Score UI', 'Level 3 (Advanced): Enemy AI & Win Screen'] },
  ai: { badge: 'LOCKED • 3 LEVELS', title: 'AI Builder Lab: Smart Study Helper', desc: 'Train pattern classifiers and build safe AI tools:', live: false, units: ['Level 1 (Basic): Training Data & Pattern Recognition', 'Level 2 (Intermediate): Study Helper Classifier', 'Level 3 (Advanced): Prompt Rules & Fact-Check Guardrails'] }
};

const PAW_SEGMENTS = [
  /* TOP ROW: LEFT -> RIGHT */
  { x1: 15.0, y1: 23, x2: 25.0, y2: 23, track: 'web',       count: 4, labels: { 1: 'HTML Skeleton' } },
  { x1: 35.0, y1: 23, x2: 45.0, y2: 23, track: 'portfolio', count: 4, labels: { 1: 'GitHub Live' } },
  { x1: 55.0, y1: 23, x2: 65.0, y2: 23, track: 'js',        count: 4, labels: { 1: 'Click Counter' } },
  { x1: 75.0, y1: 23, x2: 85.0, y2: 23, track: 'roblox',    count: 4, labels: { 1: 'Obby World' } },

  /* RIGHT U-TURN CURVE: PYTHON (TOP RIGHT) -> SQL (BOTTOM RIGHT) */
  { x1: 91.5, y1: 38, x2: 91.5, y2: 60, track: 'python',    count: 4, labels: { 1: 'Bunny Pet' } },

  /* BOTTOM ROW: RIGHT -> LEFT */
  { x1: 85.0, y1: 75, x2: 75.0, y2: 75, track: 'sql',       count: 4, labels: { 1: 'Leaderboard' } },
  { x1: 65.0, y1: 75, x2: 55.0, y2: 75, track: 'cyber',     count: 4, labels: { 1: 'Cipher Key' } },
  { x1: 45.0, y1: 75, x2: 35.0, y2: 75, track: 'arduino',   count: 4, labels: { 1: 'LED Radar' } },
  { x1: 25.0, y1: 75, x2: 15.0, y2: 75, track: 'unity',     count: 4, labels: { 1: '3D Hero & AI' } }
];

function renderBunnyFootsteps() {
  const layer = document.getElementById('footstepsLayer');
  if (!layer) return;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('techbunny_badges') || '{}'); } catch (e) {}

  layer.innerHTML = '';
  const ns = ['http:/', '/www.w3.org/2000/svg'].join('');

  PAW_SEGMENTS.forEach(seg => {
    const dx = seg.x2 - seg.x1;
    const dy = seg.y2 - seg.y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    const earned = saved[seg.track] || 0;

    for (let i = 0; i < seg.count; i++) {
      const t = seg.count === 1 ? 0.5 : i / (seg.count - 1);
      const side = (i % 2 === 0 ? 1 : -1) * 1.1;
      const px = (seg.x1 + dx * t + nx * side).toFixed(2);
      const py = (seg.y1 + dy * t + ny * side * 1.6).toFixed(2);
      const rot = (angle + (i % 2 === 0 ? 8 : -8)).toFixed(0);
      const reqStars = Math.ceil(((i + 1) / seg.count) * 5);
      const lit = earned >= reqStars;

      const stepEl = makeEl('div', 'paw-step' + (lit ? ' is-lit' : ''));
      stepEl.style.left = px + '%';
      stepEl.style.top = py + '%';

      const rotWrap = document.createElement('div');
      rotWrap.style.transform = 'rotate(' + rot + 'deg)';

      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'paw-icon');
      svg.setAttribute('viewBox', '0 0 32 32');
      svg.setAttribute('fill', 'currentColor');

      [
        ['ellipse', { cx: '16', cy: '21', rx: '6.5', ry: '5.5' }],
        ['circle', { cx: '8.5', cy: '13.5', r: '2.4' }],
        ['circle', { cx: '13.5', cy: '9.5', r: '2.6' }],
        ['circle', { cx: '18.5', cy: '9.5', r: '2.6' }],
        ['circle', { cx: '23.5', cy: '13.5', r: '2.4' }]
      ].forEach(([tag, attrs]) => {
        const el = document.createElementNS(ns, tag);
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
        svg.appendChild(el);
      });

      rotWrap.appendChild(svg);
      stepEl.appendChild(rotWrap);

      if (seg.labels && seg.labels[i]) {
        stepEl.appendChild(makeEl('span', 'paw-pill', seg.labels[i]));
      }

      layer.appendChild(stepEl);
    }
  });
}

function buildCatalog() {
const container = document.getElementById('catalogContainer');
if (!container) return;
let saved = {};
try { saved = JSON.parse(localStorage.getItem('techbunny_badges') || '{}'); } catch (e) {}
container.innerHTML = '';
STAGES_AND_TRACKS.forEach(stage => {
const div = makeEl('div', 'stage-divider');
const pill = makeEl('span', 'stage-pill');
const sIcon = makeEl('img', 'stage-icon');
sIcon.src = stage.stageIcon;
sIcon.alt = '';
pill.appendChild(sIcon);
pill.appendChild(document.createTextNode(' ' + stage.stageTitle));
div.appendChild(pill);
container.appendChild(div);
const grid = makeEl('div', 'tracks-grid');
stage.tracks.forEach(t => {
const unlocked = isTrackUnlocked(t.key, saved);
const card = makeEl('article', 'track-card' + (unlocked ? ' is-live' : ''));
card.id = 'track-' + t.key;
card.dataset.category = t.cat;
const crest = makeEl('div', 'card-top-crest');
const crestImg = makeEl('img');
crestImg.src = t.logo;
crestImg.alt = t.title;
crestImg.onerror = () => { crestImg.src = t.fallback; };
crest.appendChild(crestImg);
const body = makeEl('div', 'card-body');
const statusRow = makeEl('div', 'card-status-row');
statusRow.appendChild(makeEl('span', 'track-badge ' + (unlocked ? 'live' : 'soon'), unlocked ? 'LIVE' : 'LOCKED'));
statusRow.appendChild(makeEl('span', 'level-tag', 'Track ' + t.num + ' • ' + t.steps + ' Projects'));
const title = makeEl('h3', '', t.title);
const desc = makeEl('p', '', t.desc);
const strip = makeEl('div', 'badge-strip');
strip.dataset.track = t.key;
body.append(statusRow, title, desc, strip);
const infoBand = makeEl('div', 'card-info-band');
const col1 = makeEl('div', 'info-col');
col1.appendChild(makeEl('span', 'info-label', 'Type of Coding'));
const pillsWrap = makeEl('div', 'info-pills');
t.pills.forEach(p => pillsWrap.appendChild(makeEl('span', 'info-pill', p)));
col1.appendChild(pillsWrap);
const col2 = makeEl('div', 'info-col');
col2.appendChild(makeEl('span', 'info-label', 'Badge'));
const bWrap = makeEl('div', 'info-pills');
bWrap.appendChild(makeEl('span', 'info-pill', t.badgeLabel));
col2.appendChild(bWrap);
const col3 = makeEl('div', 'info-col');
col3.appendChild(makeEl('span', 'info-label', 'Time'));
const tWrap = makeEl('div', 'info-pills');
tWrap.appendChild(makeEl('span', 'info-pill', t.time));
col3.appendChild(tWrap);
infoBand.append(col1, col2, col3);
const actions = makeEl('div', 'card-bottom-actions');
if (unlocked) {
const startLink = makeEl('a', 'card-btn primary', 'Start ▶');
startLink.href = 'track.html?track=' + t.key;
actions.appendChild(startLink);
} else {
const lockBtn = makeEl('button', 'card-btn primary', 'Locked');
lockBtn.type = 'button';
lockBtn.dataset.syllabus = t.key;
actions.appendChild(lockBtn);
}
const viewBtn = makeEl('button', 'card-btn secondary', 'View Lesson');
viewBtn.type = 'button';
viewBtn.dataset.syllabus = t.key;
actions.appendChild(viewBtn);
card.append(crest, body, infoBand, actions);
grid.appendChild(card);
});
container.appendChild(grid);
});
document.querySelectorAll('.badge-strip[data-track]').forEach(strip => {
const k = strip.dataset.track;
const earned = saved[k] || 0;
(TRACK_BADGES[k] || []).forEach((src, i) => {
const slot = makeEl('div', 'badge-slot' + (i < earned ? ' unlocked' : ''));
const img = makeEl('img');
img.src = src;
img.alt = 'Star ' + (i + 1);
img.onerror = () => { slot.classList.add('placeholder'); slot.textContent = (i + 1) + '★'; };
slot.appendChild(img);
strip.appendChild(slot);
});
});
document.querySelectorAll('.map-node[data-map-track]').forEach(node => {
const k = node.dataset.mapTrack;
const btn = node.querySelector('.node-pill-btn');
const ok = isTrackUnlocked(k, saved);
node.classList.toggle('is-locked', !ok);
if (btn) btn.textContent = ok ? 'View Lesson' : 'Locked';
});
}
renderBunnyFootsteps();
buildCatalog();
document.querySelectorAll('.filter-btn').forEach(btn => {
btn.addEventListener('click', () => {
document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
const f = btn.dataset.filter;
document.querySelectorAll('.track-card').forEach(c => { c.style.display = (f === 'all' || c.dataset.category === f) ? 'flex' : 'none'; });
document.querySelectorAll('.stage-divider').forEach(d => { d.style.display = f === 'all' ? 'flex' : 'none'; });
});
});
document.querySelectorAll('.interest-pill').forEach(pill => {
pill.addEventListener('click', () => {
document.querySelectorAll('.interest-pill').forEach(p => p.classList.remove('active'));
pill.classList.add('active');
const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
if (allBtn) allBtn.click();
document.querySelectorAll('.track-card').forEach(c => c.classList.remove('recommended-glow'));
const target = document.getElementById(pill.dataset.recommend);
if (target) {
target.classList.add('recommended-glow');
document.getElementById('finderResultTitle').textContent = 'Best Match: ' + target.querySelector('h3').textContent;
document.getElementById('finderResultText').textContent = 'We highlighted your matched single-topic track below!';
document.getElementById('finderResult').classList.add('show');
target.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
});
});
const modal = document.getElementById('syllabusModal');
document.addEventListener('click', e => {
const btn = e.target.closest('[data-syllabus]');
if (!btn) return;
const k = btn.dataset.syllabus;
const d = SYLLABUS_DATA[k];
if (!d) return;
document.getElementById('modalBadge').textContent = d.badge;
document.getElementById('modalTitle').textContent = d.title;
document.getElementById('modalDesc').textContent = d.desc;
const row = document.getElementById('modalBadgeRow');
row.innerHTML = '';
(TRACK_BADGES[k] || []).forEach((src, i) => {
const slot = makeEl('div', 'badge-slot unlocked');
const img = makeEl('img');
img.src = src;
img.onerror = () => { slot.classList.add('placeholder'); slot.textContent = (i + 1) + '★'; };
slot.appendChild(img);
row.appendChild(slot);
});
const list = document.getElementById('modalUnits');
list.innerHTML = '';
d.units.forEach(u => list.appendChild(makeEl('li', '', u)));
const actionLink = document.getElementById('modalActionBtn');
actionLink.href = d.live ? 'track.html?track=' + k : 'track.html?track=web';
actionLink.textContent = d.live ? 'Open 3-Level Pathway ▶' : 'Start Track 1: Web Dev First ▶';
modal.classList.add('show');
});
['closeModalBtn', 'closeModalBtn2'].forEach(id => {
const el = document.getElementById(id);
if (el) el.addEventListener('click', () => modal.classList.remove('show'));
});
modal.addEventListener('click', e => {
if (e.target === modal) modal.classList.remove('show');
});
