const TRACK_BADGES = {
  web: [
    'badges/web-bunny-1.jpg',
    'badges/web-bunny-2.jpg',
    'badges/web-bunny-3.jpg',
    'badges/web-bunny-4.jpg',
    'badges/web-bunny-5.jpg'
  ],
  portfolio: [
    'badges/portfolio-bunny-1.jpg',
    'badges/portfolio-bunny-2.jpg',
    'badges/portfolio-bunny-3.jpg',
    'badges/portfolio-bunny-4.jpg',
    'badges/portfolio-bunny-5.jpg'
  ],
  js: [
    'badges/java-cat-1.jpg',
    'badges/java-cat-2.jpg',
    'badges/java-cat-3.jpg',
    'badges/java-cat-4.jpg',
    'badges/java-cat-5.jpg'
  ],
  roblox: [
    'badges/roblox-fox-1.jpg',
    'badges/roblox-fox-2.jpg',
    'badges/roblox-fox-3.jpg',
    'badges/roblox-fox-4.jpg',
    'badges/roblox-fox-5.jpg'
  ],
  python: [
    'badges/python-frog-1.jpg',
    'badges/python-forg-2.jpg',
    'badges/python-frog-3.jpg',
    'badges/python-frog-4.jpg',
    'badges/python-frog-5.jpg'
  ],
  sql: [
    'badges/sql-bear-1.jpg',
    'badges/sql-bear-2.jpg',
    'badges/sql-bear-3.jpg',
    'badges/sql-bear-4.jpg',
    'badges/sql-bear-5.jpg'
  ],
  cyber: [
    'badges/cyber-owl-1.jpg',
    'badges/cyber-owl-2.jpg',
    'badges/cyber-owl-3.jpg',
    'badges/cyber-owl-4.jpg',
    'badges/cyber-owl-5.jpg'
  ],
  arduino: [
    'badges/arduino-dog-1.jpg',
    'badges/arduino-dog-2.jpg',
    'badges/arduino-dog-3.jpg',
    'badges/arduino-dog-4.jpg',
    'badges/arduino-dog-5.jpg'
  ],
  unity: [
    'badges/unity-dragon-1.jpg',
    'badges/unity-dragon-2.jpg',
    'badges/unity-dragon-3.jpg',
    'badges/unity-dragon-4.jpg',
    'badges/unity-dragon-5.jpg'
  ],
  ai: [
    'badges/ai-bear-1.jpg',
    'badges/ai-bear-2.jpg',
    'badges/ai-bear-3.jpg',
    'badges/ai-bear-4.jpg',
    'badges/ai-bear-5.jpg'
  ]
};

