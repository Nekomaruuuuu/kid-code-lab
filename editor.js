const files = {
  html: `<!-- Build your Pocket Click website step-by-step! -->\n`,
  css: `/* Add your CSS styles here! */\n`,
  js: `// Add your JavaScript interactivity here!\n`
};

const steps = [
  {
    title: "1. Add Header & Stacked Logo",
    desc: "Start by creating the top navigation bar with your orange C logo stacked above POCKET CLICK.",
    tip: "The <header> tag holds the top bar of your website.",
    htmlCode: `<header class="top-bar">
  <div>&#9776; MENU</div>
  <div class="brand-lockup">
    <img src="images/logo.png" class="brand-logo">
    <span class="brand-name">POCKET CLICK</span>
  </div>
  <a href="#" class="cart-tag">ORDER &rarr;</a>
</header>`,
    cssCode: `@font-face {
  font-family: 'Acidrop';
  src: url('fonts/Acidrop Demo.ttf') format('truetype');
}
body { background: #F7F5F0; font-family: 'Times New Roman', serif; margin: 0; }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 2rem; }
.brand-lockup { display: flex; flex-direction: column; align-items: center; gap: 0.3rem; }
.brand-logo { width: 64px; height: 64px; object-fit: contain; }
.brand-name { font-family: 'Acidrop', sans-serif; color: #FF7828; font-size: 0.95rem; }
.cart-tag { color: #252825; text-decoration: none; border-bottom: 1px solid #252825; }`
  },
  {
    title: "2. Hero Liquid Title",
    desc: "Add the giant CLICK your vibe title below </header> with liquid hover color sweeps!",
    tip: "Hover your mouse over CLICK and your vibe in Live Preview to see the liquid wave!",
    htmlCode: `<section class="hero">
  <span class="line-top">CLICK</span>
  <span class="line-bottom">your vibe</span>
</section>`,
    cssCode: `@font-face {
  font-family: 'SuperBubble';
  src: url('fonts/Super Bubble.ttf') format('truetype');
}
.hero { text-align: center; padding: 2rem 1rem; }
.line-top {
  display: block; font-family: 'Acidrop', sans-serif; font-size: 4.5rem;
  background: linear-gradient(120deg, #6E8C69 45%, #E85432 55%);
  background-size: 240% 100%; background-position: 100% 0;
  -webkit-background-clip: text; color: transparent;
  transition: background-position 0.7s ease; cursor: pointer;
}
.line-top:hover { background-position: 0% 0; }
.line-bottom {
  display: block; font-family: 'SuperBubble', sans-serif; font-size: 3rem;
  background: linear-gradient(120deg, #E85432 45%, #6E8C69 55%);
  background-size: 240% 100%; background-position: 100% 0;
  -webkit-background-clip: text; color: transparent;
  transition: background-position 0.7s ease; cursor: pointer;
}
.line-bottom:hover { background-position: 0% 0; }`
  },
  {
    title: "3. 4 Floating Keychains",
    desc: "Open Keychain Assets (3rd icon on the left) to see your images, then add 4 floating keychains!",
    tip: "Click any keychain in Live Preview—it squishes down like a real mechanical key!",
    htmlCode: `<div class="stage">
  <img src="images/hero-floating-1.png" class="float-item tl">
  <img src="images/hero-floating-2.png" class="float-item tr">
  <img src="images/hero-floating-3.png" class="float-item bl">
  <img src="images/hero-floating-4.png" class="float-item br">
</div>`,
    cssCode: `@keyframes bob {
  0%, 100% { transform: translateY(0px) rotate(-6deg); }
  50% { transform: translateY(-12px) rotate(4deg); }
}
.stage { position: relative; height: 220px; max-width: 500px; margin: 0 auto; }
.float-item {
  position: absolute; width: 110px;
  filter: drop-shadow(0 10px 14px rgba(0,0,0,0.15));
  animation: bob 3.5s ease-in-out infinite; cursor: pointer;
}
.float-item:active { transform: scale(0.85); animation: none; }
.tl { top: 0; left: 5%; } .tr { top: 0; right: 5%; }
.bl { bottom: 0; left: 10%; } .br { bottom: 0; right: 10%; }`
  },
  {
    title: "4. New Arrivals Cards",
    desc: "Create the sage green showcase banner with our 3 fidget keychain cards.",
    tip: "Try changing the RM prices in index.html!",
    htmlCode: `<section class="arrivals">
  <h2>NEW ARRIVALS</h2>
  <div class="cards">
    <div class="card">
      <img src="images/plain-clicker.png">
      <h3>Plain Clicker</h3><p>RM 10.00</p>
    </div>
    <div class="card active">
      <img src="images/cat-paw-clicker.png">
      <h3>Cat Paw Clicker</h3><p>RM 14.00</p>
    </div>
    <div class="card">
      <img src="images/name-clicker.png">
      <h3>Name Clicker</h3><p>RM 16.00</p>
    </div>
  </div>
</section>`,
    cssCode: `.arrivals { background: #9EB09A; color: white; padding: 2.5rem 1rem; text-align: center; }
.cards { display: flex; justify-content: center; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap; }
.card { background: #B4C3B0; padding: 1rem; border-radius: 16px; width: 160px; cursor: pointer; transition: 0.3s; }
.card.active { transform: scale(1.08); background: #C2D0BE; }
.card img { width: 100px; height: 100px; object-fit: contain; }`
  },
  {
    title: "5. Clickable Cards (JS)",
    desc: "Switch to script.js (2nd icon on the left) and add JavaScript so clicking any card brings it forward!",
    tip: "Press Click & Run, then tap the left or right keychain cards!",
    jsCode: `const cards = document.querySelectorAll('.card');

cards.forEach(clickedCard => {
  clickedCard.addEventListener('click', () => {
    cards.forEach(c => c.classList.remove('active'));
    clickedCard.classList.add('active');
  });
});`
  }
];

