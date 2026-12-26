// 1. COMMENT-GUIDED STARTER FILES
const starterTemplates = {
  html: [
    "\x3C!-- ========================================== --\x3E",
    "\x3C!-- POCKET CLICK STUDIO: Follow Steps 1 to 20! --\x3E",
    "\x3C!-- ========================================== --\x3E",
    "",
    "\x3C!-- STEP 1-3: Top Navigation Bar (\x3Cheader\x3E) goes below --\x3E",
    "",
    "",
    "\x3C!-- STEP 5-9: Hero Title & 4 Keychains (\x3Csection class=\"hero\"\x3E) goes below --\x3E",
    "",
    "",
    "\x3C!-- STEP 11-12: New Arrivals Cards (\x3Csection class=\"arrivals\"\x3E) goes below --\x3E",
    "",
    "",
    "\x3C!-- STEP 15-16: About Collage & Watermark (\x3Csection class=\"about\"\x3E) goes below --\x3E",
    "",
    "",
    "\x3C!-- STEP 18: Bottom Footer (\x3Cfooter\x3E) goes below --\x3E",
    ""
  ].join("\n"),

  css: [
    "/* ========================================== */",
    "/* STYLE.CSS: Paint, Fonts & Animations       */",
    "/* ========================================== */",
    "",
    "/* STEP 4: Page background & Top Bar styles go below */",
    "",
    "",
    "/* STEP 6-8: Custom fonts, Hero Title & Liquid Hover go below */",
    "",
    "",
    "/* STEP 10: 4 Floating Keychains animation goes below */",
    "",
    "",
    "/* STEP 13: New Arrivals sage green cards go below */",
    "",
    "",
    "/* STEP 17: About cat-paw collage & CLICKS watermark go below */",
    "",
    "",
    "/* STEP 19: Bottom footer styles go below */",
    ""
  ].join("\n"),

  js: [
    "// ==========================================",
    "// SCRIPT.JS: Your Website's Remote Control",
    "// ==========================================",
    "",
    "// STEP 14 & 20: Interactive JavaScript goes below!",
    ""
  ].join("\n")
};

const files = {
  html: starterTemplates.html,
  css: starterTemplates.css,
  js: starterTemplates.js
};

const fileNames = {
  html: "index.html",
  css: "style.css",
  js: "script.js"
};

let openTabs = ["html"];
let currentFile = "html";

