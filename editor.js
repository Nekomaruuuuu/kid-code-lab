const starterTemplates = {
  html: "<!-- POCKET CLICK STUDIO -->\n<!-- Follow Steps 1 to 10 on the left! -->\n\n<!-- STEP 1: Top Header goes below -->\n\n\n<!-- STEP 3: Hero Title goes below -->\n\n\n<!-- STEP 5: 4 Floating Keychains go below -->\n\n\n<!-- STEP 7: New Arrivals Cards go below -->\n\n\n<!-- STEP 9: Bottom Footer goes below -->\n",
  css: "/* STYLE.CSS: Paint, Fonts & Animations */\n\n/* STEP 2: Page & Header styles go below */\n\n\n/* STEP 4: Custom fonts & Liquid Hover go below */\n\n\n/* STEP 6: Floating Keychains animation goes below */\n\n\n/* STEP 8: Product Cards styles go below */\n\n\n/* STEP 10: Footer styles go below */\n",
  js: "// SCRIPT.JS: Your Website Remote Control\n\n// BONUS: Interactive JavaScript goes below!\n"
};

const files = { html: starterTemplates.html, css: starterTemplates.css, js: starterTemplates.js };
const fileNames = { html: "index.html", css: "style.css", js: "script.js" };
let openTabs = ["html"];
let currentFile = "html";

const L = String.fromCharCode(60);
const R = String.fromCharCode(62);

