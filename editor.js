// Starter code pre-loaded so students can immediately see images and custom fonts working
const files = {
  html: `<header class="top-bar">
  <img src="images/logo.png" alt="Pocket Click Logo" class="logo">
  <h1>CLICK your vibe</h1>
  <p>Edit this HTML, style.css, or script.js and press Run!</p>
  <button id="clickBtn">Click Me! (0)</button>
</header>`,

  css: `@font-face {
  font-family: 'Acidrop';
  src: url('fonts/Acidrop Demo.ttf') format('truetype');
}

body {
  background-color: #F7F5F0;
  font-family: 'Times New Roman', serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  margin: 0;
}

.top-bar {
  background: #9EB09A;
  color: white;
  padding: 2.5rem;
  border-radius: 24px;
  text-align: center;
  max-width: 420px;
}

.logo {
  width: 64px;
  height: 64px;
  object-fit: contain;
}

h1 {
  font-family: 'Acidrop', sans-serif;
  font-weight: normal;
  font-size: 2.6rem;
  margin: 0.5rem 0;
  color: #FF7828;
}

button {
  margin-top: 1rem;
  background: #C86D51;
  color: white;
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: bold;
  cursor: pointer;
}`,

  js: `let count = 0;
const btn = document.getElementById('clickBtn');

btn.addEventListener('click', () => {
  count++;
  btn.textContent = 'Click Me! (' + count + ')';
});`
};

const fileNames = {
  html: 'index.html',
  css: 'style.css',
  js: 'script.js'
};

let currentFile = 'html';

const editor = document.getElementById('codeEditor');
const activeTab = document.getElementById('activeFileName');
const preview = document.getElementById('livePreview');
const fileItems = document.querySelectorAll('.file-item');

// Load initial HTML file
editor.value = files.html;

// Save changes as the student types
editor.addEventListener('input', () => {
  files[currentFile] = editor.value;
});

// Switch between index.html, style.css, and script.js
fileItems.forEach(item => {
  item.addEventListener('click', () => {
    fileItems.forEach(el => el.classList.remove('active'));
    item.classList.add('active');

    currentFile = item.dataset.file;
    activeTab.textContent = fileNames[currentFile];
    editor.value = files[currentFile];
  });
});

// Combine HTML + CSS + JS and inject into the right-hand iframe
function runCode() {
  const fullPage = `
    <!DOCTYPE html>
    <html>
      <head>
        <base href="${window.location.href}">
        <style>${files.css}</style>
      </head>
      <body>
        ${files.html}
        <script>${files.js}<\/script>
      </body>
    </html>
  `;
  preview.srcdoc = fullPage;
}

document.getElementById('runBtn').addEventListener('click', runCode);

// Download combined single-file webpage
document.getElementById('downloadBtn').addEventListener('click', () => {
  const fullPage = `<!DOCTYPE html>\n<html>\n<head>\n<style>\n${files.css}\n</style>\n</head>\n<body>\n${files.html}\n<script>\n${files.js}\n<\/script>\n</body>\n</html>`;
  const blob = new Blob([fullPage], { type: 'text/html' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'my-pocket-click-site.html';
  link.click();
});

// Run once when the playground opens
runCode();
