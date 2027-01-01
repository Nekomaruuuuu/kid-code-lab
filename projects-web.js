window.WEB_PROJECTS = {
  '1-1': {
    id: 'w1-1',
    title: 'L1 • P1: My First Bunny Bio Card',
    starter: {
      html: '<!-- Step 1: Add an <h1> heading, a <p> bio, and an <img> mascot -->\n<div class="bio-card">\n  <h1>Hello, I am Web Bunny!</h1>\n  \n</div>',
      css: 'body {\n  font-family: sans-serif;\n  background: #FFFBF0;\n  display: flex;\n  justify-content: center;\n  padding: 40px;\n}\n.bio-card {\n  background: #FFF5F8;\n  border: 2px dashed #E8A0A7;\n  border-radius: 20px;\n  padding: 24px;\n  text-align: center;\n  max-width: 340px;\n}\nimg { width: 120px; }',
      js: ''
    },
    steps: [
      {
        title: 'Step 1: Add a Heading (<h1>)',
        goal: 'Make sure your <h1> heading has your mascot or creator name inside.',
        hint: 'Add an <h1> tag with text inside <div class="bio-card">.',
        check: (doc) => {
          const h1 = doc.querySelector('h1');
          return h1 && h1.textContent.trim().length >= 3;
        }
      },
      {
        title: 'Step 2: Write a Short Bio (<p>)',
        goal: 'Add a <p> paragraph introducing what you love to build or eat.',
        hint: 'Type <p>I love coding websites and drinking strawberry milk!</p> below your <h1>.',
        check: (doc) => {
          const p = doc.querySelector('p');
          return p && p.textContent.trim().length >= 5;
        }
      },
      {
        title: 'Step 3: Show Your Mascot (<img>)',
        goal: 'Add <img src="logo/web-bunny-logo.png" alt="Bunny"> inside your card!',
        hint: 'Use <img src="logo/web-bunny-logo.png" alt="Bunny"> inside .bio-card.',
        check: (doc) => {
          const img = doc.querySelector('img');
          return img && img.getAttribute('src') && img.getAttribute('src').trim().length > 3;
        }
      }
    ]
  },
  '1-2': {
    id: 'w1-2',
    title: 'L1 • P2: Boba & Snack Menu List',
    starter: {
      html: '<div class="menu-card">\n  <h1>TechBunny Café Menu</h1>\n  <!-- Add a <ul> list with at least 2 <li> snacks and an <a> link -->\n  <ul>\n    <li>Strawberry Boba Tea</li>\n  </ul>\n</div>',
      css: 'body { background: #FFFBF0; font-family: sans-serif; padding: 30px; }\n.menu-card { background: #FAF4E5; border: 2px solid #FADADD; border-radius: 18px; padding: 20px; max-width: 360px; margin: auto; }',
      js: ''
    },
    steps: [
      {
        title: 'Step 1: Add 3 Menu Items (<li>)',
        goal: 'Add at least 3 <li> snack or drink items inside your <ul> list.',
        hint: 'Add two more <li>...</li> lines inside <ul>...</ul>.',
        check: (doc) => doc.querySelectorAll('ul li').length >= 3
      },
      {
        title: 'Step 2: Add an Order Link (<a>)',
        goal: 'Add an <a href="#order">Order Now</a> link below the list.',
        hint: 'Type <a href="#order">Order Now</a> inside .menu-card.',
        check: (doc) => {
          const a = doc.querySelector('a');
          return a && a.textContent.trim().length >= 2;
        }
      }
    ]
  },
  '1-3': {
    id: 'w1-3',
    title: 'L1 • P3: Pastel Sticker Profile Card',
    starter: {
      html: '<div class="sticker-card">\n  <img src="logo/web-bunny-logo.png" alt="Bunny">\n  <h2>Web Bunny Creator</h2>\n  <p>Level 1 Pastel Designer</p>\n</div>',
      css: 'body { background: #FFFBF0; font-family: sans-serif; padding: 30px; }\n.sticker-card {\n  max-width: 320px;\n  margin: auto;\n  padding: 20px;\n  text-align: center;\n  /* Add background, border, and border-radius below */\n}\nimg { width: 100px; }',
      js: ''
    },
    steps: [
      {
        title: 'Step 1: Pastel Background & Border',
        goal: 'Give .sticker-card a background color and a border in style.css.',
        hint: 'Inside .sticker-card { }, add background: #FFF5F8; and border: 3px dashed #C24D78;',
        check: (doc, html, css) => /background/i.test(css) && /border/i.test(css)
      },
      {
        title: 'Step 2: Rounded Sticker Corners',
        goal: 'Add border-radius: 24px; to .sticker-card.',
        hint: 'Add border-radius: 24px; inside .sticker-card { }.',
        check: (doc, html, css) => /border-radius\s*:\s*\d+/i.test(css)
      }
    ]
  },
  '1-4': {
    id: 'w1-4',
    title: 'L1 • P4: Pocket Click Navigation Bar',
    starter: {
      html: '<header class="navbar">\n  <span class="logo">TECHBUNNY</span>\n  <nav>\n    <a href="#shop">Shop</a>\n    <a href="#about">About</a>\n  </nav>\n</header>',
      css: 'body { margin: 0; font-family: sans-serif; background: #FFFBF0; }\n.navbar {\n  background: #FAF4E5;\n  padding: 14px 24px;\n  /* Add display: flex and justify-content: space-between */\n}\nnav a { margin-left: 14px; color: #5A3A35; text-decoration: none; font-weight: bold; }',
      js: ''
    },
    steps: [
      {
        title: 'Step 1: Turn Navbar into Flexbox',
        goal: 'Add display: flex; inside .navbar in style.css.',
        hint: 'Type display: flex; inside .navbar { }.',
        check: (doc, html, css) => /display\s*:\s*flex/i.test(css)
      },
      {
        title: 'Step 2: Space Logo & Links Apart',
        goal: 'Add justify-content: space-between; inside .navbar.',
        hint: 'Type justify-content: space-between; inside .navbar { }.',
        check: (doc, html, css) => /justify-content\s*:\s*space-between/i.test(css)
      }
    ]
  },
  '1-5': {
    id: 'w1-5',
    title: 'L1 • P5: My Digital Bunny Postcard',
    starter: {
      html: '<div class="postcard">\n  <img src="images/newlogo.png" alt="Logo">\n  <h1>Greetings from TechBunny Studio!</h1>\n  <p>Write your own custom postcard message here!</p>\n</div>',
      css: 'body { background: #FFFBF0; font-family: sans-serif; padding: 30px; }\n.postcard { background: #FFF5F8; border: 2px dashed #E8A0A7; border-radius: 22px; padding: 24px; max-width: 400px; margin: auto; text-align: center; }\nimg { width: 90px; }',
      js: ''
    },
    steps: [
      {
        title: 'Step 1: Customize Your Postcard Message',
        goal: 'Edit the <p> text so it has your own custom greeting (at least 12 characters).',
        hint: 'Change the text inside <p>...</p> to your own custom message.',
        check: (doc) => {
          const p = doc.querySelector('.postcard p');
          return p && p.textContent.trim().length >= 12 && !p.textContent.includes('Write your own');
        }
      },
      {
        title: 'Step 2: Add a Second Sticker or Link',
        goal: 'Add an <a> link or a second <img> sticker inside .postcard.',
        hint: 'Add <a href="#">Visit My Studio</a> at the bottom of .postcard.',
        check: (doc) => doc.querySelectorAll('.postcard a, .postcard img').length >= 2
      }
    ]
  }
};