const steps = [
  {
    title: "Step 1: Build the Top Bar (index.html)",
    desc: "HTML works like LEGO bricks! Every opening tag needs a closing tag. Type this under STEP 1 in index.html:",
    code: L + 'header class="top-bar"' + R + '\n  ' + L + 'div' + R + '&#9776; MENU' + L + '/div' + R + '\n  ' + L + 'div class="brand-lockup"' + R + '\n    ' + L + 'img src="images/logo.png" class="brand-logo"' + R + '\n    ' + L + 'span class="brand-name"' + R + 'POCKET CLICK' + L + '/span' + R + '\n  ' + L + '/div' + R + '\n  ' + L + 'a href="#arrivals" class="order-link"' + R + 'ORDER &rarr;' + L + '/a' + R + '\n' + L + '/header' + R,
    explain: [
      { word: "header", text: "Creates the top strip of your website." },
      { word: "&#9776; and &rarr;", text: "Secret symbol codes that draw 3 menu lines and a right arrow." },
      { word: "img src=...", text: "Puts your orange C logo picture onto the page." }
    ],
    tip: "Type this under STEP 1 in index.html, then click Click & Run!"
  },
  {
    title: "Step 2: Paint the Top Bar (style.css)",
    desc: "Click the 2nd icon (Code Files) on the green bar and click style.css to unlock its tab! Type this under STEP 2:",
    code: 'body { background: #F7F5F0; font-family: "Times New Roman", serif; margin: 0; }\n.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 2rem; }\n.brand-lockup { display: flex; flex-direction: column; align-items: center; gap: 0.3rem; }\n.brand-logo { width: 64px; height: 64px; object-fit: contain; }\n.brand-name { font-weight: bold; color: #FF7828; }\n.order-link { color: #252825; text-decoration: none; border-bottom: 1px solid #252825; }',
    explain: [
      { word: "display: flex", text: "Lines items up side-by-side in a neat row." },
      { word: "flex-direction: column", text: "Stacks the orange C logo directly on top of POCKET CLICK." },
      { word: "width: 64px", text: "Shrinks the logo down so it fits neatly in the header." }
    ],
    tip: "Press Click & Run to see your balanced top bar!"
  },
  {
    title: "Step 3: Add Big Hero Title (index.html)",
    desc: "Click back to index.html and type this under STEP 3:",
    code: L + 'section class="hero"' + R + '\n  ' + L + 'span class="line-top"' + R + 'CLICK' + L + '/span' + R + '\n  ' + L + 'span class="line-bottom"' + R + 'your vibe' + L + '/span' + R + '\n' + L + '/section' + R,
    explain: [
      { word: "section", text: "Creates a big showcase section box on your page." },
      { word: "line-top & line-bottom", text: "Nametags so we can give each line its own custom font and color." }
    ],
    tip: "You can change CLICK and your vibe to any words you like!"
  },
  {
    title: "Step 4: Custom Fonts & Liquid Hover (style.css)",
    desc: "Click style.css and type this under STEP 4 to load Acidrop and Super Bubble fonts with hover color waves:",
    code: '@font-face { font-family: "Acidrop"; src: url("fonts/Acidrop Demo.ttf") format("truetype"); }\n@font-face { font-family: "SuperBubble"; src: url("fonts/Super Bubble.ttf") format("truetype"); }\n.hero { text-align: center; padding: 3rem 1rem; position: relative; max-width: 650px; margin: 0 auto; }\n.line-top { display: block; font-family: "Acidrop", sans-serif; font-size: 4.5rem; background: linear-gradient(120deg, #6E8C69 45%, #E85432 55%); background-size: 240% 100%; background-position: 100% 0; -webkit-background-clip: text; color: transparent; transition: 0.7s ease; cursor: pointer; }\n.line-top:hover { background-position: 0% 0; }\n.line-bottom { display: block; font-family: "SuperBubble", sans-serif; font-size: 3rem; background: linear-gradient(120deg, #E85432 45%, #6E8C69 55%); background-size: 240% 100%; background-position: 100% 0; -webkit-background-clip: text; color: transparent; transition: 0.7s ease; cursor: pointer; }\n.line-bottom:hover { background-position: 0% 0; }',
    explain: [
      { word: "@font-face", text: "Loads your custom .ttf fonts from the fonts folder." },
      { word: "background-clip: text", text: "Uses the letters like a cookie cutter to show the 2-color gradient inside." },
      { word: ":hover", text: "Slides the opposite color across the text when your mouse touches it." }
    ],
    tip: "Press Run, then hover your mouse over CLICK and your vibe!"
  },
  {
    title: "Step 5: Add 4 Floating Keychains (index.html)",
    desc: "In index.html, put these 4 keychain pictures INSIDE section class=hero right below your vibe:",
    code: '  ' + L + 'img src="images/hero-floating-1.png" class="float-item tl"' + R + '\n  ' + L + 'img src="images/hero-floating-2.png" class="float-item tr"' + R + '\n  ' + L + 'img src="images/hero-floating-3.png" class="float-item bl"' + R + '\n  ' + L + 'img src="images/hero-floating-4.png" class="float-item br"' + R,
    explain: [
      { word: "tl, tr, bl, br", text: "Short nicknames for Top-Left, Top-Right, Bottom-Left, and Bottom-Right corners!" }
    ],
    tip: "Check the 3rd icon on the green bar to preview all 10 keychain pictures!"
  },
  {
    title: "Step 6: Float & Squish Animation (style.css)",
    desc: "In style.css, add this under STEP 6 so the 4 keychains float and squish when clicked:",
    code: '@keyframes bob { 0%, 100% { transform: translateY(0px) rotate(-6deg); } 50% { transform: translateY(-14px) rotate(4deg); } }\n.float-item { position: absolute; width: 115px; filter: drop-shadow(0 12px 16px rgba(0,0,0,0.16)); animation: bob 3.5s ease-in-out infinite; cursor: pointer; transition: 0.15s; }\n.float-item:active { transform: scale(0.85) !important; animation: none !important; }\n.tl { top: 0; left: 0; } .tr { top: 0; right: 0; } .bl { bottom: 0; left: 2%; } .br { bottom: 0; right: 2%; }',
    explain: [
      { word: "@keyframes bob", text: "Animation recipe that lifts the keychains up and tilts them forever." },
      { word: ":active", text: "Shrinks the keychain to 85% the split-second you click down!" }
    ],
    tip: "Press Run and click the floating keychains in Live Preview!"
  },
  {
    title: "Step 7: New Arrivals Cards (index.html)",
    desc: "In index.html, add the sage green product showcase under STEP 7:",
    code: L + 'section id="arrivals" class="arrivals"' + R + '\n  ' + L + 'h2' + R + 'NEW ARRIVALS' + L + '/h2' + R + '\n  ' + L + 'div class="cards"' + R + '\n    ' + L + 'div class="card"' + R + L + 'img src="images/plain-clicker.png"' + R + L + 'h3' + R + 'Plain Clicker' + L + '/h3' + R + L + 'p' + R + 'RM 10.00' + L + '/p' + R + L + '/div' + R + '\n    ' + L + 'div class="card active"' + R + L + 'img src="images/cat-paw-clicker.png"' + R + L + 'h3' + R + 'Cat Paw Clicker' + L + '/h3' + R + L + 'p' + R + 'RM 14.00' + L + '/p' + R + L + '/div' + R + '\n    ' + L + 'div class="card"' + R + L + 'img src="images/name-clicker.png"' + R + L + 'h3' + R + 'Name Clicker' + L + '/h3' + R + L + 'p' + R + 'RM 16.00' + L + '/p' + R + L + '/div' + R + '\n  ' + L + '/div' + R + '\n' + L + '/section' + R,
    explain: [
      { word: "card active", text: "Starts the Cat Paw Clicker larger in the middle spotlight." }
    ],
    tip: "Feel free to customize the RM prices!"
  },
  {
    title: "Step 8: Style Product Cards (style.css)",
    desc: "In style.css, paint the sage green banner and cards under STEP 8:",
    code: '.arrivals { background: #9EB09A; color: #FFF; padding: 3rem 1rem; text-align: center; }\n.cards { display: flex; justify-content: center; gap: 1.2rem; margin-top: 1.5rem; flex-wrap: wrap; }\n.card { background: #B4C3B0; padding: 1.2rem; border-radius: 18px; width: 170px; cursor: pointer; transition: 0.3s; }\n.card.active { transform: scale(1.1); background: #C5D3C1; }\n.card img { width: 105px; height: 105px; object-fit: contain; }',
    explain: [
      { word: "border-radius: 18px", text: "Rounds sharp corners into smooth friendly card edges." }
    ],
    tip: "Press Click & Run to see your 3 cards!"
  },
  {
    title: "Step 9: Add Footer (index.html)",
    desc: "In index.html, add a footer at the bottom under STEP 9:",
    code: L + 'footer class="mini-footer"' + R + '\n  ' + L + 'span' + R + 'Made by Me &bull; Pocket Click' + L + '/span' + R + '\n  ' + L + 'span' + R + '&copy; 2026' + L + '/span' + R + '\n' + L + '/footer' + R,
    explain: [
      { word: "footer", text: "Creates the closing strip at the bottom of the webpage." }
    ],
    tip: "Put your own name in place of Made by Me!"
  },
  {
    title: "Step 10: Style Footer & Interactive JS!",
    desc: "Style your footer in style.css, then unlock script.js (2nd icon on left) to make the product cards clickable!",
    code: '/* In style.css: */\n.mini-footer { max-width: 900px; margin: 0 auto; padding: 1.5rem; display: flex; justify-content: space-between; color: #686E68; }\n\n// In script.js:\nconst cards = document.querySelectorAll(".card");\ncards.forEach(c => c.addEventListener("click", () => {\n  cards.forEach(x => x.classList.remove("active"));\n  c.classList.add("active");\n}));',
    explain: [
      { word: "addEventListener", text: "Makes the cards switch spotlight whenever you click them!" }
    ],
    tip: "Click Export HTML at the top right to download your finished website!"
  }
];

