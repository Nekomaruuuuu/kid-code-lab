// 1. STARTER FILES
const files = {
  html: `<!-- Build your Pocket Click website step-by-step! -->\n`,
  css: `/* Add your CSS styles here! */\n`,
  js: `// Add your JavaScript interactivity here!\n`
};

// 2. KID-FRIENDLY STEP-BY-STEP INSTRUCTIONS (1 of 5)
const steps = [
  {
    title: "Add a header & logo",
    body: `<p>Start by creating the top navigation bar with your orange <b>C</b> logo stacked above <b>POCKET CLICK</b>.</p>
           <div class="tip-box"><strong>💡 Tip:</strong> The <span class="code-tag-pill">&lt;header&gt;</span> tag holds the top bar of your website.</div>
           <p>Add this to <b>index.html</b>:</p>
           <pre class="tut-snippet">&lt;header class="top-bar"&gt;
  &lt;div&gt;&amp;#9776; MENU&lt;/div&gt;
  &lt;div class="brand-lockup"&gt;
    &lt;img src="images/logo.png" class="brand-logo"&gt;
    &lt;span class="brand-name"&gt;POCKET CLICK&lt;/span&gt;
  &lt;/div&gt;
  &lt;a href="#"&gt;ORDER &amp;rarr;&lt;/a&gt;
&lt;/header&gt;</pre>
           <p>Then open <b>style.css</b> (📄 icon) and add:</p>
           <pre class="tut-snippet">@font-face {
  font-family: 'Acidrop';
  src: url('fonts/Acidrop Demo.ttf') format('truetype');
}
body { background: #F7F5F0; font-family: 'Times New Roman', serif; margin: 0; }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 2rem; }
.brand-lockup { display: flex; flex-direction: column; align-items: center; gap: 0.3rem; }
.brand-logo { width: 64px; height: 64px; object-fit: contain; }
.brand-name { font-family: 'Acidrop', sans-serif; color: #FF7828; font-size: 0.95rem; }</pre>`
  },
  {
    title: "Hero liquid title",
    body: `<p>Now add the giant <b>CLICK your vibe</b> title below <span class="code-tag-pill">&lt;/header&gt;</span>!</p>
           <pre class="tut-snippet">&lt;section class="hero"&gt;
  &lt;span class="line-top"&gt;CLICK&lt;/span&gt;
  &lt;span class="line-bottom"&gt;your vibe&lt;/span&gt;
&lt;/section&gt;</pre>
           <p>Add the liquid hover colors in <b>style.css</b>:</p>
           <pre class="tut-snippet">@font-face {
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
.line-bottom:hover { background-position: 0% 0; }</pre>`
  },
  {
    title: "4 floating keychains",
    body: `<p>Check the <b>Image Gallery</b> (🖼️ icon on the left) to see all your keychain pictures! Add 4 floating keychains inside your hero section:</p>
           <pre class="tut-snippet">&lt;div class="stage"&gt;
  &lt;img src="images/hero-floating-1.png" class="float-item tl"&gt;
  &lt;img src="images/hero-floating-2.png" class="float-item tr"&gt;
  &lt;img src="images/hero-floating-3.png" class="float-item bl"&gt;
  &lt;img src="images/hero-floating-4.png" class="float-item br"&gt;
&lt;/div&gt;</pre>
           <p>Add floating animation in <b>style.css</b>:</p>
           <pre class="tut-snippet">@keyframes bob {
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
.bl { bottom: 0; left: 10%; } .br { bottom: 0; right: 10%; }</pre>`
  },
  {
    title: "New Arrivals cards",
    body: `<p>Create the sage green showcase banner with 3 keychain cards in <b>index.html</b>:</p>
           <pre class="tut-snippet">&lt;section class="arrivals"&gt;
  &lt;h2&gt;NEW ARRIVALS&lt;/h2&gt;
  &lt;div class="cards"&gt;
    &lt;div class="card"&gt;
      &lt;img src="images/plain-clicker.png"&gt;
      &lt;h3&gt;Plain Clicker&lt;/h3&gt;&lt;p&gt;RM 10.00&lt;/p&gt;
    &lt;/div&gt;
    &lt;div class="card active"&gt;
      &lt;img src="images/cat-paw-clicker.png"&gt;
      &lt;h3&gt;Cat Paw Clicker&lt;/h3&gt;&lt;p&gt;RM 14.00&lt;/p&gt;
    &lt;/div&gt;
    &lt;div class="card"&gt;
      &lt;img src="images/name-clicker.png"&gt;
      &lt;h3&gt;Name Clicker&lt;/h3&gt;&lt;p&gt;RM 16.00&lt;/p&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/section&gt;</pre>
           <p>Style the cards in <b>style.css</b>:</p>
           <pre class="tut-snippet">.arrivals { background: #9EB09A; color: white; padding: 2.5rem 1rem; text-align: center; }
.cards { display: flex; justify-content: center; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap; }
.card { background: #B4C3B0; padding: 1rem; border-radius: 16px; width: 160px; cursor: pointer; transition: 0.3s; }
.card.active { transform: scale(1.08); background: #C2D0BE; }
.card img { width: 100px; height: 100px; object-fit: contain; }</pre>`
  },
  {
    title: "Make cards clickable (JS)",
    body: `<p>Open <b>script.js</b> (📄 icon) and add JavaScript so clicking any card pops it into the spotlight!</p>
           <div class="tip-box"><strong>🎉 Final Step:</strong> Press <b>Run &#9654;</b> and click the left or right product cards!</div>
           <pre class="tut-snippet">const cards = document.querySelectorAll('.card');

cards.forEach(clickedCard =&gt; {
  clickedCard.addEventListener('click', () =&gt; {
    cards.forEach(c =&gt; c.classList.remove('active'));
    clickedCard.classList.add('active');
  });
});</pre>`
  }
];