const SYLLABUS_DATA = {
  web: {
    badge: 'LIVE NOW • 34 STEPS',
    title: 'Web Development: HTML5 & CSS3',
    desc: 'Master pure web building blocks one step at a time:',
    live: true,
    units: [
      'Unit 1 (1★): HTML5 Page Skeleton & Navigation Bar',
      'Unit 2 (2★): Hero Layout & Floating Keychain Cards',
      'Unit 3 (3★): Custom Fonts (@font-face) & Pastel Styling',
      'Unit 4 (4★–5★): Keyframe Motion & .ZIP Export'
    ]
  },
  portfolio: {
    badge: 'COMING SOON • 18 STEPS',
    title: 'My Developer Portfolio & GitHub',
    desc: 'Build and host your personal website on GitHub Pages:',
    live: false,
    units: [
      'Unit 1 (1★–2★): Creator Bio Card & Custom Theme',
      'Unit 2 (3★–4★): Interactive Project Showcase Grid',
      'Unit 3 (5★): Publishing Live with Git & GitHub Pages'
    ]
  },
  js: {
    badge: 'COMING SOON • 24 STEPS',
    title: 'JavaScript: Interactive Web & Games',
    desc: 'Learn pure JavaScript programming logic and events:',
    live: false,
    units: [
      'Unit 1 (1★): Variables, Buttons & Click Counters',
      'Unit 2 (2★–3★): Web Audio Sound FX & Scoreboards',
      'Unit 3 (4★): Fetching Live Data from JSON APIs',
      'Unit 4 (5★): Bunny Reaction Mini-Game'
    ]
  },
  roblox: {
    badge: 'COMING SOON • 22 STEPS',
    title: 'Roblox Studio: 3D Worlds (Luau)',
    desc: 'Write clean Luau scripts for real 3D Roblox games:',
    live: false,
    units: [
      'Unit 1 (1★): Studio Parts, Properties & First Script',
      'Unit 2 (2★–3★): Lava Blocks & Speed Boost Pads',
      'Unit 3 (4★): Checkpoints & Coin Leaderstats',
      'Unit 4 (5★): Publishing Your Obby'
    ]
  },
  python: {
    badge: 'COMING SOON • 25 STEPS',
    title: 'Python Programming: Logic & Pet Lab',
    desc: 'Focus 100% on clean Python 3 syntax and problem solving:',
    live: false,
    units: [
      'Unit 1 (1★): Print, Variables & User Input',
      'Unit 2 (2★–3★): If/Else Decisions & While Loops',
      'Unit 3 (4★): Lists, Dictionaries & Functions',
      'Unit 4 (5★): Virtual Bunny Pet Simulator'
    ]
  },
  sql: {
    badge: 'COMING SOON • 20 STEPS',
    title: 'SQL Databases: Data & Leaderboards',
    desc: 'Learn how real apps store, filter, and sort data:',
    live: false,
    units: [
      'Unit 1 (1★–2★): CREATE TABLE & INSERT Player Rows',
      'Unit 2 (3★): SELECT, WHERE & ORDER BY Queries',
      'Unit 3 (4★): UPDATE Scores & Safe DELETE Rules',
      'Unit 4 (5★): JOIN Tables for a Game Leaderboard'
    ]
  },
  cyber: {
    badge: 'COMING SOON • 20 STEPS',
    title: 'Cybersecurity: Ciphers & Bug Defense',
    desc: 'Think like a digital defender and patch real bugs:',
    live: false,
    units: [
      'Unit 1 (1★–2★): Caesar Ciphers & Secret Keys',
      'Unit 2 (3★–4★): Password Strength & Hashing',
      'Unit 3 (5★): Patching XSS & SQL Injection Flaws'
    ]
  },
  arduino: {
    badge: 'COMING SOON • 22 STEPS',
    title: 'Arduino & Robotics (C++ Hardware)',
    desc: 'Wire sensors, LEDs, and motors with Arduino C++:',
    live: false,
    units: [
      'Unit 1 (1★): setup() & loop() + Blinking LEDs',
      'Unit 2 (2★–3★): Buzzer Melodies & Push Buttons',
      'Unit 3 (4★): Ultrasonic Distance Radar Alarm',
      'Unit 4 (5★): Servo Motor Smart Gate'
    ]
  },
  unity: {
    badge: 'COMING SOON • 26 STEPS',
    title: 'Unity 3D Game Studio (C# Pro)',
    desc: 'Build a complete 3D platformer game in C#:',
    live: false,
    units: [
      'Unit 1 (1★): 3D Scene & C# Player Movement',
      'Unit 2 (2★–3★): Jumping, Coins & Score UI',
      'Unit 3 (4★): Enemy AI Patrols & Health Bar',
      'Unit 4 (5★): Win Screen & Game Export'
    ]
  },
  ai: {
    badge: 'COMING SOON • 20 STEPS',
    title: 'AI Builder Lab: Smart Study Helper',
    desc: 'Train pattern classifiers and build safe AI tools:',
    live: false,
    units: [
      'Unit 1 (1★–2★): Training Data & Pattern Recognition',
      'Unit 2 (3★–4★): Building a Study Helper Classifier',
      'Unit 3 (5★): Prompt Rules & Fact-Check Guardrails'
    ]
  }
};