// 2. 20 DETAILED MICRO-STEPS FOR KIDS (Ages 8-17)
const steps = [
  {
    title: "Step 1: Create the Top Bar Box (index.html)",
    desc: "HTML works like LEGO bricks! An opening tag \x3Cheader\x3E and closing tag \x3C/header\x3E act like two slices of bread around a sandwich. Type this under STEP 1-3 in index.html:",
    code: "\x3Cheader class=\"top-bar\"\x3E\n  \x3Cdiv\x3E&#9776; MENU\x3C/div\x3E\n\x3C/header\x3E",
    explain: [
      { word: "\x3Cheader class=\"top-bar\"\x3E", text: "Creates the top strip of your website and gives it a nametag called top-bar." },
      { word: "\x3Cdiv\x3E", text: "A small invisible box used to hold words or pictures." },
      { word: "&#9776;", text: "A secret computer code that draws three horizontal menu lines." },
      { word: "\x3C/header\x3E", text: "The forward slash (/) closes the header box so the browser knows it ends here." }
    ],
    tip: "Type these 3 lines in index.html, then click Click & Run at the top right!"
  },
  {
    title: "Step 2: Add the Brand Logo & Name (index.html)",
    desc: "Now put your orange C logo and shop name inside \x3Cheader\x3E right below the MENU line:",
    code: "  \x3Cdiv class=\"brand-lockup\"\x3E\n    \x3Cimg src=\"images/logo.png\" class=\"brand-logo\"\x3E\n    \x3Cspan class=\"brand-name\"\x3EPOCKET CLICK\x3C/span\x3E\n  \x3C/div\x3E",
    explain: [
      { word: "class=\"brand-lockup\"", text: "A container box that groups your logo and shop name together so they stay centered." },
      { word: "\x3Cimg\x3E", text: "Short for image—puts a picture on your webpage (it does not need a closing tag!)." },
      { word: "src=\"images/logo.png\"", text: "src stands for source—tells the browser to look inside the images folder for logo.png." },
      { word: "\x3Cspan\x3EPOCKET CLICK\x3C/span\x3E", text: "Wraps a short word so we can paint it orange-red later." }
    ],
    tip: "Press Click & Run—you will see your logo appear (it looks huge right now until we shrink it in Step 4!)."
  },
  {
    title: "Step 3: Add the Order Link (index.html)",
    desc: "Add a clickable ORDER link on the right side of the top bar (right above \x3C/header\x3E):",
    code: "  \x3Ca href=\"#arrivals\" class=\"order-link\"\x3EORDER &rarr;\x3C/a\x3E",
    explain: [
      { word: "\x3Ca href=\"#arrivals\"\x3E", text: "\x3Ca\x3E stands for anchor (a clickable link). href=#arrivals jumps down to the products section!" },
      { word: "&rarr;", text: "Secret symbol code for Right Arrow." }
    ],
    tip: "Check that all 3 items (MENU, logo group, and ORDER) are inside \x3Cheader\x3E...\x3C/header\x3E."
  },
  {
    title: "Step 4: Unlock & Paint style.css",
    desc: "Click the 2nd icon (Code Files) on the green bar and click style.css to open its tab! Then type these paint and layout rules under STEP 4:",
    code: "body {\n  background-color: #F7F5F0;\n  font-family: \"Times New Roman\", serif;\n  margin: 0;\n}\n\n.top-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.2rem 2rem;\n}\n\n.brand-lockup {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.3rem;\n}\n\n.brand-logo {\n  width: 64px;\n  height: 64px;\n  object-fit: contain;\n}\n\n.brand-name {\n  font-weight: bold;\n  color: #FF7828;\n}\n\n.order-link {\n  color: #252825;\n  text-decoration: none;\n  border-bottom: 1px solid #252825;\n}",
    explain: [
      { word: "background-color: #F7F5F0;", text: "Hex codes (#F7F5F0) are secret color recipes! This one paints the page warm cream." },
      { word: ".top-bar (with a dot)", text: "In CSS, a dot (.) searches for any HTML brick with that class nametag." },
      { word: "display: flex;", text: "Flexbox puts items side-by-side in a row instead of stacking them vertically." },
      { word: "justify-content: space-between;", text: "Pushes MENU to the left, the logo to the middle, and ORDER to the right." },
      { word: "flex-direction: column;", text: "Stacks the orange C logo directly on top of POCKET CLICK!" },
      { word: "width: 64px; object-fit: contain;", text: "Shrinks the logo to 64 pixels without squishing or stretching it." }
    ],
    tip: "Press Click & Run! Your header now looks clean and balanced."
  },
  {
    title: "Step 5: Create the Big Hero Title (index.html)",
    desc: "Click back to the index.html tab! Under STEP 5-9, create a new \x3Csection\x3E with our two big headline phrases:",
    code: "\x3Csection class=\"hero\"\x3E\n  \x3Cspan class=\"line-top\"\x3ECLICK\x3C/span\x3E\n  \x3Cspan class=\"line-bottom\"\x3Eyour vibe\x3C/span\x3E\n\x3C/section\x3E",
    explain: [
      { word: "\x3Csection class=\"hero\"\x3E", text: "Creates a big new section box on your page for the main showcase." },
      { word: "class=\"line-top\"", text: "Nametag for the top word CLICK." },
      { word: "class=\"line-bottom\"", text: "Nametag for the second phrase your vibe." }
    ],
    tip: "You can change CLICK and your vibe to any two catchy words you want!"
  },
  {
    title: "Step 6: Load Your Custom Fonts (style.css)",
    desc: "Click the style.css tab! Load your two custom font files (Acidrop and Super Bubble) from the fonts/ folder:",
    code: "@font-face {\n  font-family: \"Acidrop\";\n  src: url(\"fonts/Acidrop Demo.ttf\") format(\"truetype\");\n}\n\n@font-face {\n  font-family: \"SuperBubble\";\n  src: url(\"fonts/Super Bubble.ttf\") format(\"truetype\");\n}",
    explain: [
      { word: "@font-face", text: "Teaches the browser how to read a custom font file stored in your project folder." },
      { word: "font-family: \"Acidrop\";", text: "Gives the font a short nickname so we can use it on any text." },
      { word: "src: url(...)", text: "Points directly to the .ttf font file inside your fonts folder." }
    ],
    tip: "Nothing changes on screen yet until we apply these fonts to CLICK and your vibe in Step 7!"
  },
  {
    title: "Step 7: Style CLICK & your vibe (style.css)",
    desc: "Still in style.css, add these rules right below @font-face to center the hero text and apply your custom fonts:",
    code: ".hero {\n  text-align: center;\n  padding: 3rem 1rem;\n}\n\n.line-top {\n  display: block;\n  font-family: \"Acidrop\", sans-serif;\n  font-size: 4.5rem;\n  color: #E85432;\n}\n\n.line-bottom {\n  display: block;\n  font-family: \"SuperBubble\", sans-serif;\n  font-size: 3rem;\n  color: #6E8C69;\n}",
    explain: [
      { word: "text-align: center;", text: "Moves all words inside .hero into the middle of the page." },
      { word: "display: block;", text: "Forces each word onto its own line so CLICK sits above your vibe." },
      { word: "font-size: 4.5rem;", text: "rem is a computer ruler unit—4.5rem makes the letters giant!" }
    ],
    tip: "Press Click & Run to see your droplet and bubble fonts appear!"
  },
  {
    title: "Step 8: Liquid Hover Color Wave (style.css)",
    desc: "Make CLICK turn green and your vibe turn orange-red like pouring liquid whenever your mouse touches them:",
    code: ".line-top, .line-bottom {\n  background-size: 240% 100%;\n  background-position: 100% 0;\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  transition: background-position 0.7s ease;\n  cursor: pointer;\n}\n\n.line-top {\n  background-image: linear-gradient(120deg, #6E8C69 45%, #E85432 55%);\n}\n\n.line-bottom {\n  background-image: linear-gradient(120deg, #E85432 45%, #6E8C69 55%);\n}\n\n.line-top:hover, .line-bottom:hover {\n  background-position: 0% 0;\n}",
    explain: [
      { word: "linear-gradient(...)", text: "Paints a 2-color rainbow behind the letters (half green, half orange-red)." },
      { word: "background-clip: text;", text: "Uses the letters like a cookie cutter so the paint only shows inside the letter shapes!" },
{ word: "color: transparent;", text: "Makes the normal solid text invisible so the gradient behind it shines through." },
{ word: ":hover", text: "A special trigger that only turns on when your mouse pointer touches the word." },
{ word: "transition: 0.7s ease;", text: "Makes the color pour smoothly over 0.7 seconds instead of snapping." }
],
tip: "Press Run, then move your mouse over CLICK and your vibe in Live Preview!"
},
{
title: "Step 9: Add 4 Keychain Pictures (index.html)",
desc: "Click back to index.html! Put these 4 keychain pictures INSIDE \x3Csection class="hero"\x3E right below your vibe:",
code: "  \x3Cimg src="images/hero-floating-1.png" class="float-item tl"\x3E\n  \x3Cimg src="images/hero-floating-2.png" class="float-item tr"\x3E\n  \x3Cimg src="images/hero-floating-3.png" class="float-item bl"\x3E\n  \x3Cimg src="images/hero-floating-4.png" class="float-item br"\x3E",
explain: [
{ word: "class="float-item tl"", text: "Gives each picture TWO nametags: float-item (for size & floating) and tl (top-left corner)." },
{ word: "tl, tr, bl, br", text: "Short nicknames for Top-Left, Top-Right, Bottom-Left, and Bottom-Right!" }
],
tip: "Want to see all 10 pictures in your folder? Click the 3rd icon (Picture frame) on the green bar!"
},
{
title: "Step 10: Float & Squish Keychains (style.css)",
desc: "Open style.css and add this under STEP 10 to pin the keychains to the corners, make them float, and squish them when clicked:",
code: "@keyframes bob {\n  0%, 100% { transform: translateY(0px) rotate(-6deg); }\n  50% { transform: translateY(-14px) rotate(4deg); }\n}\n\n.hero {\n  position: relative;\n  max-width: 650px;\n  margin: 0 auto;\n}\n\n.float-item {\n  position: absolute;\n  width: 115px;\n  filter: drop-shadow(0 12px 16px rgba(0,0,0,0.16));\n  animation: bob 3.5s ease-in-out infinite;\n  cursor: pointer;\n  transition: transform 0.15s ease;\n}\n\n.float-item:active {\n  transform: scale(0.85) !important;\n  animation: none !important;\n}\n\n.tl { top: 0; left: 0; }\n.tr { top: 0; right: 0; }\n.bl { bottom: 0; left: 2%; }\n.br { bottom: 0; right: 2%; }",
explain: [
{ word: "@keyframes bob", text: "An animation recipe! At 50% (halfway), it lifts the keychain up 14px (-14px) and tilts it." },
{ word: "position: relative & absolute", text: "Relative sets the fence around .hero; absolute lets keychains float at exact corners inside it." },
{ word: "filter: drop-shadow(...)", text: "Draws a soft shadow hugging the exact curve of the transparent keychain cutout." },
{ word: ":active { transform: scale(0.85); }", text: ":active triggers the exact split-second you click down—shrinking the keychain like a real switch!" }
],
tip: "Press Run and click any of the 4 floating keychains in Live Preview!"
},
{
title: "Step 11: Add New Arrivals Banner (index.html)",
desc: "Open index.html and start the green New Arrivals section under STEP 11-12 (below \x3C/section\x3E):",
code: "\x3Csection id="arrivals" class="arrivals"\x3E\n  \x3Ch2\x3ENEW ARRIVALS\x3C/h2\x3E\n  \x3Cdiv class="cards"\x3E\n  \x3C/div\x3E\n\x3C/section\x3E",
explain: [
{ word: "id="arrivals"", text: "Gives this section an ID target so clicking ORDER at the top scrolls straight here!" },
{ word: "\x3Ch2\x3ENEW ARRIVALS\x3C/h2\x3E", text: "\x3Ch2\x3E is a big section heading tag." },
{ word: "\x3Cdiv class="cards"\x3E", text: "An empty tray box that will hold our 3 keychain cards in the next step." }
],
tip: "Keep your cursor inside \x3Cdiv class="cards"\x3E for Step 12!"
},
{
title: "Step 12: Add 3 Product Cards (index.html)",
desc: "Type these 3 product cards INSIDE \x3Cdiv class="cards"\x3E in index.html:",
code: "    \x3Cdiv class="card"\x3E\n      \x3Cimg src="images/plain-clicker.png"\x3E\n      \x3Ch3\x3EPlain Clicker\x3C/h3\x3E\n      \x3Cp\x3ERM 10.00\x3C/p\x3E\n    \x3C/div\x3E\n    \x3Cdiv class="card active"\x3E\n      \x3Cimg src="images/cat-paw-clicker.png"\x3E\n      \x3Ch3\x3ECat Paw Clicker\x3C/h3\x3E\n      \x3Cp\x3ERM 14.00\x3C/p\x3E\n    \x3C/div\x3E\n    \x3Cdiv class="card"\x3E\n      \x3Cimg src="images/name-clicker.png"\x3E\n      \x3Ch3\x3EName Clicker\x3C/h3\x3E\n      \x3Cp\x3ERM 16.00\x3C/p\x3E\n    \x3C/div\x3E",
explain: [
{ word: "class="card active"", text: "Gives the middle Cat Paw card an extra active nametag so it starts bigger in the spotlight!" },
{ word: "\x3Ch3\x3E and \x3Cp\x3E", text: "\x3Ch3\x3E shows each keychain name, and \x3Cp\x3E shows the price underneath." }
],
tip: "You can change the product names or RM prices to anything you want!"
},
{
title: "Step 13: Style the Product Cards (style.css)",
desc: "Click the style.css tab and type this under STEP 13 to paint the sage green banner and rounded cards:",
code: ".arrivals {\n  background-color: #9EB09A;\n  color: #FFFFFF;\n  padding: 3rem 1rem;\n  text-align: center;\n}\n\n.cards {\n  display: flex;\n  justify-content: center;\n  gap: 1.2rem;\n  margin-top: 1.5rem;\n  flex-wrap: wrap;\n}\n\n.card {\n  background: #B4C3B0;\n  padding: 1.2rem;\n  border-radius: 18px;\n  width: 170px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n\n.card.active {\n  transform: scale(1.1);\n  background: #C5D3C1;\n  box-shadow: 0 14px 26px rgba(0,0,0,0.16);\n}\n\n.card img {\n  width: 105px;\n  height: 105px;\n  object-fit: contain;\n}",
explain: [
{ word: "background-color: #9EB09A;", text: "Paints the entire New Arrivals banner our signature sage green." },
{ word: "flex-wrap: wrap;", text: "Lets cards wrap onto a new row on small phone screens." },
{ word: "border-radius: 18px;", text: "Rounds sharp square corners into smooth, friendly card corners." },
{ word: ".card.active { transform: scale(1.1); }", text: "Grows whichever card has the active nametag to 110% size!" }
],
tip: "Press Click & Run to see all 3 keychain cards lined up on the green banner!"
},
{
title: "Step 14: Unlock script.js & Click Cards!",
desc: "Click the 2nd icon (Code Files) on the green bar and click script.js to open the 3rd tab! Type this JavaScript so clicking any card brings it into the spotlight:",
code: "const cards = document.querySelectorAll(".card");\n\ncards.forEach(clickedCard => {\n  clickedCard.addEventListener("click", () => {\n    cards.forEach(c => c.classList.remove("active"));\n    clickedCard.classList.add("active");\n  });\n});",
explain: [
{ word: "document.querySelectorAll(".card")", text: "Finds all 3 product cards on your page and saves them in a list named cards." },
{ word: "cards.forEach(...)", text: "Loops through every card in the list one by one so each card gets its own click listener." },
{ word: "addEventListener("click", ...)", text: "Tells the computer: Wait and listen! Run this code when someone clicks this card." },
{ word: "classList.remove("active")", text: "First, removes the active spotlight nametag from all 3 cards." },
{ word: "clickedCard.classList.add("active")", text: "Then, puts the active spotlight nametag onto the exact card you just clicked!" }
],
tip: "Press Click & Run, then click the left or right product cards in Live Preview!"
},
{
title: "Step 15: Add the About Collage (index.html)",
desc: "Click back to index.html! Under STEP 15-16, add the 3D printing story and the 2 cat-paw assembly pictures:",
code: "\x3Csection class="about"\x3E\n  \x3Cdiv class="about-grid"\x3E\n    \x3Cdiv class="about-text"\x3E\n      \x3Ch3\x3ECrafted in 3D\x3C/h3\x3E\n      \x3Cp\x3EEvery keychain is 3D printed in matte PLA and fitted with real mechanical keyboard switches.\x3C/p\x3E\n    \x3C/div\x3E\n    \x3Cdiv class="about-pics"\x3E\n      \x3Cimg src="images/detail-1.png" class="pic-sm"\x3E\n      \x3Cimg src="images/detail-2.png" class="pic-lg"\x3E\n    \x3C/div\x3E\n  \x3C/div\x3E\n\x3C/section\x3E",
explain: [
{ word: "\x3Cdiv class="about-grid"\x3E", text: "A 2-column box that will hold text on the left and pictures on the right." },
{ word: "detail-1.png & detail-2.png", text: "Your 5-paw color wheel and exploded cat-paw switch diagram!" }
],
tip: "Next we will add the giant CLICKS watermark right inside this section!"
},
{
title: "Step 16: Add the Giant Watermark (index.html)",
desc: "Add this single line right above \x3C/section\x3E of your About section in index.html:",
code: "  \x3Cdiv class="watermark" id="watermark"\x3ECLICKS\x3C/div\x3E",
explain: [
{ word: "id="watermark"", text: "Gives this huge background word a unique ID so JavaScript can slide it sideways when you scroll!" }
],
tip: "Now style the About section and giant watermark in Step 17!"
},
{
title: "Step 17: Style About & Watermark (style.css)",
desc: "Open style.css and type this under STEP 17 to create the 2-column layout and giant faint Acidrop watermark:",
code: ".about {\n  max-width: 900px;\n  margin: 0 auto;\n  padding: 3.5rem 1.5rem 1rem;\n}\n\n.about-grid {\n  display: grid;\n  grid-template-columns: 1fr 1.2fr;\n  gap: 2rem;\n  align-items: center;\n}\n\n.about-pics {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n}\n\n.pic-sm { width: 42%; object-fit: contain; }\n.pic-lg { width: 58%; object-fit: contain; }\n\n.watermark {\n  font-family: "Acidrop", sans-serif;\n  font-size: 6.5rem;\n  color: #D5DDD2;\n  line-height: 1;\n  margin-top: 0.5rem;\n  user-select: none;\n}",
explain: [
{ word: "display: grid; grid-template-columns: 1fr 1.2fr;", text: "CSS Grid splits the box into 2 columns (1 part left for text, 1.2 parts right for pictures)." },
{ word: "color: #D5DDD2;", text: "A soft, faint sage tint so CLICKS looks like a subtle watermark in the background." },
{ word: "user-select: none;", text: "Stops visitors from accidentally highlighting the giant watermark when dragging their mouse." }
],
tip: "Press Click & Run and scroll down in Live Preview to see your cat-paw collage and watermark!"
},
{
title: "Step 18: Add the Bottom Footer (index.html)",
desc: "Open index.html and add your closing footer strip at the very bottom under STEP 18:",
code: "\x3Cfooter class="mini-footer"\x3E\n  \x3Cspan\x3EMade by Me • Pocket Click 3D\x3C/span\x3E\n  \x3Cspan\x3E© 2026\x3C/span\x3E\n\x3C/footer\x3E",
explain: [
{ word: "\x3Cfooter\x3E", text: "Creates the bottom closing bar of your webpage." },
{ word: "• and ©", text: "• draws a middle dot and © draws the copyright symbol." }
],
tip: "Replace Made by Me with your own name!"
},
{
title: "Step 19: Style the Footer (style.css)",
desc: "Open style.css and add this final CSS rule at the bottom under STEP 19:",
code: ".mini-footer {\n  max-width: 900px;\n  margin: 0 auto;\n  padding: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.85rem;\n  color: #686E68;\n  border-top: 1px solid #E4E0D6;\n}",
explain: [
{ word: "border-top: 1px solid #E4E0D6;", text: "Draws a neat, thin divider line right above your footer text." }
],
tip: "One final JavaScript bonus step left in Step 20!"
},
{
title: "Step 20: Parallax Watermark Scroll & Export!",
desc: "Open script.js and add this scroll effect at the bottom so the giant CLICKS watermark drifts sideways when you scroll—then click Export HTML to save your website!",
code: "const watermark = document.getElementById("watermark");\n\nwindow.addEventListener("scroll", () => {\n  if (watermark) {\n    const shift = window.scrollY * 0.08;\n    watermark.style.transform = "translateX(" + shift + "px)";\n  }\n});",
explain: [
{ word: "window.addEventListener("scroll", ...)", text: "Runs this code every time you scroll the mouse wheel up or down." },
{ word: "window.scrollY * 0.08", text: "Measures how far down you scrolled and multiplies by 0.08 for a smooth gentle slide." },
{ word: "Export HTML", text: "Click Export HTML at the top right to download your finished website file!" }
],
tip: "Congratulations! Double-click your downloaded .html file—it opens in Chrome like a real published website!"
}
];
const galleryImages = [
"logo.png", "hero-floating-1.png", "hero-floating-2.png",
"hero-floating-3.png", "hero-floating-4.png", "plain-clicker.png",
"cat-paw-clicker.png", "name-clicker.png", "detail-1.png", "detail-2.png"
];
let currentStep = 0;
const editor = document.getElementById("codeEditor");
const lineNumbers = document.getElementById("lineNumbers");
const preview = document.getElementById("livePreview");
const workspace = document.getElementById("workspace");
const editorTabsContainer = document.getElementById("editorTabs");
// ICON RAIL SWITCHING
const railBtns = document.querySelectorAll(".rail-btn[data-panel]");
const drawerPanes = document.querySelectorAll(".drawer-pane");
railBtns.forEach(btn => {
btn.addEventListener("click", () => {
workspace.classList.remove("collapsed");
railBtns.forEach(b => b.classList.remove("active"));
drawerPanes.forEach(p => p.classList.remove("active"));
btn.classList.add("active");
document.getElementById("pane-" + btn.dataset.panel).classList.add("active");
});
});
document.getElementById("collapseBtn").addEventListener("click", () => {
workspace.classList.toggle("collapsed");
});
// PROGRESSIVE VS CODE-STYLE TABS (Starts with index.html only!)
const fileItems = document.querySelectorAll(".file-item");
function updateLineNumbers() {
const count = editor.value.split("\n").length;
let text = "";
for (let i = 1; i <= count; i++) {
text += i + "\n";
}
lineNumbers.textContent = text;
}
function renderTabs() {
editorTabsContainer.innerHTML = "";
openTabs.forEach(fileKey => {
const tab = document.createElement("button");
tab.className = "tab-btn" + (fileKey === currentFile ? " active" : "");
tab.textContent = fileNames[fileKey];
if (fileKey !== "html") {
const closeSpan = document.createElement("span");
closeSpan.textContent = " ×";
closeSpan.style.marginLeft = "6px";
closeSpan.style.opacity = "0.6";
closeSpan.addEventListener("click", (e) => {
e.stopPropagation();
openTabs = openTabs.filter(t => t !== fileKey);
if (currentFile === fileKey) {
switchFile(openTabs[openTabs.length - 1]);
} else {
renderTabs();
}
});
tab.appendChild(closeSpan);
}
tab.addEventListener("click", () => switchFile(fileKey));
editorTabsContainer.appendChild(tab);
});
}
function switchFile(fileKey) {
if (!openTabs.includes(fileKey)) {
openTabs.push(fileKey);
}
currentFile = fileKey;
fileItems.forEach(el => el.classList.toggle("active", el.dataset.file === fileKey));
editor.value = files[currentFile];
updateLineNumbers();
renderTabs();
}
switchFile("html");
editor.addEventListener("input", () => {
files[currentFile] = editor.value;
updateLineNumbers();
});
editor.addEventListener("scroll", () => {
lineNumbers.scrollTop = editor.scrollTop;
});
fileItems.forEach(item => {
item.addEventListener("click", () => switchFile(item.dataset.file));
});
// RENDER 20 KID-FRIENDLY MISSION STEPS
const instructionBody = document.getElementById("instructionBody");
const stepCounter = document.getElementById("stepCounter");
const prevStepBtn = document.getElementById("prevStepBtn");
const nextStepBtn = document.getElementById("nextStepBtn");
function renderStep() {
const s = steps[currentStep];
instructionBody.innerHTML = "";
const h3 = document.createElement("h3");
h3.textContent = s.title;
instructionBody.appendChild(h3);
const p = document.createElement("p");
p.textContent = s.desc;
instructionBody.appendChild(p);
const pre = document.createElement("pre");
pre.className = "tut-snippet";
pre.textContent = s.code;
instructionBody.appendChild(pre);
const ul = document.createElement("ul");
ul.className = "kid-explain-list";
s.explain.forEach(item => {
const li = document.createElement("li");
const badge = document.createElement("div");
badge.className = "kid-code-word";
badge.textContent = item.word;
const desc = document.createElement("div");
desc.textContent = item.text;
li.appendChild(badge);
li.appendChild(desc);
ul.appendChild(li);
});
instructionBody.appendChild(ul);
const tip = document.createElement("div");
tip.className = "tip-box";
tip.textContent = "Tip: " + s.tip;
instructionBody.appendChild(tip);
stepCounter.textContent = (currentStep + 1) + " of " + steps.length;
prevStepBtn.disabled = currentStep === 0;
nextStepBtn.disabled = currentStep === steps.length - 1;
}
prevStepBtn.addEventListener("click", () => {
if (currentStep > 0) { currentStep--; renderStep(); }
});
nextStepBtn.addEventListener("click", () => {
if (currentStep < steps.length - 1) { currentStep++; renderStep(); }
});
renderStep();
// KEYCHAIN GALLERY
const galleryGrid = document.getElementById("galleryGrid");
galleryImages.forEach(imgName => {
const card = document.createElement("div");
card.className = "gallery-card";
const img = document.createElement("img");
img.src = "images/" + imgName;
img.alt = imgName;
const span = document.createElement("span");
span.textContent = "images/" + imgName;
card.appendChild(img);
card.appendChild(span);
galleryGrid.appendChild(card);
});
// SAFE HTML BUILDER
function buildFullHTML() {
return [
"\x3C!DOCTYPE html\x3E",
"\x3Chtml\x3E",
"\x3Chead\x3E",
"\x3Cbase href="" + window.location.href + ""\x3E",
"\x3Cstyle\x3E\n" + files.css + "\n\x3C/style\x3E",
"\x3C/head\x3E",
"\x3Cbody\x3E",
files.html,
"\x3Cscript\x3E\n" + files.js + "\n\x3C/script\x3E",
"\x3C/body\x3E",
"\x3C/html\x3E"
].join("\n");
}
function runCode() {
preview.srcdoc = buildFullHTML();
}
document.getElementById("runBtn").addEventListener("click", runCode);
// RESET STARTER CODE BUTTON
document.getElementById("resetBtn").addEventListener("click", () => {
if (confirm("Reset all 3 files back to the starting comment guides?")) {
files.html = starterTemplates.html;
files.css = starterTemplates.css;
files.js = starterTemplates.js;
openTabs = ["html"];
switchFile("html");
runCode();
}
});
// DOWNLOAD PROJECT BUTTONS
function downloadProject() {
const blob = new Blob([buildFullHTML()], { type: "text/html" });
const link = document.createElement("a");
link.href = URL.createObjectURL(blob);
link.download = "my-pocket-click-website.html";
link.click();
}
document.getElementById("topDownloadBtn").addEventListener("click", downloadProject);
document.getElementById("drawerDownloadBtn").addEventListener("click", downloadProject);
runCode();