// 3. IMAGE GALLERY ITEMS (Matches your images/ folder)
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

// COLLAPSE SIDEBAR BUTTON («)
document.getElementById('collapseBtn').addEventListener('click', () => {
  workspace.classList.toggle('collapsed');
});

// TUTORIAL PAGER (1 of 5)
const instructionBody = document.getElementById('instructionBody');
const stepCounter = document.getElementById('stepCounter');
const prevStepBtn = document.getElementById('prevStepBtn');
const nextStepBtn = document.getElementById('nextStepBtn');

function renderStep() {
  const s = steps[currentStep];
  instructionBody.innerHTML = `<h3>${s.title}</h3>${s.body}`;
  stepCounter.textContent = `${currentStep + 1} of ${steps.length}`;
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

// POPULATE IMAGE GALLERY WITH CLICK-TO-COPY
const galleryGrid = document.getElementById('galleryGrid');
galleryImages.forEach(imgName => {
  const card = document.createElement('div');
  card.className = 'gallery-card';
  card.innerHTML = `<img src="images/${imgName}" alt="${imgName}"><span>${imgName}</span>`;
  card.addEventListener('click', () => {
    const snippet = `<img src="images/${imgName}" alt="${imgName}">`;
    navigator.clipboard.writeText(snippet);
    const label = card.querySelector('span');
    label.textContent = "Copied! ✓";
    setTimeout(() => label.textContent = imgName, 1200);
  });
  galleryGrid.appendChild(card);
});

// FILE SWITCHING & LINE NUMBERS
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

// RUN LIVE OUTPUT
function runCode() {
  preview.srcdoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <base href="${window.location.href}">
${files.css}


${files.html}
${files.js}</script>


`;
}
document.getElementById('runBtn').addEventListener('click', runCode);
// DOWNLOAD PROJECT BUTTONS
function downloadProject() {
const fullPage = <!DOCTYPE html>\n<html>\n<head>\n<style>\n${files.css}\n</style>\n</head>\n<body>\n${files.html}\n<script>\n${files.js}\n<\/script>\n</body>\n</html>;
const blob = new Blob([fullPage], { type: 'text/html' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'pocket-click-student.html';
link.click();
}
document.getElementById('topDownloadBtn').addEventListener('click', downloadProject);
document.getElementById('drawerDownloadBtn').addEventListener('click', downloadProject);
runCode();
