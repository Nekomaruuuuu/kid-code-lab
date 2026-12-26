// 1. BLANK + COMMENT-GUIDED STARTER FILES
const starterTemplates = {
  html: `<!-- ========================================== -->
<!-- WELCOME TO POCKET CLICK STUDIO!            -->
<!-- Follow the Mission Guide on the left (1-12)-->
<!-- ========================================== -->

<!-- STEP 1: Put your Top Bar (<header>) below -->


<!-- STEP 3: Put your Big Title (<section class="hero">) below -->


<!-- STEP 6: Put your 4 Floating Keychains inside hero above -->


<!-- STEP 8: Put your New Arrivals Cards below -->


<!-- STEP 11: Put your Bottom Footer (<footer>) below -->
`,

  css: `/* ========================================== */
/* STYLE.CSS: Paint, Fonts & Animations       */
/* ========================================== */

/* STEP 2: Paint your page & style the Top Bar below */


/* STEP 4: Load custom fonts & style CLICK your vibe below */


/* STEP 5: Add liquid hover color sweep below */


/* STEP 7: Make the 4 keychains float & squish on click below */


/* STEP 9: Style the green New Arrivals cards below */
`,

  js: `// ==========================================
// SCRIPT.JS: Your Website's Remote Control
// ==========================================

// STEP 10: Make the product cards clickable below!
`
};

const files = {
  html: starterTemplates.html,
  css: starterTemplates.css,
  js: starterTemplates.js
};

