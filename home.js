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

const STAGES_AND_TRACKS = [
  {
    stageTitle: 'Stage 1: Explore — Web, Portfolio & JavaScript',
    stageIcon: 'logo/web-bunny-logo.png',
    tracks: [
      { key: 'web', num: 1, steps: 34, cat: 'web', live: true, title: 'Web Development', logo: 'logo/web-bunny-logo.png', fallback: 'logo/web-bunny-logo.png', desc: 'Build the animated <strong>Pocket Click Store</strong> website from scratch using pure HTML5 and CSS3.', pills: ['HTML5', 'CSS3'], badgeLabel: '5 Bunny', time: '3 Hrs' },
      { key: 'portfolio', num: 2, steps: 18, cat: 'web', live: false, title: 'My Portfolio & GitHub', logo: 'logo/portfolio-bunny-logo.png', fallback: 'logo/web-bunny-logo.png', desc: 'Build your personal creator website and deploy it live online using <strong>GitHub Pages</strong>.', pills: ['Git', 'Pages'], badgeLabel: '5 Star', time: '2 Hrs' },
      { key: 'js', num: 3, steps: 24, cat: 'web', live: false, title: 'JavaScript Programming', logo: 'logo/java-cat-logo.png', fallback: 'logo/java-cat-logo.png', desc: 'Program click counters, sound effects, scoreboards, and interactive mini-games in pure <strong>JS</strong>.', pills: ['JS ES6', 'APIs'], badgeLabel: '5 Cat', time: '4 Hrs' }
    ]
  },
  {
    stageTitle: 'Stage 2: Design — Python, SQL, Roblox & Cybersecurity',
    stageIcon: 'logo/python-forg-logo.png',
    tracks: [
      { key: 'roblox', num: 4, steps: 22, cat: 'games', live: false, title: 'Roblox Studio (Luau)', logo: 'logo/roblox-fox-logo.png', fallback: 'logo/java-cat-logo.png', desc: 'Code 3D obby worlds in <strong>Roblox Studio</strong> with lava blocks, speed pads, and coin leaderboards.', pills: ['Luau', '3D'], badgeLabel: '5 Fox', time: '5 Hrs' },
      { key: 'python', num: 5, steps: 25, cat: 'data', live: false, title: 'Python Programming', logo: 'logo/python-forg-logo.png', fallback: 'logo/python-forg-logo.png', desc: 'Master clean <strong>Python 3</strong> variables, loops, functions, and build a virtual bunny pet simulator.', pills: ['Python 3', 'Logic'], badgeLabel: '5 Frog', time: '4 Hrs' },
      { key: 'sql', num: 6, steps: 20, cat: 'data', live: false, title: 'SQL Databases', logo: 'logo/sql-bear-logo.png', fallback: 'logo/sql-bear-logo.png', desc: 'Create tables, insert player scores, filter with <code>SELECT</code>, and build real game leaderboards.', pills: ['SQL', 'SQLite'], badgeLabel: '5 Bear', time: '3 Hrs' },
      { key: 'cyber', num: 7, steps: 20, cat: 'data', live: false, title: 'Cybersecurity Lab', logo: 'logo/cyber-owl-logo.png', fallback: 'logo/sql-bear-logo.png', desc: 'Crack secret ciphers, check password strength, and patch vulnerable web forms against hackers.', pills: ['Ciphers', 'Safety'], badgeLabel: '5 Owl', time: '3 Hrs' }
    ]
  },
  {
    stageTitle: 'Stage 3: Invent — Arduino Robotics, Unity (C#) & AI',
    stageIcon: 'logo/arduino-dog-logo.png',
    tracks: [
      { key: 'arduino', num: 8, steps: 22, cat: 'hardware', live: false, title: 'Arduino & Robotics', logo: 'logo/arduino-dog-logo.png', fallback: 'logo/arduino-dog-logo.png', desc: 'Program real LEDs, buzzers, ultrasonic sensors, and servo motors using <strong>Arduino C++</strong> sketches.', pills: ['C++', 'Uno'], badgeLabel: '5 Dog', time: '4 Hrs' },
      { key: 'unity', num: 9, steps: 26, cat: 'games', live: false, title: 'Unity 3D Game Studio', logo: 'logo/unity-dragon-logo.png', fallback: 'logo/arduino-dog-logo.png', desc: 'Build 3D platformers in <strong>Unity</strong> using <strong>C#</strong>—program player physics, enemy AI, and win screens.', pills: ['C#', 'Unity'], badgeLabel: '5 Dragon', time: '8 Hrs' },
      { key: 'ai', num: 10, steps: 20, cat: 'hardware', live: false, title: 'AI Builder Lab', logo: 'logo/ai-bear-logo.png', fallback: 'logo/ai-bear-logo.png', desc: 'Train pattern classifiers, design safe prompt rules, and build a smart study helper with <strong>AI</strong>.', pills: ['AI', 'Prompts'], badgeLabel: '5 AI Bear', time: '4 Hrs' }
    ]
  }
];