const galleryImages = [
  "logo.png", "hero-floating-1.png", "hero-floating-2.png",
  "hero-floating-3.png", "hero-floating-4.png", "plain-clicker.png",
  "cat-paw-clicker.png", "name-clicker.png", "detail-1.png", "detail-2.png"
];

let currentStep = 0;
let currentFile = 'html';

const editor = document.getElementById('codeEditor');
const lineNumbers = document.getElementById('lineNumbers');
const activeFileLabel = document.getElementById('activeFileLabel');
const preview = document.getElementById('livePreview');
const workspace = document.getElementById('workspace');

// ICON RAIL SWITCHING
const railBtns = document.querySelectorAll('.rail-btn[data-panel]');
const drawerPanes = document.querySelectorAll('.drawer-pane');

railBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    workspace.classList.remove('collapsed');
    railBtns.forEach(b => b.classList.remove('active'));
    drawerPanes.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('pane-' + btn.dataset.panel).classList.add('active');
  });
});

document.getElementById('collapseBtn').addEventListener('click', () => {
  workspace.classList.toggle('collapsed');
});

// RENDER MISSION GUIDE & COPY BUTTONS
const instructionBody = document.getElementById('instructionBody');
const stepCounter = document.getElementById('stepCounter');
const prevStepBtn = document.getElementById('prevStepBtn');
const nextStepBtn = document.getElementById('nextStepBtn');

function makeSnippetBox(label, codeText) {
  const wrap = document.createElement('div');
  wrap.className = 'snippet-wrap';

  const copyBtn = document.createElement('button');
  copyBtn.className = 'copy-mini-btn';
  copyBtn.textContent = 'Copy ' + label;
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(codeText);
    copyBtn.textContent = 'Copied! ✓';
    setTimeout(() => { copyBtn.textContent = 'Copy ' + label; }, 1200);
  });

  const pre = document.createElement('pre');
  pre.className = 'tut-snippet';
  pre.textContent = codeText;

  wrap.appendChild(copyBtn);
  wrap.appendChild(pre);
  return wrap;
}