window.getActiveProjectConfig = function () {
  const p = new URLSearchParams(window.location.search);
  const lvl = p.get('level') || '1';
  const proj = p.get('project') || '1';
  const key = lvl + '-' + proj;
  if (window.WEB_PROJECTS[key]) return window.WEB_PROJECTS[key];
  // Fallback template for Level 2 & Level 3 projects
  const id = 'w' + lvl + '-' + proj;
  return {
    id: id,
    title: 'Level ' + lvl + ' • Project ' + proj + ' Studio Build',
    starter: {
      html: '<div class="studio-box">\n  <img src="logo/web-bunny-logo.png" alt="Mascot">\n  <h1>Pocket Click Studio — L' + lvl + ' P' + proj + '</h1>\n  <p>Customize this layout with CSS Grid, hover glow, or @keyframes!</p>\n</div>',
      css: 'body { background: #FFFBF0; font-family: sans-serif; padding: 30px; }\n.studio-box { background: #FFF5F8; border: 2px solid #F6C6D4; border-radius: 22px; padding: 24px; max-width: 440px; margin: auto; text-align: center; transition: transform 0.2s; }\n.studio-box:hover { transform: translateY(-4px); }\nimg { width: 110px; }',
      js: ''
    },
    steps: [
      {
        title: 'Step 1: Customize Heading & Layout',
        goal: 'Update the <h1> title and add a new HTML element (<button>, <ul>, or <div>) inside .studio-box.',
        hint: 'Add a <button>Shop Now</button> or extra <div> card inside .studio-box.',
        check: (doc) => doc.querySelectorAll('.studio-box button, .studio-box ul, .studio-box div').length >= 1
      },
      {
        title: 'Step 2: Style Your Creation in CSS',
        goal: 'Add custom styling (such as background, border-radius, or color) in style.css.',
        hint: 'Style your new button or card in style.css!',
        check: (doc, html, css) => css.trim().length >= 80
      }
    ]
  };
};
