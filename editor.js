const L = String.fromCharCode(60);
const R = String.fromCharCode(62);

const BUNNY_ICONS = {
  amazing: 'images/Amazing.png',
  changeMedia: 'images/Change(for image, colour and ect).png',
  editText: 'images/Edit me (for text) .png',
  forgotCode: 'images/Forgot Code.png',
  goodJob11to20: 'images/Good Job (after finish step 11 until 20).png',
  goodJob1to10: 'images/Good Job after finish step ( 1 until 10).png',
  ohNoes: 'images/Oh Noes.png',
  popupHint: 'images/Popup Hint .png',
  stepComplete: 'images/Step complete.png',
  stopSpam: 'images/Stop spam Clicking.png',
  tips: 'images/Tips.png',
  warning: 'images/Warning.png',
  wrongCode: 'images/Wrong code.png'
};

const BUNNY_OPENERS = new Array(
  'Nu uh!',
  'Hold up, bunny!',
  'Whoopsie-daisy!'
);

function pickRandomOpener() {
  return BUNNY_OPENERS.at(Math.floor(Math.random() * BUNNY_OPENERS.length));
}

const RE_BLOCK_COMMENT = new RegExp('/\\*[\\s\\S]*?\\*/', 'g');
const RE_HTML_COMMENT = new RegExp(L + '!--[\\s\\S]*?--' + R, 'g');
const RE_LINE_COMMENT = new RegExp('(^|\\s)//.*$');
const RE_ANY_COMMENT = new RegExp('(/\\*[\\s\\S]*?\\*/|' + L + '!--[\\s\\S]*?--' + R + '|(?:^|\\s)//.*$)', 'gm');

const files = { html: '', css: '', js: '' };
const fileNames = { html: 'index.html', css: 'style.css', js: 'script.js' };
let openTabs = ['html'];
let currentFile = 'html';
let currentStep = 0;
let steps = new Array();

const uploadedImages = new Array();
const uploadedFonts = new Array();

const editor = document.getElementById('codeEditor');
const lineNumbers = document.getElementById('lineNumbers');
let errorBackdrop = document.getElementById('errorBackdrop');
const preview = document.getElementById('livePreview');
const previewStage = document.getElementById('previewStage');
const buddyPopup = document.getElementById('buddyPopup');
const buddyAvatar = document.getElementById('buddyAvatar');
let buddyImg = document.getElementById('buddyImg');
const buddyTitle = document.getElementById('buddyTitle');
const buddyMsg = document.getElementById('buddyMsg');
const showWhereBtn = document.getElementById('showWhereBtn');
const buddyCloseBtn = document.getElementById('buddyCloseBtn');
const workspace = document.getElementById('workspace');
const editorTabsContainer = document.getElementById('editorTabs');
const fileItems = document.querySelectorAll('.file-item');

if (!buddyImg && buddyAvatar) {
  buddyAvatar.innerHTML = '';
  buddyImg = document.createElement('img');
  buddyImg.id = 'buddyImg';
  buddyImg.alt = 'TechBunny Mascot';
  buddyImg.src = encodeURI(BUNNY_ICONS.ohNoes);
  buddyAvatar.appendChild(buddyImg);
}

if (!errorBackdrop && editor && editor.parentElement) {
  const stack = document.createElement('div');
  stack.className = 'editor-stack';
  editor.parentElement.insertBefore(stack, editor);
  errorBackdrop = document.createElement('div');
  errorBackdrop.id = 'errorBackdrop';
  errorBackdrop.className = 'error-backdrop';
  stack.appendChild(errorBackdrop);
  stack.appendChild(editor);
}

let highlightLayer = document.getElementById('highlightLayer');
if (!highlightLayer && editor && editor.parentElement) {
  highlightLayer = document.createElement('div');
  highlightLayer.id = 'highlightLayer';
  highlightLayer.className = 'highlight-layer';
  editor.parentElement.insertBefore(highlightLayer, editor.parentElement.firstChild);
}

let highlightedLine = -1;
let pendingErrorTarget = { fileKey: 'html', lineIndex: -1 };
let errorClickStreak = 0;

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