function renderStep() {
  const s = steps[currentStep];
  instructionBody.innerHTML = '';

  const h3 = document.createElement('h3');
  h3.textContent = s.title;
  instructionBody.appendChild(h3);

  const p = document.createElement('p');
  p.textContent = s.desc;
  instructionBody.appendChild(p);

  if (s.htmlCode) instructionBody.appendChild(makeSnippetBox('HTML', s.htmlCode));
  if (s.cssCode) instructionBody.appendChild(makeSnippetBox('CSS', s.cssCode));
  if (s.jsCode) instructionBody.appendChild(makeSnippetBox('JS', s.jsCode));

  const tip = document.createElement('div');
  tip.className = 'tip-box';
  tip.textContent = s.tip;
  instructionBody.appendChild(tip);

  stepCounter.textContent = (currentStep + 1) + ' of ' + steps.length;
  prevStepBtn.disabled = currentStep === 0;
  nextStepBtn.disabled = currentStep === steps.length - 1;
}

prevStepBtn.addEventListener('click', () => {
  if (currentStep > 0) { currentStep--; renderStep(); }
});

nextStepBtn.addEventListener('click', () => {
  if (currentStep < steps.length - 1) { currentStep++; renderStep(); }
});

renderStep();

// IMAGE GALLERY
const galleryGrid = document.getElementById('galleryGrid');
galleryImages.forEach(imgName => {
  const card = document.createElement('div');
  card.className = 'gallery-card';
  card.innerHTML = '<img src="images/' + imgName + '" alt="' + imgName + '"><span>' + imgName + '</span>';
  card.addEventListener('click', () => {
    navigator.clipboard.writeText('<img src="images/' + imgName + '" alt="' + imgName + '">');
    const label = card.querySelector('span');
    label.textContent = 'Copied! ✓';
    setTimeout(() => { label.textContent = imgName; }, 1200);
  });
  galleryGrid.appendChild(card);
});

// EDITOR FILE SWITCHING & LINE NUMBERS
const fileNames = { html: 'index.html', css: 'style.css', js: 'script.js' };
const fileItems = document.querySelectorAll('.file-item');

function updateLineNumbers() {
  const lines = editor.value.split('\n').length;
  lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br>');
}

editor.value = files.html;
updateLineNumbers();

editor.addEventListener('input', () => {
  files[currentFile] = editor.value;
  updateLineNumbers();
});

editor.addEventListener('scroll', () => {
  lineNumbers.scrollTop = editor.scrollTop;
});

fileItems.forEach(item => {
  item.addEventListener('click', () => {
    fileItems.forEach(el => el.classList.remove('active'));
    item.classList.add('active');
    currentFile = item.dataset.file;
activeFileLabel.textContent = fileNames[currentFile];
editor.value = files[currentFile];
updateLineNumbers();
});
});
// SAFE HTML BUILDER
function buildFullHTML() {
const openStyle = '<' + 'style>';
const closeStyle = '</' + 'style>';
const openScript = '<' + 'script>';
const closeScript = '</' + 'script>';
return [
'',
'',
'',
'',
openStyle + files.css + closeStyle,
'',
'',
files.html,
openScript + files.js + closeScript,
'',
''
].join('\n');
}
function runCode() {
preview.srcdoc = buildFullHTML();
}
document.getElementById('runBtn').addEventListener('click', runCode);
function downloadProject() {
const blob = new Blob([buildFullHTML()], { type: 'text/html' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'pocket-click-student.html';
link.click();
}
document.getElementById('topDownloadBtn').addEventListener('click', downloadProject);
document.getElementById('drawerDownloadBtn').addEventListener('click', downloadProject);
runCode();
