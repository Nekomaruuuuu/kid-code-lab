const L = String.fromCharCode(60);
const R = String.fromCharCode(62);

const files = { html: "", css: "", js: "" };
const fileNames = { html: "index.html", css: "style.css", js: "script.js" };
let openTabs = ["html"];
let currentFile = "html";

const steps = [
  {
    title: "Step 1: The Webpage Skeleton (index.html)",
    desc: "Every real website starts with 4 basic setup tags. Type these exact lines into your blank index.html:",
    code: L + '!DOCTYPE html' + R + '\n' + L + 'html lang="en"' + R + '\n' + L + 'head' + R + '\n  ' + L + 'meta charset="UTF-8"' + R + '\n  ' + L + 'title' + R + 'Pocket Click' + L + '/title' + R + '\n' + L + '/head' + R + '\n' + L + 'body' + R + '\n\n' + L + '/body' + R + '\n' + L + '/html' + R,
    explain: [
      { word: "!DOCTYPE html", text: "Always Line 1! Tells the browser this file is a modern HTML5 webpage." },
      { word: "html lang=en", text: "The giant outer wrapper that holds your entire website in English." },
      { word: "head", text: "The invisible brain of the page. Settings inside head do not show on the main screen." },
      { word: "meta charset=UTF-8", text: "A character dictionary so symbols like arrows and emojis work properly." },
      { word: "title", text: "Sets the name shown on the browser tab at the very top of your window." },
      { word: "body", text: "The visible stage! Everything you want visitors to see MUST go inside body." }
    ],
    tip: "Press Click & Run. The preview is white right now because body is still empty!"
  },
  {
    title: "Step 2: Connect style.css to index.html",
    desc: "HTML builds the bricks, and CSS paints them. Put this line INSIDE head right after title and before /head:",
    code: '  ' + L + 'link rel="stylesheet" href="style.css"' + R,
    explain: [
      { word: "Where to put it:", text: "Put this INSIDE head right after /title and before /head because it is a setup setting." },
      { word: "link", text: "Connects two separate files together (it does not need a closing tag)." },
      { word: "rel=stylesheet", text: "rel stands for relationship—tells the browser that style.css is a paint/style file." },
      { word: "href=style.css", text: "Give the exact filename to load." }
    ],
    tip: "Your index.html is now linked to style.css!"
  },
  {
    title: "Step 3: Create the Top Header & Menu (index.html)",
    desc: "Now move your cursor INSIDE body and /body. Let us build the top navigation bar and add the left MENU button:",
    code: L + 'header class="top-bar"' + R + '\n  ' + L + 'div' + R + '&#9776; MENU' + L + '/div' + R + '\n' + L + '/header' + R,
    explain: [
      { word: "Where to put it:", text: "Type this INSIDE body because visitors need to see it on screen." },
      { word: "header class=top-bar", text: "Creates the top bar across the page and gives it a nametag called top-bar." },
      { word: "div", text: "div stands for Division (a box). Every div is a separate box that holds things." },
      { word: "&#9776;", text: "An HTML symbol code that draws the 3-line menu icon." }
    ],
    tip: "Press Click & Run—you will see MENU appear in the top-left corner!"
  },
  {
    title: "Step 4: Why Put Logo & Name INSIDE One div?",
    desc: "Type this INSIDE header right below the MENU div (and above /header):",
    code: '  ' + L + 'div class="brand-lockup"' + R + '\n    ' + L + 'img src="images/logo.png" class="brand-logo"' + R + '\n    ' + L + 'span class="brand-name"' + R + 'POCKET CLICK' + L + '/span' + R + '\n  ' + L + '/div' + R,
    explain: [
      { word: "Why put BOTH inside one div?", text: "Putting img and span inside one div glues them together as 1 middle group between MENU and ORDER!" },
      { word: "img src=images/logo.png", text: "Puts a picture on screen. src tells it to look inside the images folder for logo.png." },
      { word: "span vs div:", text: "div is a big structural box; span is a tiny inline wrapper just for short text like POCKET CLICK." }
    ],
    tip: "Press Run—the logo appears huge right now until we shrink it with CSS in Step 6!"
  },
  {
    title: "Step 5: Why Put ORDER Link OUTSIDE brand-lockup?",
    desc: "Type this line INSIDE header, right AFTER /div of brand-lockup and BEFORE /header:",
    code: '  ' + L + 'a href="#arrivals" class="order-link"' + R + 'ORDER &rarr;' + L + '/a' + R,
    explain: [
      { word: "Why OUTSIDE brand-lockup?", text: "Putting it outside makes it the 3rd separate item in header so CSS can push it to the far right." },
      { word: "a href=#arrivals", text: "a creates a clickable link. #arrivals tells the page to scroll down to id=arrivals." },
      { word: "&rarr;", text: "HTML code that draws a Right Arrow." }
    ],
    tip: "Your header now has 3 children inside it: 1) MENU div, 2) brand-lockup div, and 3) ORDER link."
  },
  {
    title: "Step 6: Paint & Align the Header (style.css)",
    desc: "Click the 2nd icon (Code Files) on the green bar and click style.css to open its tab! Type these rules into style.css:",
    code: 'body {\n  background-color: #F7F5F0;\n  font-family: "Times New Roman", serif;\n  margin: 0;\n}\n\n.top-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.2rem 2rem;\n}\n\n.brand-lockup {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.3rem;\n}\n\n.brand-logo {\n  width: 64px;\n  height: 64px;\n  object-fit: contain;\n}\n\n.brand-name {\n  font-weight: bold;\n  color: #FF7828;\n}\n\n.order-link {\n  color: #252825;\n  text-decoration: none;\n  border-bottom: 1px solid #252825;\n}',
    explain: [
      { word: "body { ... }", text: "No dot before body because body is a real HTML tag name, not a class nametag!" },
      { word: ".top-bar (with a dot)", text: "A dot (.) means look for class=top-bar. display: flex lines up its 3 children in a row." },
      { word: "justify-content: space-between;", text: "Pushes MENU left, brand-lockup center, and ORDER right!" },
      { word: "flex-direction: column;", text: "Inside brand-lockup, stacks the logo vertically on top of POCKET CLICK." }
    ],
    tip: "Press Click & Run! Watch the huge logo shrink and snap neatly into the center."
  },
  {
    title: "Step 7: Add Hero Title Section (index.html)",
    desc: "Click back to index.html! Type this BELOW /header (still inside body):",
    code: L + 'section class="hero"' + R + '\n  ' + L + 'span class="line-top"' + R + 'CLICK' + L + '/span' + R + '\n  ' + L + 'span class="line-bottom"' + R + 'your vibe' + L + '/span' + R + '\n' + L + '/section' + R,
    explain: [
      { word: "Where to put it:", text: "Below /header and above /body so it appears underneath the top navigation bar." },
      { word: "section class=hero", text: "Divides your webpage into clear chapters (Header chapter, Hero chapter, Products chapter)." },
      { word: "Why two span tags?", text: "Giving CLICK and your vibe separate nametags lets us give them two different fonts and colors!" }
    ],
    tip: "Press Click & Run to see CLICK and your vibe appear on screen."
  },
  {
    title: "Step 8: Load Custom Fonts & Style Hero (style.css)",
    desc: "Click the style.css tab and add these rules at the bottom of style.css:",
    code: '@font-face {\n  font-family: "Acidrop";\n  src: url("fonts/Acidrop Demo.ttf") format("truetype");\n}\n\n@font-face {\n  font-family: "SuperBubble";\n  src: url("fonts/Super Bubble.ttf") format("truetype");\n}\n\n.hero {\n  text-align: center;\n  padding: 3rem 1rem;\n  position: relative;\n  max-width: 650px;\n  margin: 0 auto;\n}\n\n.line-top {\n  display: block;\n  font-family: "Acidrop", sans-serif;\n  font-size: 4.5rem;\n  color: #E85432;\n}\n\n.line-bottom {\n  display: block;\n  font-family: "SuperBubble", sans-serif;\n  font-size: 3rem;\n  color: #6E8C69;\n}',
    explain: [
      { word: "@font-face", text: "Teaches the browser how to load custom .ttf font files from your fonts/ folder." },
      { word: "display: block;", text: "Forces CLICK and your vibe onto separate lines!" },
      { word: "position: relative;", text: "Sets an invisible fence around .hero so our 4 floating keychains in Step 10 stay inside this box." }
    ],
    tip: "Press Click & Run to see your custom droplet and bubble fonts!"
  },
  {
    title: "Step 9: Liquid Hover Color Sweep (style.css)",
    desc: "Add this at the bottom of style.css so touching CLICK or your vibe pours the opposite color across the letters:",
    code: '.line-top, .line-bottom {\n  background-size: 240% 100%;\n  background-position: 100% 0;\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  transition: background-position 0.7s ease;\n  cursor: pointer;\n}\n\n.line-top {\n  background-image: linear-gradient(120deg, #6E8C69 45%, #E85432 55%);\n}\n\n.line-bottom {\n  background-image: linear-gradient(120deg, #E85432 45%, #6E8C69 55%);\n}\n\n.line-top:hover, .line-bottom:hover {\n  background-position: 0% 0;\n}',
    explain: [
      { word: "linear-gradient(...)", text: "Creates a 2-color paint sheet behind the text (half sage green, half orange-red)." },
      { word: "background-clip: text;", text: "Uses the letter shapes like a cookie cutter so the paint only shows inside the letters!" },
      { word: ":hover", text: "Activates ONLY when your mouse pointer touches the element." }
    ],
    tip: "Press Click & Run and move your mouse over CLICK and your vibe!"
  },
  {
    title: "Step 10: Add 4 Keychains INSIDE Hero (index.html)",
    desc: "Click index.html! Type these 4 img tags INSIDE section class=hero (right below your vibe and above /section):",
    code: '  ' + L + 'img src="images/hero-floating-1.png" class="float-item tl"' + R + '\n  ' + L + 'img src="images/hero-floating-2.png" class="float-item tr"' + R + '\n  ' + L + 'img src="images/hero-floating-3.png" class="float-item bl"' + R + '\n  ' + L + 'img src="images/hero-floating-4.png" class="float-item br"' + R,
    explain: [
      { word: "Why INSIDE section class=hero?", text: "Because .hero has position: relative (our fence), putting images inside it lets CSS pin them to the 4 corners!" },
      { word: "tl, tr, bl, br", text: "Short nicknames for Top-Left, Top-Right, Bottom-Left, and Bottom-Right." }
    ],
    tip: "Click the 3rd icon (Picture frame) on the green bar to see all 10 keychain pictures!"
  },
  {
    title: "Step 11: Float & Squish Keychains (style.css)",
    desc: "Open style.css and add this at the bottom so the 4 keychains float and squish down when clicked:",
    code: '@keyframes bob {\n  0%, 100% { transform: translateY(0px) rotate(-6deg); }\n  50% { transform: translateY(-14px) rotate(4deg); }\n}\n\n.float-item {\n  position: absolute;\n  width: 115px;\n  filter: drop-shadow(0 12px 16px rgba(0,0,0,0.16));\n  animation: bob 3.5s ease-in-out infinite;\n  cursor: pointer;\n  transition: transform 0.15s ease;\n}\n\n.float-item:active {\n  transform: scale(0.85) !important;\n  animation: none !important;\n}\n\n.tl { top: 0; left: 0; }\n.tr { top: 0; right: 0; }\n.bl { bottom: 0; left: 2%; }\n.br { bottom: 0; right: 2%; }',
    explain: [
      { word: "position: absolute;", text: "Lets us place each keychain at exact coordinates (top: 0; left: 0;) inside .hero." },
      { word: "@keyframes bob", text: "An animation recipe that floats keychains up 14px and tilts them forever." },
      { word: ":active", text: "Triggers the exact split-second you click down—squishing the keychain to 85%!" }
    ],
    tip: "Press Click & Run and click the floating keychains in Live Preview!"
  },
  {
    title: "Step 12: Add New Arrivals Cards (index.html)",
    desc: "Open index.html! Type this new section BELOW /section of the hero (above /body):",
    code: L + 'section id="arrivals" class="arrivals"' + R + '\n  ' + L + 'h2' + R + 'NEW ARRIVALS' + L + '/h2' + R + '\n  ' + L + 'div class="cards"' + R + '\n    ' + L + 'div class="card"' + R + '\n      ' + L + 'img src="images/plain-clicker.png"' + R + '\n      ' + L + 'h3' + R + 'Plain Clicker' + L + '/h3' + R + '\n      ' + L + 'p' + R + 'RM 10.00' + L + '/p' + R + '\n    ' + L + '/div' + R + '\n    ' + L + 'div class="card active"' + R + '\n      ' + L + 'img src="images/cat-paw-clicker.png"' + R + '\n      ' + L + 'h3' + R + 'Cat Paw Clicker' + L + '/h3' + R + '\n      ' + L + 'p' + R + 'RM 14.00' + L + '/p' + R + '\n    ' + L + '/div' + R + '\n    ' + L + 'div class="card"' + R + '\n      ' + L + 'img src="images/name-clicker.png"' + R + '\n      ' + L + 'h3' + R + 'Name Clicker' + L + '/h3' + R + '\n      ' + L + 'p' + R + 'RM 16.00' + L + '/p' + R + '\n    ' + L + '/div' + R + '\n  ' + L + '/div' + R + '\n' + L + '/section' + R,
    explain: [
      { word: "id=arrivals", text: "Matches href=#arrivals from Step 5! Clicking ORDER at the top scrolls smoothly here." },
      { word: "Why 3 separate card divs?", text: "Each product needs its own card box so its picture, title, and price stay stacked together as one unit." }
    ],
    tip: "Notice how every div opens before a product and closes with /div after its price!"
  },
  {
    title: "Step 13: Style the Product Cards (style.css)",
    desc: "Open style.css and add these rules at the bottom to paint the sage green banner and product cards:",
    code: '.arrivals {\n  background-color: #9EB09A;\n  color: #FFFFFF;\n  padding: 3rem 1rem;\n  text-align: center;\n}\n\n.cards {\n  display: flex;\n  justify-content: center;\n  gap: 1.2rem;\n  margin-top: 1.5rem;\n  flex-wrap: wrap;\n}\n\n.card {\n  background: #B4C3B0;\n  padding: 1.2rem;\n  border-radius: 18px;\n  width: 170px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n\n.card.active {\n  transform: scale(1.1);\n  background: #C5D3C1;\n  box-shadow: 0 14px 26px rgba(0,0,0,0.16);\n}\n\n.card img {\n  width: 105px;\n  height: 105px;\n  object-fit: contain;\n}',
    explain: [
      { word: ".cards { display: flex; }", text: "Lines the 3 product card boxes up side-by-side in a row." },
      { word: ".card.active (no space)", text: "Targets an element that has BOTH class=card AND class=active—growing it to 110%!" }
    ],
    tip: "Press Click & Run to see your 3 keychain cards on the sage green band!"
  },
  {
    title: "Step 14: Connect & Write JavaScript (index.html + script.js)",
    desc: "First, in index.html right above /body, add the script tag. Then click the 2nd icon (Code Files) on the green bar, open script.js, and type the JS:",
    code: '// 1. Put this line in index.html right above /body:\n' + L + 'script src="script.js"' + R + L + '/script' + R + '\n\n// 2. Put this code inside script.js:\nconst cards = document.querySelectorAll(".card");\n\ncards.forEach(clickedCard => {\n  clickedCard.addEventListener("click", () => {\n    cards.forEach(c => c.classList.remove("active"));\n    clickedCard.classList.add("active");\n  });\n});',
    explain: [
      { word: "Why put script right above /body?", text: "Because the browser reads top-to-bottom! Putting script at the bottom ensures all 3 HTML cards exist first." },
      { word: "addEventListener(click, ...)", text: "Listens for a click on each card, removes active from all cards, and adds active to the clicked card!" }
    ],
    tip: "Press Click & Run, then click the left or right product cards in Live Preview!"
  },
  {
    title: "Step 15: Add the Bottom Footer (index.html)",
    desc: "In index.html, type this footer right above script src=script.js:",
    code: L + 'footer class="mini-footer"' + R + '\n  ' + L + 'span' + R + 'Made by Me &bull; Pocket Click 3D' + L + '/span' + R + '\n  ' + L + 'span' + R + '&copy; 2026' + L + '/span' + R + '\n' + L + '/footer' + R,
    explain: [
      { word: "footer", text: "Creates the closing bar at the bottom of your webpage." },
      { word: "&bull; and &copy;", text: "Draws a bullet dot and the copyright symbol." }
    ],
    tip: "Replace Made by Me with your own name!"
  },
  {
    title: "Step 16: Style Footer & Export Website!",
    desc: "Add this final rule at the bottom of style.css, press Click & Run, and click Export HTML at the top right to save your real website!",
code: '.mini-footer {\n  max-width: 900px;\n  margin: 0 auto;\n  padding: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.85rem;\n  color: #686E68;\n  border-top: 1px solid #E4E0D6;\n}',
explain: [
{ word: "You Built It From Line 1!", text: "Every single tag from !DOCTYPE html to /html was written by you!" }
],
tip: "Click Export HTML at the top right to download your finished .html webpage!"
}
];
---

