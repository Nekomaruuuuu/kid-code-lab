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
      { key: 'web', num: 1, steps: 15, cat: 'web', live: true, title: 'Web Development', logo: 'logo/web-bunny-logo.png', fallback: 'logo/web-bunny-logo.png', desc: 'Build the animated <strong>Pocket Click Store</strong> website from scratch using pure HTML5 and CSS3.', pills: ['HTML5', 'CSS3'], badgeLabel: '5 Bunny', time: '3 Hrs' },
      { key: 'portfolio', num: 2, steps: 15, cat: 'web', live: false, title: 'My Portfolio & GitHub', logo: 'logo/portfolio-bunny-logo.png', fallback: 'logo/web-bunny-logo.png', desc: 'Build your personal creator website and deploy it live online using <strong>GitHub Pages</strong>.', pills: ['Git', 'Pages'], badgeLabel: '5 Star', time: '2 Hrs' },
      { key: 'js', num: 3, steps: 15, cat: 'web', live: false, title: 'JavaScript Programming', logo: 'logo/java-cat-logo.png', fallback: 'logo/java-cat-logo.png', desc: 'Program click counters, sound effects, scoreboards, and interactive mini-games in pure <strong>JS</strong>.', pills: ['JS ES6', 'APIs'], badgeLabel: '5 Cat', time: '4 Hrs' }
    ]
  },
  {
    stageTitle: 'Stage 2: Design — Python, SQL, Roblox & Cybersecurity',
    stageIcon: 'logo/python-forg-logo.png',
    tracks: [
      { key: 'roblox', num: 4, steps: 15, cat: 'games', live: false, title: 'Roblox Studio (Luau)', logo: 'logo/roblox-fox-logo.png', fallback: 'logo/java-cat-logo.png', desc: 'Code 3D obby worlds in <strong>Roblox Studio</strong> with lava blocks, speed pads, and coin leaderboards.', pills: ['Luau', '3D'], badgeLabel: '5 Fox', time: '5 Hrs' },
      { key: 'python', num: 5, steps: 15, cat: 'data', live: false, title: 'Python Programming', logo: 'logo/python-forg-logo.png', fallback: 'logo/python-forg-logo.png', desc: 'Master clean <strong>Python 3</strong> variables, loops, functions, and build a virtual bunny pet simulator.', pills: ['Python 3', 'Logic'], badgeLabel: '5 Frog', time: '4 Hrs' },
      { key: 'sql', num: 6, steps: 15, cat: 'data', live: false, title: 'SQL Databases', logo: 'logo/sql-bear-logo.png', fallback: 'logo/sql-bear-logo.png', desc: 'Create tables, insert player scores, filter with <code>SELECT</code>, and build real game leaderboards.', pills: ['SQL', 'SQLite'], badgeLabel: '5 Bear', time: '3 Hrs' },
      { key: 'cyber', num: 7, steps: 15, cat: 'data', live: false, title: 'Cybersecurity Lab', logo: 'logo/cyber-owl-logo.png', fallback: 'logo/sql-bear-logo.png', desc: 'Crack secret ciphers, check password strength, and patch vulnerable web forms against hackers.', pills: ['Ciphers', 'Safety'], badgeLabel: '5 Owl', time: '3 Hrs' }
    ]
  },
  {
    stageTitle: 'Stage 3: Invent — Arduino Robotics, Unity (C#) & AI',
    stageIcon: 'logo/arduino-dog-logo.png',
    tracks: [
      { key: 'arduino', num: 8, steps: 15, cat: 'hardware', live: false, title: 'Arduino & Robotics', logo: 'logo/arduino-dog-logo.png', fallback: 'logo/arduino-dog-logo.png', desc: 'Program real LEDs, buzzers, ultrasonic sensors, and servo motors using <strong>Arduino C++</strong> sketches.', pills: ['C++', 'Uno'], badgeLabel: '5 Dog', time: '4 Hrs' },
      { key: 'unity', num: 9, steps: 15, cat: 'games', live: false, title: 'Unity 3D Game Studio', logo: 'logo/unity-dragon-logo.png', fallback: 'logo/arduino-dog-logo.png', desc: 'Build 3D platformers in <strong>Unity</strong> using <strong>C#</strong>—program player physics, enemy AI, and win screens.', pills: ['C#', 'Unity'], badgeLabel: '5 Dragon', time: '8 Hrs' },
      { key: 'ai', num: 10, steps: 15, cat: 'hardware', live: false, title: 'AI Builder Lab', logo: 'logo/ai-bear-logo.png', fallback: 'logo/ai-bear-logo.png', desc: 'Train pattern classifiers, design safe prompt rules, and build a smart study helper with <strong>AI</strong>.', pills: ['AI', 'Prompts'], badgeLabel: '5 AI Bear', time: '4 Hrs' }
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
  { x1: 9.0,  y1: 38, x2: 14.5, y2: 60, track: 'web',       count: 4, labels: { 1: 'HTML Skeleton' } },
  { x1: 21.5, y1: 66, x2: 26.0, y2: 52, track: 'portfolio', count: 4, labels: { 2: 'GitHub Live' } },
  { x1: 31.5, y1: 50, x2: 36.5, y2: 66, track: 'js',        count: 4, labels: { 2: 'Click Counter' } },
  { x1: 42.0, y1: 66, x2: 46.5, y2: 36, track: 'roblox',    count: 5, labels: { 2: 'Obby World' } },
  { x1: 52.0, y1: 34, x2: 57.0, y2: 58, track: 'python',    count: 4, labels: { 2: 'Bunny Pet' } },
  { x1: 63.0, y1: 58, x2: 67.5, y2: 38, track: 'sql',       count: 4, labels: { 2: 'Leaderboard' } },
  { x1: 73.0, y1: 38, x2: 77.5, y2: 62, track: 'cyber',     count: 4, labels: { 2: 'Cipher Key' } },
  { x1: 83.0, y1: 62, x2: 88.0, y2: 38, track: 'arduino',   count: 4, labels: { 2: 'LED Radar' } },
{ x1: 91.2, y1: 38, x2: 91.8, y2: 57, track: 'unity',     count: 3, labels: { 1: '3D Hero & AI' } }
];
function renderBunnyFootsteps() {
const layer = document.getElementById('footstepsLayer');
if (!layer) return;
let saved = {};
try { saved = JSON.parse(localStorage.getItem('techbunny_badges') || '{}'); } catch (e) {}
layer.innerHTML = '';
const ns = 'w3.org';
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
const side = (i % 2 === 0 ? 1 : -1) * 1.15;
const px = (seg.x1 + dx * t + nx * side).toFixed(2);
const py = (seg.y1 + dy * t + ny * side * 1.7).toFixed(2);
const rot = (angle + (i % 2 === 0 ? 8 : -8)).toFixed(0);
const reqStars = Math.ceil(((i + 1) / seg.count) * 5);
const lit = earned >= reqStars;
const stepEl = document.createElement('div');
stepEl.className = 'paw-step' + (lit ? ' is-lit' : '');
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
const pill = document.createElement('span');
pill.className = 'paw-pill';
pill.textContent = seg.labels[i];
stepEl.appendChild(pill);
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
const div = document.createElement('div');
div.className = 'stage-divider';
div.innerHTML = ' ' + stage.stageTitle + '';
container.appendChild(div);
const grid = document.createElement('div');
grid.className = 'tracks-grid';
stage.tracks.forEach(t => {
const unlocked = isTrackUnlocked(t.key, saved);
const card = document.createElement('article');
card.className = 'track-card' + (unlocked ? ' is-live' : '');
card.id = 'track-' + t.key;
card.dataset.category = t.cat;
const pills = t.pills.map(p => '' + p + '').join('');
const actionBtn = unlocked
? 'Start ▶'
: 'Locked';
card.innerHTML =
'' +
'' +
'' + (unlocked ? 'LIVE' : 'LOCKED') + 'Track ' + t.num + ' • ' + t.steps + ' Projects' +
'' + t.title + '' +
'' + t.desc + '' +
'' +
'' +
'' +
'Type of Coding' + pills + '' +
'Badge' + t.badgeLabel + '' +
'Time' + t.time + '' +
'' +
'' + actionBtn + 'View Lesson';
grid.appendChild(card);
});
container.appendChild(grid);
});
document.querySelectorAll('.badge-strip[data-track]').forEach(strip => {
const k = strip.dataset.track;
const earned = saved[k] || 0;
(TRACK_BADGES[k] || []).forEach((src, i) => {
const slot = document.createElement('div');
slot.className = 'badge-slot' + (i < earned ? ' unlocked' : '');
const img = document.createElement('img');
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
const slot = document.createElement('div');
slot.className = 'badge-slot unlocked';
const img = document.createElement('img');
img.src = src;
img.onerror = () => { slot.classList.add('placeholder'); slot.textContent = (i + 1) + '★'; };
slot.appendChild(img);
row.appendChild(slot);
});
const list = document.getElementById('modalUnits');
list.innerHTML = '';
d.units.forEach(u => { const li = document.createElement('li'); li.textContent = u; list.appendChild(li); });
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
