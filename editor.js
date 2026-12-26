const L = String.fromCharCode(60);
const R = String.fromCharCode(62);

const files = { html: "", css: "", js: "" };
const fileNames = { html: "index.html", css: "style.css", js: "script.js" };
let openTabs = ["html"];
let currentFile = "html";

const steps = [
  {
    title: "Step 1: Webpage Skeleton (index.html)",
    desc: "Start with a completely blank index.html! Type these 8 setup lines so the browser knows how to read your website:",
    code: L + '!DOCTYPE html' + R + '\n' + L + 'html lang="en"' + R + '\n' + L + 'head' + R + '\n  ' + L + 'meta charset="UTF-8"' + R + '\n  ' + L + 'meta name="viewport" content="width=device-width, initial-scale=1.0"' + R + '\n  ' + L + 'title' + R + 'POCKET CLICK | 3D Printed Fidget Keychains' + L + '/title' + R + '\n' + L + '/head' + R + '\n' + L + 'body' + R + '\n\n' + L + '/body' + R + '\n' + L + '/html' + R,
    explain: [
      { word: "<!DOCTYPE html>", text: "Always Line 1! Tells Chrome or Safari this file is modern HTML5." },
      { word: "<html lang=\"en\"> ... </html>", text: "The giant outer box holding your whole website in English." },
      { word: "<head> ... </head>", text: "The invisible brain of the webpage. Settings inside head do NOT show on screen." },
      { word: "<meta charset=\"UTF-8\">", text: "Character dictionary so symbols like arrows (→), bullets (•), and copyright (©) display properly." },
      { word: "<meta name=\"viewport\" ...>", text: "Tells phones and tablets to fit the website width neatly to their screen." },
      { word: "<title>...</title>", text: "Sets the title shown on the browser tab at the very top." },
      { word: "<body> ... </body>", text: "The visible stage! Everything visitors see on screen goes INSIDE body." }
    ],
    tip: "Press Click & Run. The preview is blank white right now because body is empty!"
  },
  {
    title: "Step 2: Tab Icon & Connect style.css (index.html)",
    desc: "Put these 2 <link> tags INSIDE <head> right after </title> and before </head>:",
    code: '  ' + L + 'link rel="icon" type="image/png" href="images/logo.png"' + R + '\n  ' + L + 'link rel="stylesheet" href="style.css"' + R,
    explain: [
      { word: "Why INSIDE <head>?", text: "Because icons and file connections are invisible setup rules for the browser." },
      { word: "rel=\"icon\" type=\"image/png\"", text: "Puts your orange C logo PNG picture onto the browser tab next to the title." },
      { word: "href=\"images/logo.png\"", text: "Tells the browser to look inside the images folder for logo.png." },
      { word: "rel=\"stylesheet\" href=\"style.css\"", text: "Connects index.html (LEGO bricks) to style.css (paint and layout)." }
    ],
    tip: "Your index.html is now linked to style.css!"
  },
  {
    title: "Step 3: Top Navigation Bar (index.html)",
    desc: "Move your cursor INSIDE <body> and </body>. Type the top navigation bar (<header>) with all 3 parts:",
    code: L + 'header class="top-bar"' + R + '\n  ' + L + 'div class="menu-tag"' + R + '&#9776; MENU' + L + '/div' + R + '\n  ' + L + 'div class="brand-lockup"' + R + '\n    ' + L + 'img src="images/logo.png" alt="Pocket Click Logo" class="brand-logo"' + R + '\n    ' + L + 'span class="brand-name"' + R + 'POCKET CLICK' + L + '/span' + R + '\n  ' + L + '/div' + R + '\n  ' + L + 'a href="https://wa.me" class="cart-tag"' + R + 'ORDER &rarr;' + L + '/a' + R + '\n' + L + '/header' + R,
    explain: [
      { word: "<header class=\"top-bar\">", text: "Creates the top strip of your website and gives it the class nametag top-bar." },
      { word: "<div class=\"menu-tag\">&#9776; MENU</div>", text: "Creates the left menu label. &#9776; draws the 3-line menu symbol (☰)." },
      { word: "Why put img & span INSIDE brand-lockup?", text: "Putting <img> and <span> inside one <div class=\"brand-lockup\"> glues the logo and name together as 1 middle group!" },
      { word: "<img src=\"...\" alt=\"...\" class=\"brand-logo\">", text: "Displays logo.png. alt describes the image for screen readers." },
      { word: "<span class=\"brand-name\">POCKET CLICK</span>", text: "Inline wrapper holding the brand name so we can color it orange." },
      { word: "Why put ORDER OUTSIDE brand-lockup?", text: "Putting <a> outside makes it the 3rd separate item in <header> so CSS can push it to the far right." },
      { word: "<a href=\"https://wa.me\">ORDER &rarr;</a>", text: "Creates a clickable WhatsApp order link. &rarr; draws a right arrow (→)." }
    ],
    tip: "Press Click & Run! The logo looks huge right now until we style it in Step 10."
  },
  {
    title: "Step 4: Hero Title & 4 Floating Keychains (index.html)",
    desc: "Type this new <section> BELOW </header> (still inside <body>) for the big headline and 4 corner keychains:",
    code: L + 'section class="hero-editorial"' + R + '\n  ' + L + 'div class="hero-stage-wrapper"' + R + '\n    ' + L + 'div class="hero-typography"' + R + '\n      ' + L + 'span class="line-top"' + R + 'CLICK' + L + '/span' + R + '\n      ' + L + 'span class="line-bottom"' + R + 'your vibe' + L + '/span' + R + '\n    ' + L + '/div' + R + '\n    ' + L + 'img src="images/hero-floating-1.png" alt="Keychain 1" class="orbit-item pos-tl"' + R + '\n    ' + L + 'img src="images/hero-floating-2.png" alt="Keychain 2" class="orbit-item pos-tr"' + R + '\n    ' + L + 'img src="images/hero-floating-3.png" alt="Keychain 3" class="orbit-item pos-bl"' + R + '\n    ' + L + 'img src="images/hero-floating-4.png" alt="Keychain 4" class="orbit-item pos-br"' + R + '\n  ' + L + '/div' + R + '\n' + L + '/section' + R,
    explain: [
      { word: "<section class=\"hero-editorial\">", text: "Starts the main hero showcase chapter of your webpage." },
      { word: "<div class=\"hero-stage-wrapper\">", text: "Acts as a stage fence around the headline so CSS can pin the 4 keychains to its 4 corners." },
      { word: "<div class=\"hero-typography\">", text: "Groups CLICK and your vibe together in the center of the stage." },
      { word: "<span class=\"line-top\"> & <span class=\"line-bottom\">", text: "Gives CLICK and your vibe separate nametags so they can have two different fonts and colors." },
      { word: "class=\"orbit-item pos-tl\" (tr, bl, br)", text: "Gives each picture TWO classes: orbit-item (size & floating) and pos-tl/tr/bl/br (Top-Left, Top-Right, Bottom-Left, Bottom-Right)." }
    ],
    tip: "Keep your cursor right above </section> for Step 5!"
  },
  {
    title: "Step 5: Hero Mission Note & Pill Buttons (index.html)",
    desc: "Type this footer row INSIDE <section class=\"hero-editorial\"> right below </div> of hero-stage-wrapper (and above </section>):",
    code: '  ' + L + 'div class="hero-footer-row reveal-text delay-2"' + R + '\n    ' + L + 'div class="hero-left-note"' + R + '\n      ' + L + 'strong' + R + 'Our mission' + L + '/strong' + R + L + 'br' + R + '\n      Tactile joy in every pocket.\n    ' + L + '/div' + R + '\n    ' + L + 'div class="hero-right-note"' + R + '\n      ' + L + 'p' + R + 'Pocket Click creates 3D-printed mechanical switch keychains that blend satisfying tactile clicks with custom everyday style.' + L + '/p' + R + '\n      ' + L + 'div class="hero-pills"' + R + '\n        ' + L + 'a href="#arrivals" class="pill-btn pill-accent"' + R + 'Explore' + L + '/a' + R + '\n        ' + L + 'a href="#about" class="pill-btn pill-outline"' + R + 'Custom Order' + L + '/a' + R + '\n      ' + L + '/div' + R + '\n    ' + L + '/div' + R + '\n  ' + L + '/div' + R,
    explain: [
      { word: "class=\"hero-footer-row reveal-text delay-2\"", text: "Creates a 2-sided row at the bottom of the hero that fades in after a 0.3s delay." },
      { word: "<div class=\"hero-left-note\">", text: "Left column holding the mission tagline." },
      { word: "<strong> and <br>", text: "<strong> makes Our mission bold; <br> breaks onto a new line." },
      { word: "<div class=\"hero-right-note\"> & <p>", text: "Right column holding the description paragraph (<p>)." },
      { word: "<div class=\"hero-pills\">", text: "Container lining up the Explore and Custom Order buttons side-by-side." },
      { word: "href=\"#arrivals\" & href=\"#about\"", text: "Jump links that scroll smoothly down to id=\"arrivals\" and id=\"about\"." }
    ],
    tip: "Now let us build the New Arrivals carousel HTML in Step 6!"
  },
  {
    title: "Step 6: New Arrivals 3-Card Carousel (index.html)",
    desc: "Type this new <section id=\"arrivals\"> BELOW </section> of the hero (still inside <body>):",
code: L + 'section id="arrivals" class="arrivals-band"' + R + '\n  ' + L + 'div class="arrivals-top"' + R + '\n    ' + L + 'span' + R + 'Tactile 3D prints' + L + '/span' + R + '\n    ' + L + 'h2' + R + 'NEW ARRIVALS' + L + '/h2' + R + '\n    ' + L + 'div class="carousel-controls"' + R + '\n      ' + L + 'button id="prevBtn" aria-label="Previous"' + R + '←' + L + '/button' + R + '\n      ' + L + 'button id="nextBtn" aria-label="Next"' + R + '→' + L + '/button' + R + '\n    ' + L + '/div' + R + '\n  ' + L + '/div' + R + '\n  ' + L + 'div class="carousel-stage"' + R + '\n    ' + L + 'div class="arrival-card pos-left" data-index="0"' + R + '\n      ' + L + 'div class="arrival-img-wrap"' + R + L + 'img src="images/plain-clicker.png" alt="Plain Keyboard Clicker"' + R + L + '/div' + R + '\n      ' + L + 'h3' + R + 'Plain Keyboard Clicker' + L + '/h3' + R + L + 'p class="price"' + R + 'RM 10.00' + L + '/p' + R + '\n      ' + L + 'a href="wa.me" class="card-pill"' + R + 'Order Now' + L + '/a' + R + '\n    ' + L + '/div' + R + '\n    ' + L + 'div class="arrival-card pos-center" data-index="1"' + R + '\n      ' + L + 'div class="arrival-img-wrap"' + R + L + 'img src="images/cat-paw-clicker.png" alt="Cat Paw Clicker"' + R + L + '/div' + R + '\n      ' + L + 'h3' + R + 'Cat Paw Clicker' + L + '/h3' + R + L + 'p class="price"' + R + 'RM 14.00' + L + '/p' + R + '\n      ' + L + 'a href="wa.me" class="card-pill"' + R + 'Order Now' + L + '/a' + R + '\n    ' + L + '/div' + R + '\n    ' + L + 'div class="arrival-card pos-right" data-index="2"' + R + '\n      ' + L + 'div class="arrival-img-wrap"' + R + L + 'img src="images/name-clicker.png" alt="Fidget Name Keyboard Clicker"' + R + L + '/div' + R + '\n      ' + L + 'h3' + R + 'Fidget Name Keyboard Clicker' + L + '/h3' + R + L + 'p class="price"' + R + 'RM 16.00' + L + '/p' + R + '\n      ' + L + 'a href="wa.me" class="card-pill"' + R + 'Customize' + L + '/a' + R + '\n    ' + L + '/div' + R + '\n  ' + L + '/div' + R + '\n' + L + '/section' + R,
explain: [
{ word: "<section id="arrivals" class="arrivals-band">", text: "Creates the sage green product band with id="arrivals" so Explore jumps right here." },
{ word: "<div class="arrivals-top"> & ", text: "Top header bar inside the green band holding the subtitle, NEW ARRIVALS heading, and arrow buttons." },
{ word: "<button id="prevBtn">← & nextBtn", text: "Clickable buttons with ← (←) and → (→) arrows for script.js to control." },
{ word: "<div class="carousel-stage">", text: "Center stage holding the 3 overlapping product cards." },
{ word: "pos-left, pos-center, pos-right & data-index", text: "Starting positions of the 3 cards (0, 1, 2) so Cat Paw starts in the center spotlight." },
{ word: "<div class="arrival-img-wrap">, , <p class="price">, <a class="card-pill">", text: "Fixed-height image box, product name, price tag, and pre-filled WhatsApp order button (%20 = space)." }
],
tip: "Next we finish the About section, Footer, and script.js link in Step 7!"
},
{
title: "Step 7: About Collage, Watermark & Footer (index.html)",
desc: "Type the About section, giant CLICKS watermark, Footer, and  tag BELOW  of arrivals (right above ):",
code: L + 'section id="about" class="editorial-bottom"' + R + '\n  ' + L + 'div class="bottom-grid reveal-on-scroll"' + R + '\n    ' + L + 'div class="bottom-copy"' + R + '\n      ' + L + 'p' + R + 'Every keychain is precision 3D printed in matte PLA filament and fitted with genuine mechanical keyboard switches for an ultra-crisp click feel.' + L + '/p' + R + '\n      ' + L + 'p class="color-list"' + R + L + 'strong' + R + 'Colors:' + L + '/strong' + R + ' Sage, Cream, Terracotta, Matte Black & Pastel Pink.' + L + '/p' + R + '\n      ' + L + 'a href="wa.me" class="pill-btn pill-accent"' + R + 'Customize Yours' + L + '/a' + R + '\n    ' + L + '/div' + R + '\n    ' + L + 'div class="bottom-collage"' + R + '\n      ' + L + 'img src="images/detail-1.png" alt="Cat Paw Color Wheel" class="collage-sm"' + R + '\n      ' + L + 'img src="images/detail-2.png" alt="Exploded Cat Paw Switch Parts" class="collage-lg"' + R + '\n    ' + L + '/div' + R + '\n  ' + L + '/div' + R + '\n  ' + L + 'div class="giant-watermark" id="watermark"' + R + 'CLICKS' + L + '/div' + R + '\n' + L + '/section' + R + '\n' + L + 'footer class="mini-footer"' + R + '\n  ' + L + 'span' + R + 'Our collections • Pocket Click 3D' + L + '/span' + R + '\n  ' + L + 'span' + R + '© 2026 Pocket Click' + L + '/span' + R + '\n' + L + '/footer' + R + '\n' + L + 'script src="script.js" defer' + R + L + '/script' + R,
explain: [
{ word: "<section id="about" class="editorial-bottom">", text: "Bottom showcase section with id="about" for the Custom Order jump link." },
{ word: "<div class="bottom-grid reveal-on-scroll">", text: "2-column grid (copy left, pictures right) that fades in when scrolled into view." },
{ word: "<div class="bottom-copy"> & <p class="color-list">", text: "Holds the 3D printing story, available filament colors (& = &), and Customize Yours button." },
{ word: "<div class="bottom-collage"> & detail-1/2.png", text: "Places the smaller color wheel (collage-sm) next to the larger exploded switch diagram (collage-lg)." },
{ word: "<div class="giant-watermark" id="watermark">CLICKS", text: "Giant faint background word with id="watermark" so script.js can drift it sideways on scroll." },
{ word: "<footer class="mini-footer"> & • ©", text: "Bottom copyright bar (• = •, © = ©)." },
{ word: "<script src="script.js" defer>", text: "Connects script.js; defer waits until all HTML tags finish loading first." }
],
tip: "All of index.html is complete! Click the 2nd icon (Code Files) and open style.css for Step 8."
},

---

### Block 2 of 4: Steps 8–16 (First Half of `style.css`)
Press `Enter` at the bottom of Block 1 and paste **Block 2**:

```javascript
  {
    title: "Step 8: Custom Fonts & Color Variables (style.css)",
    desc: "In style.css, load your 2 custom fonts and create a :root color palette at the very top:",
    code: '@font-face {\n  font-family: "Acidrop";\n  src: url("fonts/Acidrop Demo.ttf") format("truetype");\n}\n\n@font-face {\n  font-family: "SuperBubble";\n  src: url("fonts/Super Bubble.ttf") format("truetype");\n}\n\n:root {\n  --bg-light: #F7F5F0;\n  --band-sage: #9EB09A;\n  --accent-terracotta: #C86D51;\n  --accent-hover: #AD573D;\n  --ink-dark: #252825;\n  --ink-muted: #686E68;\n  --watermark-tint: #D5DDD2;\n}',
    explain: [
      { word: "@font-face { font-family: \"Acidrop\"; ... }", text: "Loads Acidrop Demo.ttf from your fonts/ folder so CSS can use it by name." },
      { word: "@font-face { font-family: \"SuperBubble\"; ... }", text: "Loads Super Bubble.ttf from your fonts/ folder." },
      { word: ":root { --bg-light: #F7F5F0; ... }", text: "Stores all 7 brand hex colors as reusable variables (var(--bg-light)) so you can retheme the site easily." }
    ],
    tip: "Now let us reset default browser margins in Step 9!"
  },
  {
    title: "Step 9: Global Reset & Smooth Page Body (style.css)",
    desc: "Add these global reset and body rules right below :root in style.css:",
    code: '* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nhtml {\n  scroll-behavior: smooth;\n}\n\nbody {\n  background-color: var(--bg-light);\n  color: var(--ink-dark);\n  font-family: "Times New Roman", Times, serif;\n  overflow-x: hidden;\n}',
    explain: [
      { word: "* { box-sizing: border-box; margin: 0; padding: 0; }", text: "* selects EVERY HTML tag, removes browser default spacing, and keeps padding inside element widths." },
      { word: "html { scroll-behavior: smooth; }", text: "Makes #arrivals and #about anchor links glide smoothly instead of jumping abruptly." },
      { word: "background-color: var(--bg-light); color: var(--ink-dark);", text: "Paints the page warm cream and sets dark charcoal text using our :root variables." },
      { word: "font-family: \"Times New Roman\", Times, serif;", text: "Sets the classic editorial serif font for body paragraphs." },
      { word: "overflow-x: hidden;", text: "Hides sideways horizontal scrollbars when animations shift near screen edges." }
    ],
    tip: "Now let us style the top navigation bar in Step 10!"
  },
  {
    title: "Step 10: Style Top Bar & Logo Hover (style.css)",
    desc: "Add these rules in style.css to center the header, stack the logo above POCKET CLICK, and tilt the logo on hover:",
    code: '.top-bar {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 1.5rem 2rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.78rem;\n  letter-spacing: 0.12em;\n  font-weight: 600;\n}\n\n.brand-lockup {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.35rem;\n}\n\n.brand-logo {\n  width: 72px;\n  height: 72px;\n  object-fit: contain;\n  transition: transform 0.3s ease;\n}\n\n.brand-lockup:hover .brand-logo {\n  transform: rotate(-10deg) scale(1.08);\n}\n\n.brand-name {\n  font-family: "Acidrop", sans-serif;\n  font-size: 0.95rem;\n  letter-spacing: 0.12em;\n  color: #FF7828;\n}\n\n.cart-tag {\n  text-decoration: none;\n  color: var(--ink-dark);\n  border-bottom: 1px solid var(--ink-dark);\n  padding-bottom: 2px;\n}',
    explain: [
      { word: "max-width: 1100px; margin: 0 auto;", text: "Limits header width to 1100px and centers it on large monitors." },
      { word: "display: flex; justify-content: space-between; align-items: center;", text: "Lines MENU, brand-lockup, and ORDER in one horizontal row, pushed to opposite edges." },
      { word: "letter-spacing: 0.12em; font-weight: 600;", text: "Adds airy editorial spacing between letters and makes them semi-bold." },
      { word: "flex-direction: column; gap: 0.35rem;", text: "Stacks the logo vertically above POCKET CLICK with a small gap." },
      { word: "width: 72px; height: 72px; object-fit: contain;", text: "Sizes the logo to 72x72px without stretching or cropping." },
      { word: ".brand-lockup:hover .brand-logo", text: "Tilts (-10deg) and enlarges (1.08x) the logo smoothly over 0.3s when hovered." },
      { word: "text-decoration: none; border-bottom: 1px solid;", text: "Replaces the default link underline with a clean custom bottom border." }
    ],
    tip: "Press Click & Run! Your top header is now completely styled."
  },
  {
    title: "Step 11: Floating & Wind Sway Keyframes (style.css)",
    desc: "Add these 4 @keyframes animation timelines for the floating keychains and wind-swaying hero text:",
    code: '@keyframes floatA {\n  0%, 100% { transform: translateY(0px) rotate(-8deg); }\n  50% { transform: translateY(-14px) rotate(-4deg); }\n}\n\n@keyframes floatB {\n  0%, 100% { transform: translateY(0px) rotate(10deg); }\n  50% { transform: translateY(-16px) rotate(14deg); }\n}\n\n@keyframes windFloatTop {\n  0%, 100% { transform: translate(0px, 0px) rotate(-1.5deg) skewX(0deg); }\n  35% { transform: translate(6px, -8px) rotate(1deg) skewX(-2deg); }\n  70% { transform: translate(-4px, -4px) rotate(-0.5deg) skewX(1.5deg); }\n}\n\n@keyframes windFloatBottom {\n  0%, 100% { transform: translate(0px, 0px) rotate(1deg) skewX(0deg); }\n  40% { transform: translate(-6px, -6px) rotate(-1.5deg) skewX(2deg); }\n  75% { transform: translate(5px, -10px) rotate(0.5deg) skewX(-1.5deg); }\n}',
    explain: [
      { word: "@keyframes floatA & floatB", text: "Two bobbing recipes at opposite tilt angles (-8deg vs 10deg) so keychains float naturally out of sync." },
      { word: "translateY(-14px)", text: "Lifts the keychain upward by 14 pixels at the 50% midpoint." },
      { word: "@keyframes windFloatTop & Bottom", text: "Drifts text sideways, upward, and leans it (skewX) like wind blowing across liquid." }
    ],
    tip: "Next we add the collage and fade-up keyframes in Step 12!"
  },
  {
    title: "Step 12: Collage & Fade-Up Keyframes (style.css)",
    desc: "Add the bottom collage animations and entrance fadeUp classes right below the hero keyframes:",
    code: '@keyframes slowWheel {\n  0%, 100% { transform: rotate(-6deg) translateY(0px); }\n  50% { transform: rotate(8deg) translateY(-10px); }\n}\n\n@keyframes partFloat {\n  0%, 100% { transform: translateY(0px); }\n  50% { transform: translateY(-12px); }\n}\n\n@keyframes fadeUp {\n  from { opacity: 0; transform: translateY(22px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.reveal-text {\n  animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n\n.delay-2 {\n  animation-delay: 0.3s;\n  opacity: 0;\n}',
    explain: [
      { word: "@keyframes slowWheel & partFloat", text: "Gently rocks the cat-paw color wheel and floats the exploded switch diagram." },
      { word: "@keyframes fadeUp", text: "Fades elements from invisible (opacity: 0) and 22px lower up into their resting spot." },
      { word: "forwards", text: "Tells the animation to stay visible at the end instead of resetting back to invisible." },
      { word: ".delay-2 { animation-delay: 0.3s; opacity: 0; }", text: "Waits 0.3s before fading in the hero mission row." }
    ],
    tip: "Now let us style the Hero stage and CLICK typography in Step 13!"
  },
  {
    title: "Step 13: Hero Stage & CLICK Liquid Text (style.css)",
    desc: "Add the Hero container and liquid gradient hover styles for the top word CLICK:",
    code: '.hero-editorial {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 1.5rem 2rem 4rem;\n  text-align: center;\n}\n\n.hero-stage-wrapper {\n  position: relative;\n  max-width: 960px;\n  margin: 1rem auto 3rem;\n  padding: 5rem 1rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.hero-typography {\n  position: relative;\n  z-index: 2;\n  user-select: none;\n  line-height: 1.25;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.line-top {\n  display: block;\n  padding: 0.15em 0.35em;\n  font-family: "Acidrop", sans-serif;\n  font-size: clamp(4.2rem, 12vw, 8.2rem);\n  font-weight: normal;\n  letter-spacing: 0.04em;\n  cursor: pointer;\n  background: linear-gradient(120deg, #6E8C69 0%, #7D9E77 45%, #E85432 55%, #D94323 100%);\n  background-size: 240% 100%;\n  background-position: 100% 0;\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  transition: background-position 0.75s cubic-bezier(0.25, 1, 0.35, 1), filter 0.3s ease;\n  animation: windFloatTop 5.5s ease-in-out infinite;\n  filter: drop-shadow(0 8px 14px rgba(232, 84, 50, 0.16));\n}\n\n.line-top:hover {\n  background-position: 0% 0;\n  filter: drop-shadow(0 10px 18px rgba(110, 140, 105, 0.25));\n}',
    explain: [
      { word: "position: relative; (on hero-stage-wrapper)", text: "Sets the boundary fence so the 4 orbiting keychains position themselves around this stage." },
      { word: "z-index: 2; user-select: none;", text: "Places text on layer 2 (behind keychains on layer 3) and prevents accidental text highlighting." },
      { word: "font-size: clamp(4.2rem, 12vw, 8.2rem);", text: "Fluid sizing: never smaller than 4.2rem, scales with 12% of screen width, never bigger than 8.2rem." },
      { word: "background-size: 240% 100%; background-position: 100% 0;", text: "Makes the 2-color gradient wider than the text and shows the orange-red half first." },
      { word: "background-clip: text; color: transparent;", text: "Uses the letters like a cookie cutter so the gradient shines through the text shape." },
      { word: ".line-top:hover { background-position: 0% 0; }", text: "Slides the sage green half across CLICK over 0.75s when hovered!" }
    ],
    tip: "Next we add the matching liquid hover rule for your vibe in Step 14!"
  },
  {
  title: "Step 14: Style 'your vibe' Liquid Text (style.css)",
desc: "Add the SuperBubble styling and reverse liquid gradient for .line-bottom:",
code: '.line-bottom {\n  display: block;\n  opacity: 1 !important;\n  padding: 0.1em 0.35em;\n  margin-top: 0.1rem;\n  font-family: "SuperBubble", sans-serif;\n  font-size: clamp(2.8rem, 8vw, 5.6rem);\n  font-weight: normal;\n  letter-spacing: 0.03em;\n  cursor: pointer;\n  background: linear-gradient(120deg, #E85432 0%, #F06443 45%, #6E8C69 55%, #5B7856 100%);\n  background-size: 240% 100%;\n  background-position: 100% 0;\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  transition: background-position 0.75s cubic-bezier(0.25, 1, 0.35, 1), filter 0.3s ease;\n  animation: windFloatBottom 6.2s ease-in-out infinite;\n  filter: drop-shadow(0 8px 14px rgba(110, 140, 105, 0.16));\n}\n\n.line-bottom:hover {\n  background-position: 0% 0;\n  filter: drop-shadow(0 10px 18px rgba(232, 84, 50, 0.25));\n}',
explain: [
{ word: "font-family: "SuperBubble", sans-serif;", text: "Applies the bubbly custom font to your vibe." },
{ word: "linear-gradient(120deg, #E85432 ..., #6E8C69 ...)", text: "Starts sage green (at 100% 0) and pours orange-red across when hovered (0% 0)." },
{ word: "animation: windFloatBottom 6.2s ease-in-out infinite;", text: "Sways at 6.2s (slightly slower than CLICK's 5.5s) for organic motion." }
],
tip: "Press Click & Run and hover over CLICK and your vibe!"
},
{
title: "Step 15: 4 Orbiting Keychains & Squish Effect (style.css)",
desc: "Add the rules to float the 4 keychains around the corners and squish them down when clicked:",
code: '.orbit-item {\n  position: absolute;\n  width: clamp(135px, 21vw, 225px);\n  height: auto;\n  object-fit: contain;\n  z-index: 3;\n  filter: drop-shadow(0 16px 24px rgba(37, 40, 37, 0.16));\n  cursor: pointer;\n  transition: transform 0.2s ease;\n}\n\n.orbit-item:active {\n  transform: scale(0.88) !important;\n  animation: none !important;\n}\n\n.pos-tl { top: -15px; left: 0%; animation: floatA 4.2s ease-in-out infinite; }\n.pos-tr { top: -10px; right: 0%; width: clamp(150px, 23vw, 245px); animation: floatB 4.8s ease-in-out infinite; }\n.pos-bl { bottom: -20px; left: 1%; animation: floatB 4.5s ease-in-out infinite 0.6s; }\n.pos-br { bottom: -20px; right: 1%; animation: floatA 4s ease-in-out infinite 0.3s; }',
explain: [
{ word: "position: absolute; z-index: 3;", text: "Pins keychains to exact coordinates on layer 3 (in front of the hero text)." },
{ word: "filter: drop-shadow(...)", text: "Draws a soft realistic shadow hugging the exact transparent PNG cutout edges." },
{ word: ".orbit-item:active { transform: scale(0.88) !important; }", text: "Squishes any keychain down to 88% when clicked like pressing a mechanical switch!" },
{ word: ".pos-tl, .pos-tr, .pos-bl, .pos-br", text: "Positions each keychain at its corner with staggered animation durations (4.2s, 4.8s, 4.5s, 4s)." }
],
tip: "Press Click & Run and click each of the 4 floating keychains!"
},
{
title: "Step 16: Hero Mission Row & Pill Buttons (style.css)",
desc: "Style the mission statement row and rounded Explore / Custom Order buttons:",
code: '.hero-footer-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  text-align: left;\n  gap: 2rem;\n  margin-top: 1rem;\n}\n\n.hero-left-note { font-size: 0.85rem; color: var(--ink-muted); }\n.hero-right-note { max-width: 420px; font-size: 0.92rem; color: var(--ink-muted); }\n.hero-pills { margin-top: 1rem; display: flex; gap: 0.75rem; }\n\n.pill-btn {\n  display: inline-block;\n  padding: 0.55rem 1.35rem;\n  border-radius: 999px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  text-decoration: none;\n  transition: all 0.2s ease;\n}\n\n.pill-accent { background-color: var(--accent-terracotta); color: #FFFFFF; }\n.pill-accent:hover { background-color: var(--accent-hover); transform: translateY(-2px); }\n.pill-outline { border: 1px solid var(--ink-dark); color: var(--ink-dark); }\n.pill-outline:hover { background-color: var(--ink-dark); color: #FFFFFF; }',
explain: [
{ word: "align-items: flex-end; text-align: left;", text: "Aligns the left mission note and right paragraph along their bottom edges." },
{ word: "border-radius: 999px;", text: "Rounds sharp corners into smooth pill-shaped buttons." },
{ word: ".pill-accent & .pill-outline", text: "Terracotta solid button for primary action; dark outlined button for secondary action." }
],
tip: "The entire Hero section is now finished!"
},
---

### Block 3 of 4: Steps 17–28 (Second Half of `style.css` + All of `script.js`)
Press `Enter` at the bottom of Block 2 and paste **Block 3**:

```javascript
  {
    title: "Step 17: New Arrivals Band & Arrow Buttons (style.css)",
    desc: "Style the sage green New Arrivals band and the circular ← / → carousel control buttons:",
    code: '.arrivals-band {\n  background-color: var(--band-sage);\n  color: #FFFFFF;\n  padding: 4rem 2rem 5rem;\n  overflow: hidden;\n}\n\n.arrivals-top {\n  max-width: 1100px;\n  margin: 0 auto 2rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.arrivals-top span { font-size: 0.82rem; letter-spacing: 0.08em; opacity: 0.9; }\n.arrivals-top h2 { font-size: 1.6rem; letter-spacing: 0.14em; font-weight: 700; }\n\n.carousel-controls button {\n  background: rgba(255, 255, 255, 0.22);\n  border: none;\n  color: #FFFFFF;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  cursor: pointer;\n  font-size: 1rem;\n  margin-left: 0.4rem;\n  transition: background 0.2s ease;\n}\n\n.carousel-controls button:hover { background: var(--accent-terracotta); }',
    explain: [
      { word: "background-color: var(--band-sage); color: #FFFFFF;", text: "Paints the full-width product showcase sage green with crisp white text." },
      { word: "rgba(255, 255, 255, 0.22); border-radius: 50%;", text: "Creates translucent white circular arrow buttons (50% radius = perfect circle)." }
    ],
    tip: "Next we style the 3 sliding carousel cards in Step 18!"
  },
  {
    title: "Step 18: 3-Card Carousel Stage & Positions (style.css)",
    desc: "Add the CSS rules that position pos-center in front and pos-left / pos-right off to the sides:",
    code: '.carousel-stage {\n  position: relative;\n  max-width: 960px;\n  height: 360px;\n  margin: 0 auto;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.arrival-card {\n  position: absolute;\n  width: 280px;\n  background-color: #B4C3B0;\n  border: 1px solid rgba(255, 255, 255, 0.45);\n  border-radius: 20px;\n  padding: 1.5rem;\n  text-align: center;\n  cursor: pointer;\n  transition: all 0.65s cubic-bezier(0.25, 1, 0.35, 1);\n}\n\n.arrival-card.pos-center {\n  transform: translateX(0) scale(1.08);\n  z-index: 3;\n  opacity: 1;\n  background-color: #C2D0BE;\n  box-shadow: 0 20px 35px rgba(37, 40, 37, 0.18);\n}\n\n.arrival-card.pos-left { transform: translateX(-310px) scale(0.86); z-index: 1; opacity: 0.78; }\n.arrival-card.pos-right { transform: translateX(310px) scale(0.86); z-index: 1; opacity: 0.78; }',
    explain: [
      { word: "position: absolute; (on arrival-card)", text: "Stacks all 3 cards at the center origin so translateX can slide them smoothly." },
      { word: ".pos-center { transform: translateX(0) scale(1.08); z-index: 3; }", text: "Keeps the active card centered, enlarges it to 108%, and lifts it to layer 3 with a drop shadow." },
      { word: ".pos-left & .pos-right", text: "Shifts side cards -310px left and +310px right at 86% size and 78% opacity." },
      { word: "transition: all 0.65s cubic-bezier(0.25, 1, 0.35, 1);", text: "Animates position, size, and opacity smoothly whenever script.js swaps classes." }
    ],
    tip: "Next we style the images, titles, prices, and Order Now pills inside each card in Step 19!"
  },
  {
    title: "Step 19: Card Images, Prices & Order Pills (style.css)",
    desc: "Add the inner card styles right below .pos-right in style.css:",
    code: '.arrival-img-wrap {\n  height: 175px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 0.9rem;\n}\n\n.arrival-img-wrap img {\n  max-width: 100%;\n  max-height: 165px;\n  object-fit: contain;\n  border-radius: 12px;\n  transition: transform 0.3s ease;\n}\n\n.arrival-card.pos-center:hover .arrival-img-wrap img {\n  transform: scale(1.06) rotate(-3deg);\n}\n\n.arrival-card h3 { font-size: 1.1rem; font-weight: 600; margin-bottom: 0.25rem; }\n.arrival-card .price { font-size: 0.95rem; opacity: 0.95; margin-bottom: 0.9rem; }\n\n.card-pill {\n  display: inline-block;\n  background-color: #FFFFFF;\n  color: var(--ink-dark);\n  padding: 0.45rem 1.25rem;\n  border-radius: 999px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background 0.2s ease, color 0.2s ease;\n}\n\n.card-pill:hover { background-color: var(--accent-terracotta); color: #FFFFFF; }',
    explain: [
      { word: ".arrival-img-wrap { height: 175px; }", text: "Gives every product image an equal-height stage so titles and prices align horizontally across all 3 cards." },
      { word: ".arrival-card.pos-center:hover img", text: "Playfully tilts (-3deg) and enlarges the product photo when hovering over the center card." },
      { word: ".card-pill & :hover", text: "White capsule button that turns terracotta orange when hovered." }
    ],
    tip: "Press Click & Run to see the styled 3-card showcase!"
  },
  {
    title: "Step 20: About Section Grid & Scroll Reveal (style.css)",
    desc: "Style the bottom About section, scroll reveal transition, and 2-column grid:",
    code: '.editorial-bottom {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 4.5rem 2rem 2rem;\n  position: relative;\n}\n\n.reveal-on-scroll {\n  opacity: 0;\n  transform: translateY(30px);\n  transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.reveal-on-scroll.is-visible {\n  opacity: 1;\n  transform: translateY(0);\n}\n\n.bottom-grid {\n  display: grid;\n  grid-template-columns: 1fr 1.2fr;\n  gap: 2.5rem;\n  align-items: center;\n  position: relative;\n  z-index: 2;\n}\n\n.bottom-copy p {\n  font-size: 0.96rem;\n  color: var(--ink-muted);\n  margin-bottom: 1rem;\n  max-width: 380px;\n}',
    explain: [
      { word: ".reveal-on-scroll & .is-visible", text: "Starts hidden (opacity: 0, 30px down) and glides up to opacity: 1 when script.js adds .is-visible." },
      { word: "display: grid; grid-template-columns: 1fr 1.2fr;", text: "Splits .bottom-grid into 2 columns (1 part left for text, 1.2 parts right for the cat-paw collage)." },
      { word: "z-index: 2;", text: "Keeps the text and button in front of the giant background CLICKS watermark." }
    ],
    tip: "Next we style the cat-paw collage images, giant watermark, and footer in Step 21!"
  },
  {
    title: "Step 21: Cat-Paw Collage, CLICKS Watermark & Footer (style.css)",
    desc: "Add the collage image animations, giant CLICKS background watermark, and bottom footer styles:",
    code: '.bottom-collage { display: flex; gap: 1.25rem; align-items: center; }\n\n.collage-sm, .collage-lg {\n  object-fit: contain;\n  background-color: transparent;\n  filter: drop-shadow(0 14px 20px rgba(37, 40, 37, 0.14));\n  cursor: pointer;\n  transition: transform 0.2s ease;\n}\n\n.collage-sm { width: 44%; height: auto; max-height: 220px; animation: slowWheel 6s ease-in-out infinite; }\n.collage-lg { width: 56%; height: auto; max-height: 270px; animation: partFloat 4.5s ease-in-out infinite 0.5s; }\n.collage-sm:active, .collage-lg:active { transform: scale(0.92) !important; animation: none !important; }\n\n.giant-watermark {\n  font-family: "Acidrop", sans-serif;\n  font-size: clamp(4.5rem, 15vw, 11rem);\n  font-weight: normal;\n  letter-spacing: 0.06em;\n  color: var(--watermark-tint);\n  line-height: 1;\n  padding: 0.1em 0;\n  margin-top: -1.2rem;\n  user-select: none;\n  pointer-events: none;\n  transition: transform 0.15s ease-out;\n}\n\n.mini-footer {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 1.5rem 2rem 2.5rem;\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.82rem;\n  color: var(--ink-muted);\n  border-top: 1px solid #E4E0D6;\n}',
    explain: [
      { word: ".collage-sm (44%) & .collage-lg (56%)", text: "Sizes the color wheel and exploded cat-paw diagram side-by-side with rocking animations and click squish." },
      { word: "pointer-events: none; (on giant-watermark)", text: "Makes the giant CLICKS word invisible to mouse clicks so buttons overlapping it stay clickable." },
      { word: "margin-top: -1.2rem;", text: "Negative margin tucks CLICKS slightly up behind the collage for an editorial magazine look." },
      { word: ".mini-footer", text: "Spreads the collection credit and copyright notice apart above a subtle top border." }
    ],
    tip: "One last CSS step left: mobile responsive rules in Step 22!"
  },
  {
    title: "Step 22: Mobile Responsive @media Rules (style.css)",
    desc: "Add this @media block at the very bottom of style.css so your site adapts cleanly to phones and tablets:",
    code: '@media (max-width: 820px) {\n  .hero-stage-wrapper { padding: 4.5rem 0.5rem; }\n  .orbit-item { width: 115px; }\n  .pos-tr { width: 125px; }\n  .pos-tl { top: -5px; left: 0; }\n  .pos-tr { top: -5px; right: 0; }\n  .pos-bl { bottom: -5px; left: 2%; }\n  .pos-br { bottom: -5px; right: 2%; }\n  .hero-footer-row { flex-direction: column; align-items: flex-start; }\n  .arrival-card { width: 230px; }\n  .arrival-card.pos-left { transform: translateX(-160px) scale(0.78); }\n  .arrival-card.pos-right { transform: translateX(160px) scale(0.78); }\n  .bottom-grid { grid-template-columns: 1fr; }\n  .giant-watermark { margin-top: 1rem; }\n}',
    explain: [
      { word: "@media (max-width: 820px)", text: "Turns on these rules ONLY when the screen width is 820 pixels or smaller." },
      { word: ".orbit-item { width: 115px; }", text: "Shrinks the 4 corner keychains so they do not cover CLICK your vibe on narrow phones." },
      { word: "translateX(-160px) & translateX(160px)", text: "Pulls the left and right carousel cards closer together so they fit on smaller screens." },
      { word: "grid-template-columns: 1fr;", text: "Stacks the About text and cat-paw collage into 1 single vertical column on phones." }
    ],
    tip: "All of style.css is 100% complete! Open script.js (2nd icon on the green bar) for Steps 23–28."
  },
  {
title: "Step 23: Wait for HTML & Grab Elements (script.js)",
desc: "In script.js, start by waiting for the HTML to load and grabbing our carousel elements:",
code: 'document.addEventListener("DOMContentLoaded", () => {\n  const cards = document.querySelectorAll(".arrival-card");\n  const prevBtn = document.getElementById("prevBtn");\n  const nextBtn = document.getElementById("nextBtn");\n  const stage = document.querySelector(".carousel-stage");\n  let activeIndex = 1;',
explain: [
{ word: "document.addEventListener("DOMContentLoaded", () => {", text: "Waits until every HTML brick finishes building before running any JavaScript." },
{ word: "const cards = document.querySelectorAll(".arrival-card");", text: "Finds all 3 product cards and saves them in a list called cards (index 0, 1, 2)." },
{ word: "document.getElementById("prevBtn") & nextBtn", text: "Grabs the left (←) and right (→) arrow buttons by their unique IDs." },
{ word: "document.querySelector(".carousel-stage")", text: "Grabs the carousel stage container so we can detect when the mouse hovers over it." },
{ word: "let activeIndex = 1;", text: "Creates a changeable number starting at 1 (Card 1 = Cat Paw Clicker in the center)." }
],
tip: "Leave the closing }); open—we will add the rest of our JS inside it in Steps 24–28!"
},
{
title: "Step 24: Write updateCarousel() Position Logic (script.js)",
desc: "Type this function inside DOMContentLoaded to assign pos-center, pos-left, and pos-right to the 3 cards:",
code: '  function updateCarousel() {\n    cards.forEach((card, i) => {\n      card.classList.remove("pos-left", "pos-center", "pos-right");\n\n      if (i === activeIndex) {\n        card.classList.add("pos-center");\n      } else if (i === (activeIndex + 2) % 3) {\n        card.classList.add("pos-left");\n      } else {\n        card.classList.add("pos-right");\n      }\n    });\n  }',
explain: [
{ word: "function updateCarousel()", text: "Creates a reusable command we can call whenever activeIndex changes." },
{ word: "cards.forEach((card, i) => ...)", text: "Loops through each card along with its position number i (0, 1, or 2)." },
{ word: "card.classList.remove(...)", text: "Wipes away old position classes before giving the card its new spot." },
{ word: "if (i === activeIndex)", text: "If this card matches activeIndex, put it in the center spotlight (pos-center)." },
{ word: "(activeIndex + 2) % 3", text: "Modulo (%) remainder math wraps numbers in a circle (0 → 1 → 2 → 0) to pick the left neighbor!" }
],
tip: "Next we make clicking any side card glide it to the center in Step 25!"
},
{
title: "Step 25: Click Side Cards & Arrow Buttons (script.js)",
desc: "Add click listeners to the 3 cards and the prevBtn / nextBtn arrows:",
code: '  cards.forEach((card, i) => {\n    card.addEventListener("click", (e) => {\n      if (i !== activeIndex) {\n        e.preventDefault();\n        activeIndex = i;\n        updateCarousel();\n      }\n    });\n  });\n\n  if (prevBtn) {\n    prevBtn.addEventListener("click", () => {\n      activeIndex = (activeIndex + 2) % 3;\n      updateCarousel();\n    });\n  }\n\n  if (nextBtn) {\n    nextBtn.addEventListener("click", () => {\n      activeIndex = (activeIndex + 1) % 3;\n      updateCarousel();\n    });\n  }',
explain: [
{ word: "if (i !== activeIndex) { e.preventDefault(); }", text: "If you click a side card, e.preventDefault() stops WhatsApp from opening and brings that card to the center instead!" },
{ word: "prevBtn.addEventListener("click", ...)", text: "Steps activeIndex backward in the 3-card loop and calls updateCarousel()." },
{ word: "nextBtn.addEventListener("click", ...)", text: "Steps activeIndex forward in the 3-card loop and calls updateCarousel()." }
],
tip: "Next we add the 3.5-second auto-slide timer in Step 26!"
},
{
title: "Step 26: Auto-Slide Timer & Hover Pause (script.js)",
desc: "Add setInterval so the carousel slides automatically every 3.5 seconds, and pauses when hovered:",
code: '  let autoSlide = setInterval(() => {\n    activeIndex = (activeIndex + 1) % 3;\n    updateCarousel();\n  }, 3500);\n\n  if (stage) {\n    stage.addEventListener("mouseenter", () => clearInterval(autoSlide));\n    stage.addEventListener("mouseleave", () => {\n      autoSlide = setInterval(() => {\n        activeIndex = (activeIndex + 1) % 3;\n        updateCarousel();\n      }, 3500);\n    });\n  }\n\n  updateCarousel();',
explain: [
{ word: "setInterval(..., 3500)", text: "Runs the slide function repeatedly every 3500 milliseconds (3.5 seconds)." },
{ word: "mouseenter & clearInterval(autoSlide)", text: "Pauses the timer when your mouse hovers over the stage so cards do not move while you click Order Now!" },
{ word: "mouseleave", text: "Restarts the 3.5-second timer as soon as your mouse leaves the stage." },
{ word: "updateCarousel();", text: "Runs once immediately on page load to set initial positions." }
],
tip: "Press Click & Run and watch the cards glide on their own!"
},
{
title: "Step 27: Scroll Reveal IntersectionObserver (script.js)",
desc: "Add the IntersectionObserver so the About section smoothly fades in when you scroll down to it:",
code: '  const observer = new IntersectionObserver((entries) => {\n    entries.forEach(entry => {\n      if (entry.isIntersecting) {\n        entry.target.classList.add("is-visible");\n      }\n    });\n  }, { threshold: 0.2 });\n\n  document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));',
explain: [
{ word: "new IntersectionObserver(...)", text: "Creates a smart scroll watcher that detects when elements enter your screen." },
{ word: "if (entry.isIntersecting)", text: "True when the element scrolls into view—adds .is-visible to trigger the CSS fade-up." },
{ word: "{ threshold: 0.2 }", text: "Triggers as soon as 20% of the section becomes visible on screen." },
{ word: "observer.observe(el)", text: "Tells the watcher to monitor every element with class="reveal-on-scroll"." }
],
tip: "One final step left: parallax watermark scroll in Step 28!"
},
{
title: "Step 28: Parallax CLICKS Watermark & Export! 🎉",
desc: "Add the parallax watermark scroll effect and closing }); at the bottom of script.js, then press Click & Run and Export HTML:",
code: '  const watermark = document.getElementById("watermark");\n  if (watermark) {\n    window.addEventListener("scroll", () => {\n      const rect = watermark.getBoundingClientRect();\n      if (rect.top < window.innerHeight && rect.bottom > 0) {\n        const shift = (window.innerHeight - rect.top) * 0.06;\n        watermark.style.transform = "translateX(" + (shift - 25) + "px)";\n      }\n    });\n  }\n});',
explain: [
{ word: "document.getElementById("watermark")", text: "Grabs the giant CLICKS watermark div." },
{ word: "watermark.getBoundingClientRect()", text: "Measures how far the watermark is from the top and bottom of your browser window." },
{ word: "(window.innerHeight - rect.top) * 0.06", text: "Calculates a gentle horizontal pixel shift as you scroll down." },
{ word: "watermark.style.transform = "translateX(...)"", text: "Moves the giant CLICKS watermark smoothly sideways in real time!" },
{ word: "});", text: "Closes the DOMContentLoaded listener from Step 23. You finished all 28 steps!" }
],
tip: "Click Export HTML ↓ at the top right to download your complete, self-written Pocket Click website!"
}
];
    
---

### Block 4 of 4: Editor Engine Logic (Paste Right Below Block 3)
Press `Enter` at the bottom of Block 3 (`];`) and paste **Block 4**:

```javascript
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

  const linkRegex = new RegExp(L + 'link[^>]*style\\.css[^>]*' + R, 'i');
  doc = doc.replace(linkRegex, styleTag);

  const scriptRegex = new RegExp(L + 'script[^>]*script\\.js[^>]*' + R + '\\s*' + L + '/script' + R, 'i');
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