### Part 3 of 3: Editor Logic (Paste Right Below Part 2)
Press `Enter` right under `];` at the bottom of Part 2 and paste **Part 3**:

```javascript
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
  let doc = files.html || "";
  const baseTag = L + 'base href="' + window.location.href + '"' + R;
  const styleTag = L + 'style' + R + '\n' + files.css + '\n' + L + '/style' + R;
  const scriptTag = L + 'script' + R + '\n' + files.js + '\n' + L + '/script' + R;

  if (doc.includes(L + 'head' + R)) {
    doc = doc.replace(L + 'head' + R, L + 'head' + R + '\n  ' + baseTag);
  } else {
    doc = baseTag + '\n' + doc;
  }

  const linkRegex = new RegExp(L + 'link[^>]*href=["\']style\\.css["\'][^>]*' + R, 'i');
  doc = doc.replace(linkRegex, styleTag);

  const scriptRegex = new RegExp(L + 'script[^>]*src=["\']script\\.js["\'][^>]*' + R + '\\s*' + L + '/script' + R, 'i');
  doc = doc.replace(scriptRegex, scriptTag);

  return doc;
}

function runCode() { preview.srcdoc = buildFullHTML(); }
document.getElementById("runBtn").addEventListener("click", runCode);
document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Clear all 3 files back to blank?")) {
    files.html = ""; files.css = ""; files.js = "";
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