const galleryImages = ["logo.png", "hero-floating-1.png", "hero-floating-2.png", "hero-floating-3.png", "hero-floating-4.png", "plain-clicker.png", "cat-paw-clicker.png", "name-clicker.png", "detail-1.png", "detail-2.png"];
let currentStep = 0;

const editor = document.getElementById("codeEditor");
const lineNumbers = document.getElementById("lineNumbers");
const preview = document.getElementById("livePreview");
const workspace = document.getElementById("workspace");
const editorTabsContainer = document.getElementById("editorTabs");
const fileItems = document.querySelectorAll(".file-item");

document.querySelectorAll(".rail-btn[data-panel]").forEach(btn => {
  btn.addEventListener("click", () => {
    workspace.classList.remove("collapsed");
    document.querySelectorAll(".rail-btn[data-panel]").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".drawer-pane").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("pane-" + btn.dataset.panel).classList.add("active");
  });
});

document.getElementById("collapseBtn").addEventListener("click", () => workspace.classList.toggle("collapsed"));

function updateLineNumbers() {
  const count = editor.value.split("\n").length;
  let text = "";
  for (let i = 1; i <= count; i++) text += i + "\n";
  lineNumbers.textContent = text;
}

function renderTabs() {
  editorTabsContainer.innerHTML = "";
  openTabs.forEach(fileKey => {
    const tab = document.createElement("button");
    tab.className = "tab-btn" + (fileKey === currentFile ? " active" : "");
    tab.textContent = fileNames[fileKey];
    if (fileKey !== "html") {
      const x = document.createElement("span");
      x.textContent = " ×";
      x.style.marginLeft = "6px";
      x.addEventListener("click", e => {
        e.stopPropagation();
        openTabs = openTabs.filter(t => t !== fileKey);
        if (currentFile === fileKey) switchFile(openTabs[openTabs.length - 1]);
        else renderTabs();
      });
      tab.appendChild(x);
    }
    tab.addEventListener("click", () => switchFile(fileKey));
    editorTabsContainer.appendChild(tab);
  });
}