// 2. 12 KID-FRIENDLY MICRO-STEPS (Ages 8-17)
const steps = [
  {
    title: "Step 1: Build the Top Bar (HTML)",
    desc: "HTML is like LEGO bricks! Every opening tag <header> needs a closing tag </header> like bread slices around a sandwich.",
    targetFile: "html",
    codeLabel: "index.html",
    code: `<header class="top-bar">
  <div>&#9776; MENU</div>
  <div class="brand-lockup">
    <img src="images/logo.png" class="brand-logo">
    <span class="brand-name">POCKET CLICK</span>
  </div>
  <a href="#" class="order-link">ORDER &rarr;</a>
</header>`,
    explain: [
      { word: '<header class="top-bar">', text: 'Creates the top strip of your website and gives it a nametag called "top-bar".' },
      { word: '&#9776; and &rarr;', text: 'Secret symbol codes! &#9776; draws 3 menu lines (☰) and &rarr; draws a right arrow (→).' },
      { word: '<img src="images/logo.png">', text: 'Grabs the orange "C" logo picture from your images folder.' },
      { word: '<span> & <a>', text: '<span> holds short text (POCKET CLICK). <a> creates a clickable link (ORDER →).' }
    ],
    tip: "Paste this under STEP 1 in index.html, then click the orange 'Click & Run ▶' button!"
  },
  {
    title: "Step 2: Paint the Top Bar (CSS)",
    desc: "Right now the logo looks huge! Click the 'style.css' tab at the top of the editor and add paint and layout rules.",
    targetFile: "css",
    codeLabel: "style.css",
    code: `body {
  background-color: #F7F5F0;
  font-family: 'Times New Roman', serif;
  margin: 0;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 2rem;
}

.brand-lockup {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
}

.brand-logo {
  width: 64px;
  height: 64px;
  object-fit: contain;
}

.brand-name {
  font-weight: bold;
  color: #FF7828;
}

.order-link {
  color: #252825;
  text-decoration: none;
  border-bottom: 1px solid #252825;
}`,
    explain: [
      { word: '.top-bar (with a dot)', text: 'In CSS, a dot (.) finds any HTML brick with that class nametag.' },
      { word: 'display: flex;', text: 'Lines items up side-by-side in a row instead of stacking them.' },
      { word: 'justify-content: space-between;', text: 'Pushes MENU to the left, the logo to the middle, and ORDER to the right.' },
      { word: 'flex-direction: column;', text: 'Stacks the orange "C" logo neatly on top of POCKET CLICK!' }
    ],
    tip: "Try changing #F7F5F0 to #FFF0F5 (light pink) or #EBF5FB (sky blue) and press Run!"
  },
  {
    title: "Step 3: Add the Big Hero Title (HTML)",
    desc: "Click back to the 'index.html' tab and add the two big headline words under STEP 3.",
    targetFile: "html",
    codeLabel: "index.html",
    code: `<section class="hero">
  <span class="line-top">CLICK</span>
  <span class="line-bottom">your vibe</span>
</section>`,
    explain: [
      { word: '<section class="hero">', text: 'Creates a big new section box on your page for the main showcase.' },
      { word: 'class="line-top"', text: 'Gives the word CLICK its own nametag so we can make it huge and orange-red.' },
      { word: 'class="line-bottom"', text: 'Gives "your vibe" its own nametag so we can make it bubbly and green.' }
    ],
    tip: "You can change 'CLICK' and 'your vibe' to any words you want!"
  },
  {
    title: "Step 4: Load Custom Fonts (CSS)",
    desc: "Open 'style.css' and teach the browser how to use your two custom font files: Acidrop and Super Bubble!",
    targetFile: "css",
    codeLabel: "style.css",
    code: `@font-face {
  font-family: 'Acidrop';
  src: url('fonts/Acidrop Demo.ttf') format('truetype');
}

@font-face {
  font-family: 'SuperBubble';
  src: url('fonts/Super Bubble.ttf') format('truetype');
}

.hero {
  text-align: center;
  padding: 2.5rem 1rem;
}

.line-top {
  display: block;
  font-family: 'Acidrop', sans-serif;
  font-size: 4.8rem;
  color: #E85432;
}

.line-bottom {
  display: block;
  font-family: 'SuperBubble', sans-serif;
  font-size: 3.2rem;
  color: #6E8C69;
}`,
    explain: [
      { word: '@font-face', text: 'Loads a custom font file from your fonts/ folder so your website can use it.' },
      { word: 'display: block;', text: 'Forces each word onto its own separate line (CLICK on top, your vibe below).' },
      { word: 'font-size: 4.8rem;', text: 'rem is a computer ruler unit—4.8rem makes the letters giant!' }
    ],
    tip: "Press Click & Run ▶ to see your custom droplet and bubble fonts appear!"
  },
  {
    title: "Step 5: Liquid Hover Magic (CSS)",
    desc: "Let's make CLICK turn green and 'your vibe' turn orange-red like pouring liquid whenever your mouse touches them!",
    targetFile: "css",
    codeLabel: "style.css",
    code: `.line-top, .line-bottom {
  background-size: 240% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  transition: background-position 0.7s ease;
  cursor: pointer;
}

.line-top {
  background-image: linear-gradient(120deg, #6E8C69 45%, #E85432 55%);
}

.line-bottom {
  background-image: linear-gradient(120deg, #E85432 45%, #6E8C69 55%);
}

.line-top:hover, .line-bottom:hover {
  background-position: 0% 0;
}`,
    explain: [
      { word: 'linear-gradient(...)', text: 'Paints a 2-color rainbow behind the letters (half green, half orange-red).' },
      { word: 'background-clip: text;', text: 'Uses the letters like a cookie cutter so the paint only shows inside the letters!' },
      { word: ':hover', text: 'A special rule that only turns on when your mouse pointer touches the word.' },
      { word: 'transition: 0.7s;', text: 'Makes the color pour smoothly over 0.7 seconds instead of snapping.' }
    ],
    tip: "Move your mouse back and forth over CLICK and your vibe in Live Preview!"
  },
  {
    title: "Step 6: Add 4 Keychain Pictures (HTML)",
    desc: "Go to 'index.html' and put these 4 keychain images INSIDE <section class=\"hero\"> right under 'your vibe'.",
    targetFile: "html",
    codeLabel: "index.html",
    code: `  <img src="images/hero-floating-1.png" class="float-item tl">
  <img src="images/hero-floating-2.png" class="float-item tr">
  <img src="images/hero-floating-3.png" class="float-item bl">
  <img src="images/hero-floating-4.png" class="float-item br">`,
    explain: [
      { word: 'class="float-item tl"', text: 'Gives each picture TWO nametags: "float-item" (for size) and "tl" (top-left corner).' },
      { word: 'tl, tr, bl, br', text: 'Short nicknames for Top-Left, Top-Right, Bottom-Left, and Bottom-Right!' }
    ],
    tip: "Want to see all available pictures? Click the 3rd icon (Picture frame) on the green bar!"
  },
  {
    title: "Step 7: Float & Squish Keychains (CSS)",
    desc: "Open 'style.css' to pin the 4 keychains to the corners, make them float, and make them squish when clicked!",
    targetFile: "css",
    codeLabel: "style.css",
    code: `@keyframes bob {
  0%, 100% { transform: translateY(0px) rotate(-6deg); }
  50% { transform: translateY(-14px) rotate(4deg); }
}

.hero {
  position: relative;
  max-width: 650px;
  margin: 0 auto;
  padding: 4rem 1rem;
}

.float-item {
  position: absolute;
  width: 115px;
  filter: drop-shadow(0 12px 16px rgba(0,0,0,0.16));
  animation: bob 3.5s ease-in-out infinite;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.float-item:active {
  transform: scale(0.85) !important;
  animation: none !important;
}

.tl { top: 0; left: 0; }
.tr { top: 0; right: 0; }
.bl { bottom: 0; left: 2%; }
.br { bottom: 0; right: 2%; }`,
    explain: [
      { word: 'position: relative & absolute', text: 'Relative sets the fence around .hero; absolute lets keychains float at exact corners inside it.' },
      { word: '@keyframes bob', text: 'An animation recipe that lifts keychains up 14px (-14px) and tilts them forever (infinite).' },
      { word: ':active { transform: scale(0.85); }', text: ':active happens the exact moment you click down—shrinking the keychain like a real switch!' }
    ],
    tip: "Click on any of the 4 floating keychains in Live Preview to test the squish effect!"
  },
  {
    title: "Step 8: New Arrivals Cards (HTML)",
    desc: "Open 'index.html' and add the green New Arrivals section with 3 product cards below </section>.",
    targetFile: "html",
    codeLabel: "index.html",
    code: `<section class="arrivals">
  <h2>NEW ARRIVALS</h2>
  <div class="cards">
    <div class="card">
      <img src="images/plain-clicker.png">
      <h3>Plain Clicker</h3>
      <p>RM 10.00</p>
    </div>
    <div class="card active">
      <img src="images/cat-paw-clicker.png">
Cat Paw Clicker
RM 14.00
Name Clicker
RM 16.00
, explain: [ { word: '<h2> and <h3>', text: 'Heading tags! <h2> is a section title, and <h3> is a smaller title for each product.' }, { word: '<p>RM 14.00</p>', text: '<p> stands for paragraph—used here to show each keychain price.' }, { word: 'class="card active"', text: 'Gives the middle Cat Paw card an extra "active" nametag so it starts bigger!' } ], tip: "You can customize the keychain names or RM prices right inside the tags!" }, { title: "Step 9: Style the Cards (CSS)", desc: "Open 'style.css' and paint the sage green banner and rounded product cards.", targetFile: "css", codeLabel: "style.css", code: .arrivals {
background-color: #9EB09A;
color: #FFFFFF;
padding: 3rem 1rem;
text-align: center;
}
.cards {
display: flex;
justify-content: center;
gap: 1.2rem;
margin-top: 1.5rem;
flex-wrap: wrap;
}
.card {
background: #B4C3B0;
padding: 1.2rem;
border-radius: 18px;
width: 170px;
cursor: pointer;
transition: all 0.3s ease;
}
.card.active {
transform: scale(1.1);
background: #C5D3C1;
box-shadow: 0 14px 26px rgba(0,0,0,0.16);
}
.card img {
width: 105px;
height: 105px;
object-fit: contain;
}, explain: [ { word: 'border-radius: 18px;', text: 'Rounds sharp square corners into smooth, friendly card corners.' }, { word: 'flex-wrap: wrap;', text: 'Lets cards automatically wrap onto a new row on small phone screens.' }, { word: 'transform: scale(1.1);', text: 'Grows the active card to 110% size so it stands out in the spotlight.' } ], tip: "Try changing border-radius to 50px for super round bubble cards!" }, { title: "Step 10: Clickable Spotlight Cards (JS)", desc: "Click the 'script.js' tab! JavaScript is the remote control that listens for clicks and moves the 'active' spotlight.", targetFile: "js", codeLabel: "script.js", code: const cards = document.querySelectorAll('.card');
cards.forEach(clickedCard => {
clickedCard.addEventListener('click', () => {
cards.forEach(c => c.classList.remove('active'));
clickedCard.classList.add('active');
});
});, explain: [ { word: "querySelectorAll('.card')", text: 'Finds all 3 product cards on your page and puts them in a list.' }, { word: "addEventListener('click', ...)", text: 'Tells the computer to listen for a mouse click on each card.' }, { word: "classList.remove & add", text: 'Removes "active" from all cards, then puts "active" onto the exact card you clicked!' } ], tip: "Press Click & Run ▶, then click the left or right product cards in Live Preview!" }, { title: "Step 11: Add a Page Footer (HTML)", desc: "Go back to 'index.html' and add a neat closing footer bar at the very bottom under STEP 11.", targetFile: "html", codeLabel: "index.html", code: 
Made by Me • Pocket Click 3D
© 2026
, explain: [ { word: '<footer>', text: 'The bottom strip of a webpage showing who built it.' }, { word: '&bull; and &copy;', text: '&bull; draws a middle dot (•) and &copy; draws the copyright symbol (©).' } ], tip: "Replace 'Made by Me' with your own name!" }, { title: "Step 12: Style Footer & Export! 🎉", desc: "Add the final CSS rule for your footer in 'style.css', then click 'Export HTML ↓' at the top right to save your website!", targetFile: "css", codeLabel: "style.css", code: .mini-footer {
max-width: 900px;
margin: 0 auto;
padding: 1.5rem 2rem;
display: flex;
justify-content: space-between;
font-size: 0.85rem;
color: #686E68;
}`,
explain: [
{ word: 'Congratulations!', text: 'You just built a real interactive website using HTML, CSS, and JavaScript!' },
{ word: 'Export HTML ↓', text: 'Click the Export HTML button at the top right to download your website file.' }
],
tip: "Double-click your downloaded .html file on your computer—it opens in Chrome like a real website!"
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
// FILE TAB & SIDEBAR SYNC
const fileItems = document.querySelectorAll('.file-item');
const tabBtns = document.querySelectorAll('.tab-btn');
function updateLineNumbers() {
const lines = editor.value.split('\n').length;
lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('
');
}
function switchFile(fileKey) {
currentFile = fileKey;
fileItems.forEach(el => el.classList.toggle('active', el.dataset.file === fileKey));
tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.file === fileKey));
editor.value = files[currentFile];
updateLineNumbers();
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
item.addEventListener('click', () => switchFile(item.dataset.file));
});
tabBtns.forEach(btn => {
btn.addEventListener('click', () => switchFile(btn.dataset.file));
});
// RENDER KID-FRIENDLY MISSION STEPS (1 of 12)
const instructionBody = document.getElementById('instructionBody');
const stepCounter = document.getElementById('stepCounter');
const prevStepBtn = document.getElementById('prevStepBtn');
const nextStepBtn = document.getElementById('nextStepBtn');
function renderStep() {
const s = steps[currentStep];
instructionBody.innerHTML = '';
const h3 = document.createElement('h3');
h3.textContent = s.title;
instructionBody.appendChild(h3);
const p = document.createElement('p');
p.textContent = s.desc;
instructionBody.appendChild(p);
// Code snippet with Copy button
const wrap = document.createElement('div');
wrap.className = 'snippet-wrap';
const copyBtn = document.createElement('button');
copyBtn.className = 'copy-mini-btn';
copyBtn.textContent = 'Copy ' + s.codeLabel;
copyBtn.addEventListener('click', () => {
navigator.clipboard.writeText(s.code);
switchFile(s.targetFile);
copyBtn.textContent = 'Copied! ✓';
setTimeout(() => { copyBtn.textContent = 'Copy ' + s.codeLabel; }, 1200);
});
const pre = document.createElement('pre');
pre.className = 'tut-snippet';
pre.textContent = s.code;
wrap.appendChild(copyBtn);
wrap.appendChild(pre);
instructionBody.appendChild(wrap);
// Kid-friendly breakdown of every line/concept
const ul = document.createElement('ul');
ul.className = 'kid-explain-list';
s.explain.forEach(item => {
const li = document.createElement('li');
const badge = document.createElement('div');
badge.className = 'kid-code-word';
badge.textContent = item.word;
const desc = document.createElement('div');
desc.textContent = item.text;
li.appendChild(badge);
li.appendChild(desc);
ul.appendChild(li);
});
instructionBody.appendChild(ul);
// Mini challenge tip
const tip = document.createElement('div');
tip.className = 'tip-box';
tip.textContent = '💡 ' + s.tip;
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
// KEYCHAIN GALLERY
const galleryGrid = document.getElementById('galleryGrid');
galleryImages.forEach(imgName => {
const card = document.createElement('div');
card.className = 'gallery-card';
card.innerHTML = '' + imgName + '';
card.addEventListener('click', () => {
navigator.clipboard.writeText('');
const label = card.querySelector('span');
label.textContent = 'Copied! ✓';
setTimeout(() => { label.textContent = imgName; }, 1200);
});
galleryGrid.appendChild(card);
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
// RESET STARTER CODE BUTTON
document.getElementById('resetBtn').addEventListener('click', () => {
if (confirm('Reset all 3 files back to the starting comment guides?')) {
files.html = starterTemplates.html;
files.css = starterTemplates.css;
files.js = starterTemplates.js;
switchFile('html');
runCode();
}
});
// DOWNLOAD PROJECT BUTTONS
function downloadProject() {
const blob = new Blob([buildFullHTML()], { type: 'text/html' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'my-pocket-click-website.html';
link.click();
}
document.getElementById('topDownloadBtn').addEventListener('click', downloadProject);
document.getElementById('drawerDownloadBtn').addEventListener('click', downloadProject);
runCode();