function appendColoredLine(container, lineText, lang) {
  if (!lineText.length) {
    container.appendChild(document.createTextNode(' '));
    return;
  }

  let regex;
  if (lang === 'html') {
    regex = new RegExp('(' + L + '!--[\\s\\S]*?--' + R + '|' + L + '/?[a-zA-Z0-9!-]+|/?' + R + '|\\s[a-zA-Z-]+(?==)|"[^"]*"|\'[^\']*\')', 'g');
  } else if (lang === 'css') {
    regex = new RegExp('(/\\*[\\s\\S]*?\\*/|@[a-zA-Z-]+|[.#]?[a-zA-Z0-9_-]+(?=\\s*\\{)|[a-zA-Z-]+(?=\\s*:)|"[^"]*"|\'[^\']*\'|#[0-9a-fA-F]{3,8}\\b|\\b\\d+(?:\\.\\d+)?(?:px|rem|em|vw|vh|%|s|ms|deg)?\\b)', 'g');
  } else {
    regex = new RegExp('(//.*$|/\\*[\\s\\S]*?\\*/|"[^"]*"|\'[^\']*\'|`[^`]*`|\\b(?:const|let|var|function|return|if|else|for|while|new|true|false|null|undefined)\\b|\\b[a-zA-Z_$][a-zA-Z0-9_$]*(?=\\s*\\()|\\b\\d+(?:\\.\\d+)?\\b)', 'g');
  }

  let last = 0;
  let m;
  while ((m = regex.exec(lineText)) !== null) {
    if (m.index > last) {
      container.appendChild(document.createTextNode(lineText.slice(last, m.index)));
    }
    const tok = m.at(0);
    const span = document.createElement('span');

    if (tok.startsWith(L + '!--') || tok.startsWith('/*') || tok.startsWith('//')) {
      span.className = 'tok-com';
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      span.className = 'tok-str';
    } else if (lang === 'html') {
      if (tok.startsWith(L) || tok === R || tok === '/' + R) span.className = 'tok-tag';
      else span.className = 'tok-attr';
    } else if (lang === 'css') {
      if (tok.startsWith('@')) span.className = 'tok-kw';
      else if (tok.startsWith('#') && /^#[0-9a-fA-F]{3,8}$/.test(tok)) span.className = 'tok-num';
      else if (/^\d/.test(tok)) span.className = 'tok-num';
      else if (lineText.slice(m.index + tok.length).trimStart().startsWith(':')) span.className = 'tok-prop';
      else span.className = 'tok-tag';
    } else {
      if (/^(const|let|var|function|return|if|else|for|while|new|true|false|null|undefined)$/.test(tok)) span.className = 'tok-kw';
      else if (/^\d/.test(tok)) span.className = 'tok-num';
      else span.className = 'tok-fn';
    }

    span.textContent = tok;
    container.appendChild(span);
    last = regex.lastIndex;
  }

  if (last < lineText.length) {
    container.appendChild(document.createTextNode(lineText.slice(last)));
  }
}

function renderErrorBackdrop() {
  const lines = editor.value.split('\n');

  if (highlightLayer) {
    highlightLayer.innerHTML = '';
    lines.forEach((_, idx) => {
      const bar = document.createElement('div');
      bar.className = 'highlight-row' + (idx === highlightedLine ? ' is-error' : '');
      highlightLayer.appendChild(bar);
    });
    highlightLayer.scrollTop = editor.scrollTop;
  }

  if (!errorBackdrop) return;
  errorBackdrop.innerHTML = '';
  lines.forEach(lineText => {
    const row = document.createElement('div');
    appendColoredLine(row, lineText, currentFile);
    errorBackdrop.appendChild(row);
  });
  errorBackdrop.scrollTop = editor.scrollTop;
  errorBackdrop.scrollLeft = editor.scrollLeft;
}

function updateLineNumbers() {
  const count = editor.value.split('\n').length;
  lineNumbers.innerHTML = '';
  for (let i = 1; i <= count; i++) {
    const numSpan = document.createElement('span');
    numSpan.className = 'line-num-row' + (i - 1 === highlightedLine ? ' active-err-num' : '');
    numSpan.textContent = i;
    lineNumbers.appendChild(numSpan);
  }
  renderErrorBackdrop();
}

function highlightErrorLine(zeroBasedIndex) {
  highlightedLine = zeroBasedIndex;
  updateLineNumbers();
  if (zeroBasedIndex >= 0) {
    const lineHeight = 22;
    editor.scrollTop = Math.max(0, (zeroBasedIndex - 3) * lineHeight);
    lineNumbers.scrollTop = editor.scrollTop;
    if (highlightLayer) highlightLayer.scrollTop = editor.scrollTop;
    if (errorBackdrop) errorBackdrop.scrollTop = editor.scrollTop;
  }
}

function hideBuddyPopup() {
  if (previewStage) previewStage.classList.remove('dimmed');
  if (buddyPopup) buddyPopup.classList.remove('show');
}

function showBuddyPopup(titleText, messageText, targetFileKey, targetLineIndex, bunnySrc) {
  errorClickStreak++;
  let finalIcon = bunnySrc || BUNNY_ICONS.ohNoes;
  let finalTitle = titleText;
  let finalMsg = messageText;

  if (errorClickStreak >= 3) {
    finalIcon = BUNNY_ICONS.stopSpam;
    finalTitle = 'Whoa, slow down! Fix it first!';
    finalMsg = 'Click "Show me where" to highlight the line in your editor, fix it, and then try again!';
  }

  pendingErrorTarget = { fileKey: targetFileKey, lineIndex: targetLineIndex };
  if (buddyImg) buddyImg.src = encodeURI(finalIcon);
  if (buddyTitle) buddyTitle.textContent = finalTitle;
  if (buddyMsg) buddyMsg.textContent = finalMsg;
  if (previewStage) previewStage.classList.add('dimmed');
  if (buddyPopup) buddyPopup.classList.add('show');
}

if (showWhereBtn) {
  showWhereBtn.addEventListener('click', () => {
    playSwitchClick('click');
    if (currentFile !== pendingErrorTarget.fileKey) {
      switchFile(pendingErrorTarget.fileKey);
    }
    const targetIdx = pendingErrorTarget.lineIndex;
    const lines = editor.value.split('\n');
    let charPos = 0;
    for (let i = 0; i < targetIdx && i < lines.length; i++) {
      charPos += lines.at(i).length + 1;
    }
    editor.focus();
    editor.setSelectionRange(charPos, charPos);
    highlightErrorLine(targetIdx);
  });
}

if (buddyCloseBtn) {
  buddyCloseBtn.addEventListener('click', () => {
    playSwitchClick('click');
    hideBuddyPopup();
  });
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
highlightedLine = -1;
fileItems.forEach(el => el.classList.toggle('active', el.dataset.file === fileKey));
editor.value = files[currentFile];
updateLineNumbers();
renderTabs();
}
switchFile('html');
editor.addEventListener('input', () => {
files[currentFile] = editor.value;
highlightedLine = -1;
errorClickStreak = 0;
hideBuddyPopup();
updateLineNumbers();
});
editor.addEventListener('scroll', () => {
lineNumbers.scrollTop = editor.scrollTop;
if (highlightLayer) highlightLayer.scrollTop = editor.scrollTop;
if (errorBackdrop) {
errorBackdrop.scrollTop = editor.scrollTop;
errorBackdrop.scrollLeft = editor.scrollLeft;
}
});
fileItems.forEach(item => item.addEventListener('click', () => switchFile(item.dataset.file)));
const instructionBody = document.getElementById('instructionBody');
const stepCounter = document.getElementById('stepCounter');
const prevStepBtn = document.getElementById('prevStepBtn');
const nextStepBtn = document.getElementById('nextStepBtn');
function stripCommentsForCopy(codeStr) {
return codeStr
.replace(RE_BLOCK_COMMENT, '')
.replace(RE_HTML_COMMENT, '')
.split('\n')
.map(line => line.replace(RE_LINE_COMMENT, '').replace(/\s+$/, ''))
.join('\n');
}
function appendHighlightedCode(container, codeStr) {
RE_ANY_COMMENT.lastIndex = 0;
let lastIndex = 0;
let match;
while ((match = RE_ANY_COMMENT.exec(codeStr)) !== null) {
if (match.index > lastIndex) {
container.appendChild(document.createTextNode(codeStr.slice(lastIndex, match.index)));
}
const commentText = match.at(0);
const span = document.createElement('span');
span.className = commentText.includes('TRY CHANGING') ? 'tut-comment-edit' : 'tut-comment';
span.textContent = commentText;
container.appendChild(span);
lastIndex = RE_ANY_COMMENT.lastIndex;
}
if (lastIndex < codeStr.length) {
container.appendChild(document.createTextNode(codeStr.slice(lastIndex)));
}
}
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
const badge = document.createElement('span');
badge.className = 'snippet-badge';
badge.textContent = 'Comments auto-clean on Copy';
const copyBtn = document.createElement('button');
copyBtn.className = 'copy-code-btn';
copyBtn.textContent = 'Copy';
copyBtn.addEventListener('click', () => {
navigator.clipboard.writeText(stripCommentsForCopy(s.code));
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
appendHighlightedCode(pre, s.code);
wrap.appendChild(badge);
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
if (s.challenge) {
const ch = document.createElement('div');
ch.className = 'challenge-box';
const row = document.createElement('div');
row.className = 'card-mascot-row';
const icon = document.createElement('img');
icon.className = 'card-mascot-img';
const isMediaOrColor = /color|colour|hex|image|logo|font|pic|gradient|background/i.test(s.challenge);
icon.src = encodeURI(isMediaOrColor ? BUNNY_ICONS.changeMedia : BUNNY_ICONS.editText);
icon.alt = 'Creative Challenge Bunny';
const textCol = document.createElement('div');
const chTitle = document.createElement('div');
chTitle.className = 'challenge-title';
chTitle.textContent = 'Creative Challenge (Try Changing It!)';
const chBody = document.createElement('div');
chBody.textContent = s.challenge;
textCol.appendChild(chTitle);
textCol.appendChild(chBody);
row.appendChild(icon);
row.appendChild(textCol);
ch.appendChild(row);
instructionBody.appendChild(ch);
}
const tip = document.createElement('div');
tip.className = 'tip-box';
const tipRow = document.createElement('div');
tipRow.className = 'card-mascot-row';
const tipIcon = document.createElement('img');
tipIcon.className = 'card-mascot-img';
tipIcon.src = encodeURI(BUNNY_ICONS.tips);
tipIcon.alt = 'Tip Bunny';
const tipText = document.createElement('div');
tipText.textContent = 'Tip: ' + s.tip;
tipRow.appendChild(tipIcon);
tipRow.appendChild(tipText);
tip.appendChild(tipRow);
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
const colors = ['#E8A0A7', '#FFC831', '#FF82C8', '#C24D78', '#8B0000'];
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
let bunnySrc = BUNNY_ICONS.stepComplete;
let toastText = 'Step ' + completedStepNum + ' complete! Keep going!';
if (completedStepNum === totalSteps) {
bunnySrc = BUNNY_ICONS.amazing;
toastText = 'Amazing! All ' + totalSteps + ' steps complete!';
} else if (completedStepNum <= 10) {
bunnySrc = BUNNY_ICONS.goodJob1to10;
toastText = 'Good job! Step ' + completedStepNum + ' complete!';
} else if (completedStepNum <= 20) {
bunnySrc = BUNNY_ICONS.goodJob11to20;
toastText = 'Awesome work! Step ' + completedStepNum + ' complete!';
}
toast.innerHTML = '';
const img = document.createElement('img');
img.className = 'toast-mascot';
img.src = encodeURI(bunnySrc);
img.alt = 'Celebration Bunny';
const span = document.createElement('span');
span.textContent = toastText;
toast.appendChild(img);
toast.appendChild(span);
toast.classList.add('show');
clearTimeout(toast._timer);
toast._timer = setTimeout(() => toast.classList.remove('show'), 2400);
}
function normalizeLine(str) {
return stripCommentsForCopy(str).replace(/\s+/g, ' ').replace(/'/g, '"').trim();
}
function getTargetFileForStep(s) {
if (s.title.includes('(style.css)')) return 'css';
if (s.title.includes('(script.js)')) return 'js';
return 'html';
}
function showStepHint(titleText, reasonText, codeLineText) {
const box = document.getElementById('stepHintBox');
if (!box) return;
box.innerHTML = '';
const row = document.createElement('div');
row.className = 'card-mascot-row';
const icon = document.createElement('img');
icon.className = 'card-mascot-img';
icon.src = encodeURI(BUNNY_ICONS.popupHint);
icon.alt = 'Hint Bunny';
const textCol = document.createElement('div');
const t = document.createElement('div');
t.className = 'step-hint-title';
t.textContent = titleText;
textCol.appendChild(t);
const r = document.createElement('div');
r.textContent = reasonText;
textCol.appendChild(r);
if (codeLineText) {
const c = document.createElement('code');
c.className = 'step-hint-line';
c.textContent = codeLineText;
textCol.appendChild(c);
}
row.appendChild(icon);
row.appendChild(textCol);
box.appendChild(row);
box.classList.add('show');
}
function clearStepHint() {
const box = document.getElementById('stepHintBox');
if (box) box.classList.remove('show');
errorClickStreak = 0;
highlightErrorLine(-1);
hideBuddyPopup();
}
function lineMatchesCreatively(studentLines, normReq) {
if (studentLines.includes(normReq)) return true;
if (normReq.includes(':') && normReq.endsWith(';')) {
const propName = normReq.split(':').at(0).trim() + ':';
if (studentLines.some(sl => sl.startsWith(propName) && sl.endsWith(';'))) return true;
}
if (normReq.startsWith(L) && normReq.endsWith(R)) {
const openTagFull = normReq.split(R).at(0) + R;
const tagPrefix = normReq.split(R).at(0).split(' ').at(0);
if (openTagFull.length > 2 && studentLines.some(sl => sl.startsWith(openTagFull))) return true;
if (tagPrefix.length > 1 && studentLines.some(sl => sl.startsWith(tagPrefix + ' ') || sl.startsWith(tagPrefix + R))) return true;
}
return false;
}
function findBestMatchingLine(rawLines, normReq) {
const words = normReq.replace(/[<>{}();:="']/g, ' ').split(/\s+/).filter(w => w.length > 2);
let bestIdx = -1;
let bestScore = 0;
rawLines.forEach((rl, idx) => {
const normStudent = normalizeLine(rl);
if (!normStudent) return;
let score = 0;
words.forEach(w => {
if (normStudent.includes(w)) score++;
});
if (score > bestScore) {
bestScore = score;
bestIdx = idx;
}
});
return bestScore > 0 ? bestIdx : -1;
}
function validateCurrentStep() {
if (!steps.length) return true;
for (let stepIdx = 0; stepIdx <= currentStep; stepIdx++) {
const s = steps.at(stepIdx);
const targetKey = getTargetFileForStep(s);
const targetName = fileNames[targetKey];
const studentCode = files[targetKey] || '';
const rawLines = studentCode.split('\n');
const studentLines = rawLines.map(normalizeLine).filter(Boolean);
const cleanStepCode = stripCommentsForCopy(s.code);
const requiredLines = cleanStepCode.split('\n').map(l => l.trim()).filter(Boolean);
const opener = pickRandomOpener();
if (studentLines.length === 0) {
const otherFileWithCode = Object.keys(files).find(k => k !== targetKey && (files[k] || '').trim().length > 0 && currentFile === k);
if (otherFileWithCode) {
const wrongLines = (files[otherFileWithCode] || '').split('\n');
const misplacedIdx = wrongLines.findIndex(wl => normalizeLine(wl) === normalizeLine(requiredLines.at(0)));
const msg = 'It looks like you typed Step ' + (stepIdx + 1) + ' inside ' + fileNames[otherFileWithCode] + ', but it belongs in ' + targetName + '!';
showStepHint('Wrong File Tab!', msg, '');
showBuddyPopup(opener + ' Wrong File!', msg, otherFileWithCode, Math.max(0, misplacedIdx), BUNNY_ICONS.ohNoes);
} else {
const msg = 'Your ' + targetName + ' file is still blank! Type the code from Step ' + (stepIdx + 1) + ' first.';
showStepHint('Nothing Typed Yet in ' + targetName, msg, requiredLines.at(0));
showBuddyPopup(opener + ' Empty File!', msg, targetKey, 0, BUNNY_ICONS.forgotCode);
}
return false;
}
for (let i = 0; i < requiredLines.length; i++) {
const rawReq = requiredLines.at(i);
const normReq = normalizeLine(rawReq);
if (!lineMatchesCreatively(studentLines, normReq)) {
const nearRawIndex = findBestMatchingLine(rawLines, normReq);
if (nearRawIndex > -1) {
const msg = 'Line ' + (nearRawIndex + 1) + ' in ' + targetName + ' has a typo or missing symbol!';
showStepHint('Check Line ' + (nearRawIndex + 1) + ' in ' + targetName, msg, 'Expected: ' + rawReq);
showBuddyPopup(opener + ' Check Line ' + (nearRawIndex + 1), msg, targetKey, nearRawIndex, BUNNY_ICONS.wrongCode);
} else {
const lastIdx = Math.max(0, rawLines.length - 1);
const msg = 'Part #' + (i + 1) + ' from Step ' + (stepIdx + 1) + ' is missing in ' + targetName + '!';
showStepHint('Missing Code in ' + targetName, msg, rawReq);
showBuddyPopup(opener + ' Missing Code!', msg, targetKey, lastIdx, BUNNY_ICONS.forgotCode);
}
return false;
}
}
}
clearStepHint();
return true;
}
prevStepBtn.addEventListener('click', () => {
if (currentStep > 0) {
playSwitchClick('click');
currentStep--;
renderStep();
}
});
nextStepBtn.addEventListener('click', () => {
if (currentStep < steps.length - 1) {
const stepPassed = validateCurrentStep();
checkStudentCode();
if (!stepPassed) {
playSwitchClick('warn');
return;
}
const finishedStep = currentStep + 1;
currentStep++;
renderStep();
triggerStepCelebration(finishedStep, steps.length);
}
});
function parseStepsText(raw) {
return raw.split('===STEP===').map(block => block.trim()).filter(Boolean).map(block => {
const lines = block.split('\n');
const title = (lines.find(l => l.startsWith('TITLE:')) || '').replace('TITLE:', '').trim();
const desc = (lines.find(l => l.startsWith('DESC:')) || '').replace('DESC:', '').trim();
const challenge = (lines.find(l => l.startsWith('CHALLENGE:')) || '').replace('CHALLENGE:', '').trim();
const tip = (lines.find(l => l.startsWith('TIP:')) || '').replace('TIP:', '').trim();
const codeStart = block.indexOf('CODE:\n');
const explainStart = block.indexOf('\nEXPLAIN:\n');
const challengeStart = block.indexOf('\nCHALLENGE:');
const tipStart = block.indexOf('\nTIP:');
const code = (codeStart > -1 && explainStart > -1)
? block.slice(codeStart + 6, explainStart)
: '';
const explainEnd = challengeStart > -1 ? challengeStart : tipStart;
const explainRaw = (explainStart > -1 && explainEnd > -1)
? block.slice(explainStart + 10, explainEnd)
: '';
const explain = explainRaw.split('\n').filter(Boolean).map(line => {
const idx = line.indexOf('::');
return idx > -1
? { word: line.slice(0, idx).trim(), text: line.slice(idx + 2).trim() }
: { word: 'Note', text: line.trim() };
});
return { title, desc, code, explain, challenge, tip };
});
}
fetch('steps.txt')
.then(res => res.text())
.then(txt => {
steps = parseStepsText(txt);
renderStep();
});
const galleryImages = new Array(
'logo.png', 'hero-floating-1.png', 'hero-floating-2.png',
'hero-floating-3.png', 'hero-floating-4.png', 'plain-clicker.png',
'cat-paw-clicker.png', 'name-clicker.png', 'detail-1.png', 'detail-2.png'
);
const galleryGrid = document.getElementById('galleryGrid');
function renderGallery() {
galleryGrid.innerHTML = '';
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
uploadedImages.forEach(item => {
const card = document.createElement('div');
card.className = 'gallery-card';
const img = document.createElement('img');
img.src = item.dataUrl;
const span = document.createElement('span');
span.textContent = 'images/' + item.name;
card.appendChild(img);
card.appendChild(span);
galleryGrid.appendChild(card);
});
}
renderGallery();
const customFonts = new Array(
{ name: 'Acidrop Demo', path: 'fonts/Acidrop Demo.ttf', family: 'StudioAcidrop' },
{ name: 'Super Bubble', path: 'fonts/Super Bubble.ttf', family: 'StudioSuperBubble' }
);
const fontGrid = document.getElementById('fontGrid');
function renderFonts() {
if (!fontGrid) return;
fontGrid.innerHTML = '';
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
uploadedFonts.forEach(f => {
const card = document.createElement('div');
card.className = 'font-card';
const sample = document.createElement('div');
sample.className = 'font-sample';
sample.style.fontFamily = f.family;
sample.textContent = f.name + ' (AaBbCc)';
const path = document.createElement('div');
path.className = 'font-path';
path.textContent = 'fonts/' + f.name;
card.appendChild(sample);
card.appendChild(path);
fontGrid.appendChild(card);
});
}
renderFonts();
const uploadImageInput = document.getElementById('uploadImageInput');
if (uploadImageInput) {
uploadImageInput.addEventListener('change', e => {
const file = e.target.files.at(0);
if (!file) return;
const reader = new FileReader();
reader.onload = ev => {
uploadedImages.push({ name: file.name, dataUrl: ev.target.result, fileObj: file });
renderGallery();
playSwitchClick('celebrate');
};
reader.readAsDataURL(file);
});
}
const uploadFontInput = document.getElementById('uploadFontInput');
if (uploadFontInput) {
uploadFontInput.addEventListener('change', e => {
const file = e.target.files.at(0);
if (!file) return;
const reader = new FileReader();
reader.onload = async ev => {
const family = 'CustomFont_' + uploadedFonts.length;
const face = new FontFace(family, 'url(' + ev.target.result + ')');
await face.load();
document.fonts.add(face);
uploadedFonts.push({ name: file.name, dataUrl: ev.target.result, family: family, fileObj: file });
renderFonts();
playSwitchClick('celebrate');
};
reader.readAsDataURL(file);
});
}
function checkStudentCode() {
const html = files.html || '';
const css = files.css || '';
const js = files.js || '';
const warnings = new Array();
if (css.includes(L + 'div') || css.includes(L + 'section') || css.includes(L + 'header')) {
warnings.push('Oops! It looks like HTML tags (' + L + 'div' + R + ') were typed inside style.css. Move HTML tags into the index.html tab!');
}
if (html.includes('.top-bar {') || html.includes('@font-face')) {
warnings.push('Oops! It looks like CSS styles were typed inside index.html. Move CSS rules into the style.css tab!');
}
['div', 'section', 'header', 'footer'].forEach(tag => {
const openCount = (html.split(L + tag + ' ').length - 1) + (html.split(L + tag + R).length - 1);
const closeCount = html.split(L + '/' + tag + R).length - 1;
if (openCount > closeCount) {
warnings.push('Missing closing tag: You opened ' + openCount + ' ' + L + tag + R + ' tag(s), but only closed ' + closeCount + ' with ' + L + '/' + tag + R + '.');
} else if (closeCount > openCount) {
warnings.push('Extra closing tag: You have ' + closeCount + ' ' + L + '/' + tag + R + ' tags, which is more than your opening tags!');
}
});
if (css.trim().length > 10 && !html.includes('style.css')) {
warnings.push('Your style.css will not paint anything yet because index.html is missing ' + L + 'link rel="stylesheet" href="style.css"' + R + ' inside ' + L + 'head' + R + '!');
}
const openBraces = css.split('{').length - 1;
const closeBraces = css.split('}').length - 1;
if (openBraces !== closeBraces) {
warnings.push('Check your curly braces in style.css: You have ' + openBraces + ' "{" and ' + closeBraces + ' "}". Every "{" needs a matching "}"!');
}
if (js.trim().length > 10 && !html.includes('script.js')) {
warnings.push('Your script.js will not run yet until you add ' + L + 'script src="script.js" defer' + R + L + '/script' + R + ' at the bottom of index.html!');
}
let banner = document.getElementById('coachAlert');
if (!banner) {
banner = document.createElement('div');
banner.id = 'coachAlert';
banner.className = 'coach-alert';
const outputPane = document.querySelector('.output-pane');
const paneTab = outputPane.querySelector('.pane-tab');
outputPane.insertBefore(banner, paneTab.nextSibling);
}
if (warnings.length > 0) {
banner.innerHTML = '';
const mascot = document.createElement('img');
mascot.className = 'coach-mascot';
mascot.src = encodeURI(BUNNY_ICONS.warning);
mascot.alt = 'Warning Bunny';
const badge = document.createElement('span');
badge.className = 'coach-badge';
badge.textContent = 'WARNING';
const msg = document.createElement('div');
msg.textContent = warnings.at(0);
banner.appendChild(mascot);
banner.appendChild(badge);
banner.appendChild(msg);
banner.classList.add('show');
return false;
} else {
banner.classList.remove('show');
return true;
}
}
function buildFullHTML() {
let doc = files.html || '';
const baseUrl = window.location.href.split('#').at(0).split('?').at(0);
const folderUrl = baseUrl.endsWith('/') ? baseUrl : baseUrl.substring(0, baseUrl.lastIndexOf('/') + 1);
const baseTag = L + 'base href="' + folderUrl + '"' + R;
let fixedCss = files.css || '';
fixedCss = fixedCss.split('Acidrop Demo.ttf').join(folderUrl + 'fonts/Acidrop%20Demo.ttf').split('fonts/' + folderUrl).join(folderUrl);
fixedCss = fixedCss.split('Super Bubble.ttf').join(folderUrl + 'fonts/Super%20Bubble.ttf').split('fonts/' + folderUrl).join(folderUrl);
uploadedFonts.forEach(uf => {
fixedCss = fixedCss.split('fonts/' + uf.name).join(uf.dataUrl);
});
uploadedImages.forEach(ui => {
doc = doc.split('images/' + ui.name).join(ui.dataUrl);
});
const styleTag = L + 'style' + R + '\n' + fixedCss + '\n' + L + '/style' + R;
const scriptTag = L + 'script' + R + '\n' + files.js + '\n' + L + '/script' + R;
if (doc.includes(L + 'head' + R)) {
doc = doc.replace(L + 'head' + R, L + 'head' + R + '\n  ' + baseTag);
} else {
doc = baseTag + '\n' + doc;
}
doc = doc.split('\n').map(line => {
if (line.includes('style.css') && line.includes(L + 'link')) return styleTag;
if (line.includes('script.js') && line.includes(L + 'script')) return scriptTag;
return line;
}).join('\n');
return doc;
}
function runCode() {
const syntaxOk = checkStudentCode();
const stepOk = validateCurrentStep();
playSwitchClick(syntaxOk && stepOk ? 'click' : 'warn');
preview.srcdoc = buildFullHTML();
}
document.getElementById('runBtn').addEventListener('click', runCode);
document.getElementById('resetBtn').addEventListener('click', () => {
if (confirm('Clear all 3 files back to blank?')) {
files.html = ''; files.css = ''; files.js = '';
openTabs = ['html']; switchFile('html');
const banner = document.getElementById('coachAlert');
if (banner) banner.classList.remove('show');
clearStepHint();
preview.srcdoc = buildFullHTML();
}
});
async function downloadProject() {
if (typeof JSZip === 'undefined') {
alert('Zip tool is still loading—please try clicking again in 2 seconds!');
return;
}
playSwitchClick('celebrate');
const zip = new JSZip();
zip.file('index.html', files.html || '');
zip.file('style.css', files.css || '');
zip.file('script.js', files.js || '');
const imgFolder = zip.folder('images');
for (const imgName of galleryImages) {
try {
const res = await fetch('images/' + imgName);
if (res.ok) imgFolder.file(imgName, await res.blob());
} catch (e) {}
}
uploadedImages.forEach(ui => imgFolder.file(ui.name, ui.fileObj));
const fontFolder = zip.folder('fonts');
const fontFiles = new Array('Acidrop Demo.ttf', 'Super Bubble.ttf');
for (const fontName of fontFiles) {
try {
const res = await fetch('fonts/' + encodeURIComponent(fontName));
if (res.ok) fontFolder.file(fontName, await res.blob());
} catch (e) {}
}
uploadedFonts.forEach(uf => fontFolder.file(uf.name, uf.fileObj));
const zipBlob = await zip.generateAsync({ type: 'blob' });
const link = document.createElement('a');
link.href = URL.createObjectURL(zipBlob);
link.download = 'pocket-click-website.zip';
link.click();
}
document.getElementById('topDownloadBtn').addEventListener('click', downloadProject);
document.getElementById('drawerDownloadBtn').addEventListener('click', downloadProject);
preview.srcdoc = buildFullHTML();