function switchFile(fileKey) {
  if (!openTabs.includes(fileKey)) openTabs.push(fileKey);
  currentFile = fileKey;
  fileItems.forEach(el => el.classList.toggle("active", el.dataset.file === fileKey));
  editor.value = files[currentFile];
  updateLineNumbers();
  renderTabs();
}

switchFile("html");
editor.addEventListener("input", () => { files[currentFile] = editor.value; updateLineNumbers(); });
editor.addEventListener("scroll", () => { lineNumbers.scrollTop = editor.scrollTop; });
fileItems.forEach(item => item.addEventListener("click", () => switchFile(item.dataset.file)));

const instructionBody = document.getElementById("instructionBody");
const stepCounter = document.getElementById("stepCounter");
const prevStepBtn = document.getElementById("prevStepBtn");
const nextStepBtn = document.getElementById("nextStepBtn");

function renderStep() {
  const s = steps[currentStep];
  instructionBody.innerHTML = "";
  const h3 = document.createElement("h3"); h3.textContent = s.title; instructionBody.appendChild(h3);
  const p = document.createElement("p"); p.textContent = s.desc; instructionBody.appendChild(p);
  const pre = document.createElement("pre"); pre.className = "tut-snippet"; pre.textContent = s.code; instructionBody.appendChild(pre);
  const ul = document.createElement("ul"); ul.className = "kid-explain-list";
  s.explain.forEach(item => {
    const li = document.createElement("li");
    const b = document.createElement("div"); b.className = "kid-code-word"; b.textContent = item.word;
    const d = document.createElement("div"); d.textContent = item.text;
    li.appendChild(b); li.appendChild(d); ul.appendChild(li);
  });
  instructionBody.appendChild(ul);
  const tip = document.createElement("div"); tip.className = "tip-box"; tip.textContent = "Tip: " + s.tip; instructionBody.appendChild(tip);
  stepCounter.textContent = (currentStep + 1) + " of " + steps.length;
  prevStepBtn.disabled = currentStep === 0;
  nextStepBtn.disabled = currentStep === steps.length - 1;
}

prevStepBtn.addEventListener("click", () => { if (currentStep > 0) { currentStep--; renderStep(); } });
nextStepBtn.addEventListener("click", () => { if (currentStep < steps.length - 1) { currentStep++; renderStep(); } });
renderStep();

const galleryGrid = document.getElementById("galleryGrid");
galleryImages.forEach(imgName => {
  const card = document.createElement("div"); card.className = "gallery-card";
  const img = document.createElement("img"); img.src = "images/" + imgName;
  const span = document.createElement("span"); span.textContent = "images/" + imgName;
  card.appendChild(img); card.appendChild(span); galleryGrid.appendChild(card);
});

function buildFullHTML() {
  return L + "!DOCTYPE html" + R + "\n" + L + "html" + R + "\n" + L + "head" + R + "\n" + L + 'base href="' + window.location.href + '"' + R + "\n" + L + "style" + R + "\n" + files.css + "\n" + L + "/style" + R + "\n" + L + "/head" + R + "\n" + L + "body" + R + "\n" + files.html + "\n" + L + "script" + R + "\n" + files.js + "\n" + L + "/script" + R + "\n" + L + "/body" + R + "\n" + L + "/html" + R;
}

function runCode() { preview.srcdoc = buildFullHTML(); }
document.getElementById("runBtn").addEventListener("click", runCode);
document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Reset all 3 files back to the starting comment guides?")) {
    files.html = starterTemplates.html; files.css = starterTemplates.css; files.js = starterTemplates.js;
    openTabs = ["html"]; switchFile("html"); runCode();
  }
});

function downloadProject() {
  const blob = new Blob([buildFullHTML()], { type: "text/html" });
const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = "my-pocket-click-website.html"; link.click();
}
document.getElementById("topDownloadBtn").addEventListener("click", downloadProject);
document.getElementById("drawerDownloadBtn").addEventListener("click", downloadProject);
runCode();