const SYLLABUS_DATA = {
  web: { badge: 'LIVE NOW • 34 STEPS', title: 'Web Development: HTML5 & CSS3', desc: 'Master pure web building blocks one step at a time:', live: true, units: ['Unit 1 (1★): HTML5 Page Skeleton & Navigation Bar', 'Unit 2 (2★): Hero Layout & Floating Keychain Cards', 'Unit 3 (3★): Custom Fonts (@font-face) & Pastel Styling', 'Unit 4 (4★–5★): Keyframe Motion & .ZIP Export'] },
  portfolio: { badge: 'LOCKED • 18 STEPS', title: 'My Developer Portfolio & GitHub', desc: 'Build and host your personal website on GitHub Pages:', live: false, units: ['Unit 1 (1★–2★): Creator Bio Card & Custom Theme', 'Unit 2 (3★–4★): Interactive Project Showcase Grid', 'Unit 3 (5★): Publishing Live with Git & GitHub Pages'] },
  js: { badge: 'LOCKED • 24 STEPS', title: 'JavaScript: Interactive Web & Games', desc: 'Learn pure JavaScript programming logic and events:', live: false, units: ['Unit 1 (1★): Variables, Buttons & Click Counters', 'Unit 2 (2★–3★): Web Audio Sound FX & Scoreboards', 'Unit 3 (4★): Fetching Live Data from JSON APIs', 'Unit 4 (5★): Bunny Reaction Mini-Game'] },
  roblox: { badge: 'LOCKED • 22 STEPS', title: 'Roblox Studio: 3D Worlds (Luau)', desc: 'Write clean Luau scripts for real 3D Roblox games:', live: false, units: ['Unit 1 (1★): Studio Parts, Properties & First Script', 'Unit 2 (2★–3★): Lava Blocks & Speed Boost Pads', 'Unit 3 (4★): Checkpoints & Coin Leaderstats', 'Unit 4 (5★): Publishing Your Obby'] },
  python: { badge: 'LOCKED • 25 STEPS', title: 'Python Programming: Logic & Pet Lab', desc: 'Focus 100% on clean Python 3 syntax and problem solving:', live: false, units: ['Unit 1 (1★): Print, Variables & User Input', 'Unit 2 (2★–3★): If/Else Decisions & While Loops', 'Unit 3 (4★): Lists, Dictionaries & Functions', 'Unit 4 (5★): Virtual Bunny Pet Simulator'] },
  sql: { badge: 'LOCKED • 20 STEPS', title: 'SQL Databases: Data & Leaderboards', desc: 'Learn how real apps store, filter, and sort data:', live: false, units: ['Unit 1 (1★–2★): CREATE TABLE & INSERT Player Rows', 'Unit 2 (3★): SELECT, WHERE & ORDER BY Queries', 'Unit 3 (4★): UPDATE Scores & Safe DELETE Rules', 'Unit 4 (5★): JOIN Tables for a Game Leaderboard'] },
  cyber: { badge: 'LOCKED • 20 STEPS', title: 'Cybersecurity: Ciphers & Bug Defense', desc: 'Think like a digital defender and patch real bugs:', live: false, units: ['Unit 1 (1★–2★): Caesar Ciphers & Secret Keys', 'Unit 2 (3★–4★): Password Strength & Hashing', 'Unit 3 (5★): Patching XSS & SQL Injection Flaws'] },
  arduino: { badge: 'LOCKED • 22 STEPS', title: 'Arduino & Robotics (C++ Hardware)', desc: 'Wire sensors, LEDs, and motors with Arduino C++:', live: false, units: ['Unit 1 (1★): setup() & loop() + Blinking LEDs', 'Unit 2 (2★–3★): Buzzer Melodies & Push Buttons', 'Unit 3 (4★): Ultrasonic Distance Radar Alarm', 'Unit 4 (5★): Servo Motor Smart Gate'] },
  unity: { badge: 'LOCKED • 26 STEPS', title: 'Unity 3D Game Studio (C# Pro)', desc: 'Build a complete 3D platformer game in C#:', live: false, units: ['Unit 1 (1★): 3D Scene & C# Player Movement', 'Unit 2 (2★–3★): Jumping, Coins & Score UI', 'Unit 3 (4★): Enemy AI Patrols & Health Bar', 'Unit 4 (5★): Win Screen & Game Export'] },
  ai: { badge: 'LOCKED • 20 STEPS', title: 'AI Builder Lab: Smart Study Helper', desc: 'Train pattern classifiers and build safe AI tools:', live: false, units: ['Unit 1 (1★–2★): Training Data & Pattern Recognition', 'Unit 2 (3★–4★): Building a Study Helper Classifier', 'Unit 3 (5★): Prompt Rules & Fact-Check Guardrails'] }
};

