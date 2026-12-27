const L = String.fromCharCode(60);
const R = String.fromCharCode(62);

const files = { html: '', css: '', js: '' };
const fileNames = { html: 'index.html', css: 'style.css', js: 'script.js' };
let openTabs = ['html'];
let currentFile = 'html';
let currentStep = 0;
let steps = new Array();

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
        if (currentFile === fileKey) switchFile(openTabs.at(-1));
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
  const s = steps.at(currentStep);
  instructionBody.innerHTML = '';

  const h3 = document.createElement('h3');
  h3.textContent = s.title;
  instructionBody.appendChild(h3);

  const p = document.createElement('p');
  p.textContent = s.desc;
  instructionBody.appendChild(p);

  const wrap = document.createElement('div');
  wrap.className = 'snippet-wrap';

  const copyBtn = document.createElement('button');
  copyBtn.className = 'copy-code-btn';
  copyBtn.textContent = 'Copy';
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(s.code);
    playSwitchClick('click');
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.textContent = 'Copy';
      copyBtn.classList.remove('copied');
    }, 1500);
  });

  const pre = document.createElement('pre');
  pre.className = 'tut-snippet';
  pre.textContent = s.code;

  wrap.appendChild(copyBtn);
  wrap.appendChild(pre);
  instructionBody.appendChild(wrap);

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

  const stepHint = document.createElement('div');
  stepHint.id = 'stepHintBox';
  stepHint.className = 'step-hint-alert';
  instructionBody.appendChild(stepHint);

  stepCounter.textContent = (currentStep + 1) + ' of ' + steps.length;
  prevStepBtn.disabled = currentStep === 0;
  nextStepBtn.disabled = currentStep === steps.length - 1;
}

function playSwitchClick(mode = 'click') {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(mode === 'celebrate' ? 620 : 420, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.045);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);

    if (mode === 'celebrate') {
      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(587.33, now + 0.06);
      chime.frequency.setValueAtTime(880, now + 0.14);
      chimeGain.gain.setValueAtTime(0.18, now + 0.06);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chime.start(now + 0.06);
      chime.stop(now + 0.4);
    } else if (mode === 'warn') {
      const boop = ctx.createOscillator();
      const boopGain = ctx.createGain();
      boop.type = 'sine';
      boop.frequency.setValueAtTime(320, now + 0.05);
      boop.frequency.setValueAtTime(240, now + 0.14);
      boopGain.gain.setValueAtTime(0.2, now + 0.05);
      boopGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      boop.connect(boopGain);
      boopGain.connect(ctx.destination);
      boop.start(now + 0.05);
      boop.stop(now + 0.3);
    }
  } catch (e) {}
}

function triggerStepCelebration(completedStepNum, totalSteps) {
  playSwitchClick('celebrate');

  const colors = ['#C86D51', '#9EB09A', '#FF7828', '#E85432', '#6E8C69'];
  const rect = nextStepBtn.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top;

  for (let i = 0; i < 22; i++) {
    const dot = document.createElement('div');
    dot.className = 'confetti-piece';
    dot.style.left = originX + 'px';
    dot.style.top = originY + 'px';
    dot.style.backgroundColor = colors.at(i % colors.length);
    const angle = (Math.random() * Math.PI) + Math.PI;
    const dist = 60 + Math.random() * 110;
    dot.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    dot.style.setProperty('--dy', (Math.sin(angle) * dist + 40) + 'px');
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 1000);
  }

  let toast = document.getElementById('celebrateToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'celebrateToast';
    toast.className = 'celebrate-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = completedStepNum === totalSteps
    ? '🎉 Amazing! All ' + totalSteps + ' steps complete!'
    : '✨ Step ' + completedStepNum + ' complete! Keep going!';
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
}