function renderCardBadges() {
  let savedProgress = {};
  try {
    savedProgress = JSON.parse(localStorage.getItem('techbunny_badges') || '{}');
  } catch (e) {}

  document.querySelectorAll('.badge-strip[data-track]').forEach(strip => {
    const trackKey = strip.dataset.track;
    const imgs = TRACK_BADGES[trackKey] || [];
    const earnedCount = savedProgress[trackKey] || 0;
    strip.innerHTML = '';

    imgs.forEach((src, idx) => {
      const slot = document.createElement('div');
      slot.className = 'badge-slot' + (idx < earnedCount ? ' unlocked' : '');
      slot.title = 'Star ' + (idx + 1) + (idx < earnedCount ? ' (Unlocked!)' : ' (Locked)');

      const img = document.createElement('img');
      img.src = src;
      img.alt = trackKey + ' star ' + (idx + 1);
      img.onerror = () => {
        slot.classList.add('placeholder');
        slot.textContent = (idx + 1) + '★';
      };

      slot.appendChild(img);
      strip.appendChild(slot);
    });
  });
}

renderCardBadges();

const filterBtns = document.querySelectorAll('.filter-btn');
const trackCards = document.querySelectorAll('.track-card');
const stageDividers = document.querySelectorAll('.stage-divider');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    trackCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? 'flex' : 'none';
    });
    stageDividers.forEach(div => {
      div.style.display = filter === 'all' ? 'flex' : 'none';
    });
  });
});

const interestPills = document.querySelectorAll('.interest-pill');
const finderResult = document.getElementById('finderResult');
const finderResultTitle = document.getElementById('finderResultTitle');
const finderResultText = document.getElementById('finderResultText');

interestPills.forEach(pill => {
  pill.addEventListener('click', () => {
    interestPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) allBtn.click();
    trackCards.forEach(c => c.classList.remove('recommended-glow'));
    const targetCard = document.getElementById(pill.dataset.recommend);
    if (targetCard) {
      targetCard.classList.add('recommended-glow');
      finderResultTitle.textContent = 'Best Match: ' + targetCard.querySelector('h3').textContent;
      finderResultText.textContent = 'We highlighted your matched single-topic track below!';
      finderResult.classList.add('show');
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});

const syllabusModal = document.getElementById('syllabusModal');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalUnits = document.getElementById('modalUnits');
const modalBadgeRow = document.getElementById('modalBadgeRow');
const modalActionBtn = document.getElementById('modalActionBtn');

document.querySelectorAll('[data-syllabus]').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.syllabus;
    const data = SYLLABUS_DATA[key];
    if (!data) return;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalBadgeRow.innerHTML = '';
    (TRACK_BADGES[key] || []).forEach((src, idx) => {
      const slot = document.createElement('div');
      slot.className = 'badge-slot unlocked';
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'Star ' + (idx + 1);
      img.onerror = () => {
        slot.classList.add('placeholder');
        slot.textContent = (idx + 1) + '★';
      };
      slot.appendChild(img);
      modalBadgeRow.appendChild(slot);
    });

    modalUnits.innerHTML = '';
    data.units.forEach(u => {
      const li = document.createElement('li');
      li.textContent = u;
      modalUnits.appendChild(li);
});
modalActionBtn.textContent = data.live ? 'Launch Web Dev Quest ▶' : 'Start Track 1: Web Dev First ▶';
syllabusModal.classList.add('show');
});
});
['closeModalBtn', 'closeModalBtn2'].forEach(id => {
const el = document.getElementById(id);
if (el) el.addEventListener('click', () => syllabusModal.classList.remove('show'));
});
syllabusModal.addEventListener('click', e => {
if (e.target === syllabusModal) syllabusModal.classList.remove('show');
});