/* DENSE ALTERNATING LEFT-RIGHT PAWPRINT WALKING PATHS */
const PAW_SEGMENTS = [
  { x1: 7.5, y1: 39, x2: 16, y2: 64, track: 'web', count: 5, labels: { 1: 'HTML Skeleton', 4: 'Keychain Cards' } },
  { x1: 19, y1: 66, x2: 27, y2: 50, track: 'web', count: 4, labels: { 1: 'Fonts & Motion', 3: '.ZIP Export' } },
  { x1: 30, y1: 49, x2: 38, y2: 67, track: 'portfolio', count: 4, labels: { 1: 'Creator Bio', 3: 'GitHub Live' } },
  { x1: 40.5, y1: 66, x2: 48, y2: 33, track: 'js', count: 5, labels: { 1: 'Click Counter', 4: 'Mini-Game' } },
  { x1: 50.5, y1: 33, x2: 59, y2: 60, track: 'roblox', count: 5, labels: { 2: 'Obby World' } },
  { x1: 61.5, y1: 60, x2: 69, y2: 37, track: 'python', count: 4, labels: { 2: 'Bunny Pet' } },
  { x1: 71.5, y1: 37, x2: 79, y2: 65, track: 'sql', count: 5, labels: { 2: 'Leaderboard' } },
  { x1: 81.5, y1: 65, x2: 90, y2: 35, track: 'arduino', count: 5, labels: { 1: 'LED Radar', 4: 'Smart Gate' } },
  { x1: 91.2, y1: 36, x2: 91.8, y2: 60, track: 'unity', count: 4, labels: { 1: '3D Hero', 3: 'AI Helper' } }
];
function renderBunnyFootsteps() {
const layer = document.getElementById('footstepsLayer');
if (!layer) return;
let saved = {};
try { saved = JSON.parse(localStorage.getItem('techbunny_badges') || '{}'); } catch (e) {}
/* 4-Toe + Pad Pawprint SVG matching image_JRizg8.png */
const pawSvg = '' +
'' +
'' +
'' +
'' +
'' +
'';
let html = '';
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
const reqStars = Math.ceil(((i + 1) / seg.count) * 4);
const lit = earned >= reqStars;
const lbl = seg.labels && seg.labels[i] ? '' + seg.labels[i] + '' : '';
html += '' +
'' + pawSvg + '' + lbl +
'';
}
});
layer.innerHTML = html;
}
renderBunnyFootsteps();
