const L = String.fromCharCode(60);
const R = String.fromCharCode(62);

const files = { html: '', css: '', js: '' };
const fileNames = { html: 'index.html', css: 'style.css', js: 'script.js' };
let openTabs = ['html'];
let currentFile = 'html';
let currentStep = 0;
let steps = [];

const editor = document.getElementById('codeEditor');
const lineNumbers = document.getElementById('lineNumbers');
const preview = document.getElementById('livePreview');
const workspace = document.getElementById('workspace');
const editorTabsContainer = document.getElementById('editorTabs');
const fileItems = document.querySelectorAll('.file-item');

document.querySelectorAll('.rail-btn[data-panel]').forEach(btn => {
  btn.addEventListener('click', () => {
    workspace.classList.remove('collapsed');
    document.querySelectorAll('.rail-btn[data-panel]').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.drawer-pane').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('pane-' + btn.dataset.panel).classList.add('active');
  });
});

document.getElementById('collapseBtn').addEventListener('click', () => {
  workspace.classList.toggle('collapsed');
});

function updateLineNumbers() {
  const count = editor.value.split('\n').length;
  let text = '';
  for (let i = 1; i <= count; i++) text += i + '\n';
  lineNumbers.textContent = text;
}

function renderTabs() {
  editorTabsContainer.innerHTML = '';
  openTabs.forEach(fileKey => {
    const tab = document.createElement('button');
    tab.className = 'tab-btn' + (fileKey === currentFile ? ' active' : '');
    tab.textContent = fileNames[fileKey];
    if (fileKey !== 'html') {
      const x = document.createElement('span');
      x.textContent = ' ×';
      x.style.marginLeft = '6px';
      x.addEventListener('click', e => {
        e.stopPropagation();
        openTabs = openTabs.filter(t => t !== fileKey);
        if (currentFile === fileKey) switchFile(openTabs[openTabs.length - 1]);
        else renderTabs();
      });
      tab.appendChild(x);
    }
    tab.addEventListener('click', () => switchFile(fileKey));
    editorTabsContainer.appendChild(tab);
  });
}

function switchFile(fileKey) {
  if (!openTabs.includes(fileKey)) openTabs.push(fileKey);
  currentFile = fileKey;
  fileItems.forEach(el => el.classList.toggle('active', el.dataset.file === fileKey));
  editor.value = files[currentFile];
  updateLineNumbers();
  renderTabs();
}

switchFile('html');
editor.addEventListener('input', () => { files[currentFile] = editor.value; updateLineNumbers(); });
editor.addEventListener('scroll', () => { lineNumbers.scrollTop = editor.scrollTop; });
fileItems.forEach(item => item.addEventListener('click', () => switchFile(item.dataset.file)));

const instructionBody = document.getElementById('instructionBody');
const stepCounter = document.getElementById('stepCounter');
const prevStepBtn = document.getElementById('prevStepBtn');
const nextStepBtn = document.getElementById('nextStepBtn');

function renderStep() {
  if (!steps.length) return;
  const s = steps[currentStep];
  instructionBody.innerHTML = '';

  const h3 = document.createElement('h3');
  h3.textContent = s.title;
  instructionBody.appendChild(h3);

  const p = document.createElement('p');
  p.textContent = s.desc;
  instructionBody.appendChild(p);

  const pre = document.createElement('pre');
  pre.className = 'tut-snippet';
  pre.textContent = s.code;
  instructionBody.appendChild(pre);

  const ul = document.createElement('ul');
  ul.className = 'kid-explain-list';
  s.explain.forEach(item => {
    const li = document.createElement('li');
    const b = document.createElement('div');
    b.className = 'kid-code-word';
    b.textContent = item.word;
    const d = document.createElement('div');
    d.textContent = item.text;
    li.appendChild(b);
    li.appendChild(d);
    ul.appendChild(li);
  });
  instructionBody.appendChild(ul);

  const tip = document.createElement('div');
  tip.className = 'tip-box';
  tip.textContent = 'Tip: ' + s.tip;
  instructionBody.appendChild(tip);

  stepCounter.textContent = (currentStep + 1) + ' of ' + steps.length;
  prevStepBtn.disabled = currentStep === 0;
  nextStepBtn.disabled = currentStep === steps.length - 1;
}

prevStepBtn.addEventListener('click', () => { if (currentStep > 0) { currentStep--; renderStep(); } });
nextStepBtn.addEventListener('click', () => { if (currentStep < steps.length - 1) { currentStep++; renderStep(); } });

function parseStepsText(raw) {
  return raw.split('===STEP===').map(block => block.trim()).filter(Boolean).map(block => {
    const title = (block.match(/TITLE:\s*(.*)/) || ['', ''])[1].trim();
    const desc = (block.match(/DESC:\s*(.*)/) || ['', ''])[1].trim();
    const tip = (block.match(/TIP:\s*(.*)/) || ['', ''])[1].trim();
    const codeMatch = block.match(/CODE:\n([\s\S]*?)\nEXPLAIN:/);
    const code = codeMatch ? codeMatch[1] : '';
    const explainMatch = block.match(/EXPLAIN:\n([\s\S]*?)\nTIP:/);
    const explain = explainMatch ? explainMatch[1].split('\n').filter(Boolean).map(line => {
      const idx = line.indexOf('::');
      return idx > -1
        ? { word: line.slice(0, idx).trim(), text: line.slice(idx + 2).trim() }
        : { word: 'Note', text: line.trim() };
    }) : [];
    return { title, desc, code, explain, tip };
  });
}

fetch('steps.txt')
  .then(res => res.text())
  .then(txt => {
    steps = parseStepsText(txt);
    renderStep();
  });

const galleryImages = [
  'logo.png', 'hero-floating-1.png', 'hero-floating-2.png',
  'hero-floating-3.png', 'hero-floating-4.png', 'plain-clicker.png',
  'cat-paw-clicker.png', 'name-clicker.png', 'detail-1.png', 'detail-2.png'
];
const galleryGrid = document.getElementById('galleryGrid');
galleryImages.forEach(imgName => {
  const card = document.createElement('div');
  card.className = 'gallery-card';
  const img = document.createElement('img');
  img.src = 'images/' + imgName;
  const span = document.createElement('span');
  span.textContent = 'images/' + imgName;
  card.appendChild(img);
  card.appendChild(span);
  galleryGrid.appendChild(card);
});

const customFonts = [
  { name: 'Acidrop Demo', path: 'fonts/Acidrop Demo.ttf', family: 'StudioAcidrop' },
  { name: 'Super Bubble', path: 'fonts/Super Bubble.ttf', family: 'StudioSuperBubble' }
];

const fontGrid = document.getElementById('fontGrid');
if (fontGrid) {
  customFonts.forEach(f => {
    const card = document.createElement('div');
    card.className = 'font-card';

    const sample = document.createElement('div');
    sample.className = 'font-sample';
    sample.style.fontFamily = f.family;
    sample.textContent = f.name + ' (AaBbCc)';

    const path = document.createElement('div');
    path.className = 'font-path';
    path.textContent = f.path;

    card.appendChild(sample);
    card.appendChild(path);
    fontGrid.appendChild(card);
  });
}

function buildFullHTML() {
  let doc = files.html || '';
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
document.getElementById('runBtn').addEventListener('click', runCode);
document.getElementById('resetBtn').addEventListener('click', () => {
  if (confirm('Clear all 3 files back to blank?')) {
    files.html = ''; files.css = ''; files.js = '';
    openTabs = ['html']; switchFile('html'); runCode();
  }
});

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
