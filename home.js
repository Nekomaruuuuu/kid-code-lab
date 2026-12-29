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
      finderResultText.textContent = 'We highlighted your matched track below—click "View Units" or "Launch Quest" to begin!';
      finderResult.classList.add('show');
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});

const SYLLABUS_DATA = {
  web: {
    badge: 'LIVE NOW • 34 STEPS',
    title: 'Web Development: Pocket Click Store',
    desc: 'Build a complete 3D keychain showcase website from blank files:',
    live: true,
    units: [
      'Unit 1: HTML5 Page Skeleton & Navigation Bar',
      'Unit 2: Hero Section & Floating Keychain Gallery',
      'Unit 3: Custom Fonts (@font-face) & Pastel Styling',
      'Unit 4: Keyframe Animations & .ZIP Portfolio Export'
    ]
  },
  portfolio: {
    badge: 'COMING SOON • 18 STEPS',
    title: 'My Developer Portfolio & GitHub',
    desc: 'Turn your finished coding quests into a live personal website:',
    live: false,
    units: [
      'Unit 1: Designing Your Creator Bio & Avatar Card',
      'Unit 2: Interactive Project Showcase Grid & Badges',
      'Unit 3: Publishing Free Forever with Git & GitHub Pages'
    ]
  },
  js: {
    badge: 'COMING SOON • 24 STEPS',
    title: 'JavaScript: Mini-Games & Live APIs',
    desc: 'Add real interactivity, sound effects, and live internet data:',
    live: false,
    units: [
      'Unit 1: Variables, Buttons & Click Combo Counters',
      'Unit 2: Web Audio Sound Effects & High-Score Storage',
      'Unit 3: Fetching Live Weather & Trivia from JSON APIs',
      'Unit 4: Challenge — Build a Bunny Reaction Timer Game'
    ]
  },
  roblox: {
    badge: 'COMING SOON • 22 STEPS',
    title: 'Roblox Studio: 3D Obby & Tycoon (Luau)',
    desc: 'Step-by-step Luau scripts for real 3D worlds in Roblox Studio:',
    live: false,
    units: [
      'Unit 1: Roblox Studio Parts, Properties & First Script',
      'Unit 2: Disappearing Lava Blocks & Speed Boost Pads',
      'Unit 3: Checkpoint Save System & Coin Leaderstats',
      'Unit 4: Publishing & Testing with Friends'
    ]
  },
  python: {
    badge: 'COMING SOON • 28 STEPS',
    title: 'Python & SQL: Virtual Pet & Data Lab',
    desc: 'Learn clean Python logic and real relational SQL databases:',
    live: false,
    units: [
      'Unit 1: Python Variables, Input & Bunny Mood Loops',
      'Unit 2: Functions, Dictionaries & Mini Text Adventure',
      'Unit 3: SQL Basics — CREATE TABLE, INSERT & SELECT',
      'Unit 4: Connecting Python to a SQLite High-Score Table'
    ]
  },
  cyber: {
    badge: 'COMING SOON • 20 STEPS',
    title: 'Cybersecurity: Ciphers & Bug Defense',
    desc: 'Learn how to protect apps, passwords, and personal data:',
    live: false,
    units: [
      'Unit 1: Secret Caesar Ciphers & Encryption Keys',
      'Unit 2: Password Entropy & Safe Hashing Lab',
      'Unit 3: Spot & Patch XSS and SQL Injection Bugs'
    ]
  },
  arduino: {
    badge: 'COMING SOON • 22 STEPS',
    title: 'Arduino & Robotics (C++ Hardware)',
    desc: 'Control real LEDs, buzzers, sensors, and motors with C++:',
    live: false,
    units: [
      'Unit 1: C++ Sketch Structure (setup & loop) + Blinking LEDs',
      'Unit 2: Piezo Buzzer Melodies & Push-Button Inputs',
      'Unit 3: Ultrasonic Distance Sensor Radar Alarm',
      'Unit 4: Servo Motor Smart Gate & Robotics Challenge'
    ]
  },
  unity: {
    badge: 'COMING SOON • 26 STEPS',
    title: 'Unity 3D Game Studio (C# Pro Track)',
    desc: 'Build a complete 3D platformer game using C# classes:',
    live: false,
    units: [
      'Unit 1: Unity 3D Scene Setup & C# Player Movement',
      'Unit 2: Rigidbody Jumping, Collectibles & Score UI',
      'Unit 3: Waypoint Enemy AI Patrols & Health System',
      'Unit 4: Level Win Screen & Exporting Your Game'
    ]
  },
  ai: {
    badge: 'COMING SOON • 20 STEPS',
    title: 'AI Builder Lab: Smart Study Helper',
    desc: 'Understand how AI models classify data and follow safety rules:',
    live: false,
    units: [
      'Unit 1: How AI Learns Patterns & Training Data',
      'Unit 2: Building a Keyword & Sentiment Classifier in Python',
      'Unit 3: Prompt Engineering & Fact-Checking Guardrails'
    ]
  }
};

const syllabusModal = document.getElementById('syllabusModal');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalUnits = document.getElementById('modalUnits');
const modalActionBtn = document.getElementById('modalActionBtn');

document.querySelectorAll('[data-syllabus]').forEach(btn => {
  btn.addEventListener('click', () => {
    const data = SYLLABUS_DATA[btn.dataset.syllabus];
    if (!data) return;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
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
