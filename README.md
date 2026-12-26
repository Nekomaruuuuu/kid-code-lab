# Pocket Click Kid's Code Lab

An interactive, 3-column browser coding playground designed to help students learn **HTML**, **CSS**, and **JavaScript** step by step with instant live previews.

## Project Folder Structure

kid-code-lab/
├── index.html          # 3-column workspace layout (Sidebar, Code Editor, Live Output)
├── style.css           # Clean, high-contrast Raspberry Pi-inspired editor styling
├── editor.js           # File switcher, iframe live preview engine, and HTML exporter
├── README.md           # Project overview and classroom usage guide
├── fonts/              # Custom local TrueType (.ttf) fonts for student projects
│   ├── Acidrop Demo.ttf
│   └── Super Bubble.ttf
└── images/             # Transparent PNG product cutouts and brand logo
    ├── logo.png
    ├── hero-floating-1.png
    ├── hero-floating-2.png
    ├── hero-floating-3.png
    ├── hero-floating-4.png
    ├── plain-clicker.png
    ├── cat-paw-clicker.png
    ├── name-clicker.png
    ├── detail-1.png
    └── detail-2.png

## How It Works

1. **Project Files Sidebar (`index.html`, `style.css`, `script.js`):** Click any file on the left to load its code into the center editor without losing changes in the other files.
2. **Live Output (`<iframe srcdoc>`):** Pressing **Run ▶** combines the student's HTML, CSS, and JavaScript in memory and renders it safely inside the right-hand preview frame, using `<base href>` so `images/` and `fonts/` load properly.
3. **Download Project:** Exports the student's finished creation into a single self-contained `.html` file they can save or share.

## Hosting on GitHub Pages

1. Create a **Public** repository named `kid-code-lab` (with **Add README** toggled **Off**).
2. Upload `index.html`, `style.css`, `editor.js`, `README.md`, `fonts/`, and `images/` to the root folder.
3. Go to **Settings > Pages**, select **`main`** under **Branch**, and click **Save** to publish your live classroom link.
