const projectConfig = window.getActiveProjectConfig();
const params = new URLSearchParams(window.location.search);
const currentTrack = params.get('track') || 'web';
const currentLevel = Number(params.get('level') || 1);
const currentProjNum = Number(params.get('project') || 1);

let files = {
  html: projectConfig.starter.html,
  css: projectConfig.starter.css,
  js: projectConfig.starter.js
};
let activeFile = 'html';
let stepIndex = 0;

const codeEditor = document.getElementById('codeEditor');
const highlightLayer = document.getElementById('highlightLayer');
const lineNumbers = document.getElementById('lineNumbers');
const livePreview = document.getElementById('livePreview');
const editorTabs = document.getElementById('editorTabs');
const instructionBody = document.getElementById('instructionBody');
const stepCounter = document.getElementById('stepCounter');
const buddyPopup = document.getElementById('buddyPopup');
const buddyImg = document.getElementById('buddyImg');
const buddyTitle = document.getElementById('buddyTitle');
const buddyMsg = document.getElementById('buddyMsg');
const showWhereBtn = document.getElementById('showWhereBtn');

document.getElementById('missionHeader').textContent = projectConfig.title;
document.getElementById('backToTrackBtn').href = 'track.html?track=' + currentTrack;

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderHighlight() {
  const raw = codeEditor.value;
  const escaped = escapeHtml(raw);
  if (highlightLayer) {
    highlightLayer.innerHTML = escaped + '\n';
  }
  const count = raw.split('\n').length;
  lineNumbers.innerHTML = Array.from({ length: count }, (_, i) => i + 1).join('<br>');
}

function renderTabs() {
  const names = { html: 'index.html', css: 'style.css', js: 'script.js' };
  editorTabs.innerHTML = '';
  Object.keys(names).forEach(key => {
    const tab = document.createElement('button');
    tab.className = 'tab-btn' + (activeFile === key ? ' active' : '');
    tab.textContent = names[key];
    tab.onclick = () => switchFile(key);
    editorTabs.appendChild(tab);
  });
  document.querySelectorAll('.file-item').forEach(li => {
    li.classList.toggle('active', li.dataset.file === activeFile);
  });
}

function switchFile(key) {
  files[activeFile] = codeEditor.value;
  activeFile = key;
  codeEditor.value = files[key];
  renderTabs();
  renderHighlight();
}

function runPreview() {
  files[activeFile] = codeEditor.value;
  const fullDoc = '<!DOCTYPE html><html><head><style>' + files.css + '</style></head><body>' + files.html + '<script>' + files.js + '<\/script></body></html>';
  livePreview.srcdoc = fullDoc;
}

function renderStep() {
  const step = projectConfig.steps[stepIndex];
  stepCounter.textContent = (stepIndex + 1) + ' of ' + projectConfig.steps.length;
  instructionBody.innerHTML = '';

  const card = document.createElement('div');
  card.className = 'step-card';

  const h3 = document.createElement('h3');
  h3.textContent = step.title;

  const p = document.createElement('p');
  p.textContent = step.goal;

  const tip = document.createElement('div');
  tip.className = 'tip-box';
  const strong = document.createElement('strong');
  strong.textContent = 'Tip: ';
  tip.appendChild(strong);
  tip.appendChild(document.createTextNode(step.hint));

  card.append(h3, p, tip);
  instructionBody.appendChild(card);
}

function showPopup(isSuccess, title, msg, showNextProj) {
  buddyImg.src = isSuccess ? 'images/Tips.png' : 'images/Oh%20Noes.png';
  buddyTitle.textContent = title;
  buddyMsg.textContent = msg;
  showWhereBtn.style.display = showNextProj ? 'inline-block' : 'none';
  buddyPopup.classList.add('show');
}

function markProjectVerified() {
  let done = {};
  try { done = JSON.parse(localStorage.getItem('techbunny_projects') || '{}'); } catch (e) {}
  done[projectConfig.id] = true;
  localStorage.setItem('techbunny_projects', JSON.stringify(done));

  const totalDone = Object.keys(done).filter(k => k.startsWith('w') && done[k]).length;
  const stars = Math.min(5, Math.ceil(totalDone / 3));
  let badges = {};
  try { badges = JSON.parse(localStorage.getItem('techbunny_badges') || '{}'); } catch (e) {}
  badges[currentTrack] = stars;
  localStorage.setItem('techbunny_badges', JSON.stringify(badges));
}

document.getElementById('nextStepBtn').addEventListener('click', () => {
  runPreview();
  setTimeout(() => {
    const step = projectConfig.steps[stepIndex];
    const iframeDoc = livePreview.contentDocument || livePreview.contentWindow.document;
    const passed = step.check(iframeDoc, files.html, files.css);

    if (!passed) {
      showPopup(false, "Nu uh! Let's check your code", step.hint, false);
      return;
    }

    if (stepIndex < projectConfig.steps.length - 1) {
      stepIndex++;
      renderStep();
      buddyPopup.classList.remove('show');
    } else {
      markProjectVerified();
      showPopup(true, 'Awesome! Project Verified ✓', 'You earned progress toward your Web Bunny star badge!', true);
    }
  }, 80);
});

document.getElementById('prevStepBtn').addEventListener('click', () => {
  if (stepIndex > 0) {
    stepIndex--;
    renderStep();
    buddyPopup.classList.remove('show');
  }
});

showWhereBtn.addEventListener('click', () => {
  const nextProj = currentProjNum < 5 ? currentProjNum + 1 : 1;
  const nextLvl = currentProjNum < 5 ? currentLevel : Math.min(3, currentLevel + 1);
  window.location.href = 'editor.html?track=' + currentTrack + '&level=' + nextLvl + '&project=' + nextProj;
});

document.getElementById('buddyCloseBtn').addEventListener('click', () => buddyPopup.classList.remove('show'));
document.getElementById('runBtn').addEventListener('click', runPreview);
document.getElementById('resetBtn').addEventListener('click', () => {
  files = { html: projectConfig.starter.html, css: projectConfig.starter.css, js: projectConfig.starter.js };
  codeEditor.value = files[activeFile];
  renderHighlight();
  runPreview();
});

codeEditor.addEventListener('input', () => {
  renderHighlight();
  runPreview();
});

codeEditor.addEventListener('scroll', () => {
  if (highlightLayer) {
    highlightLayer.scrollTop = codeEditor.scrollTop;
    highlightLayer.scrollLeft = codeEditor.scrollLeft;
  }
  lineNumbers.scrollTop = codeEditor.scrollTop;
});

document.querySelectorAll('.file-item').forEach(li => {
  li.addEventListener('click', () => switchFile(li.dataset.file));
});

document.querySelectorAll('.rail-btn[data-panel]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.rail-btn[data-panel]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.drawer-pane').forEach(p => p.classList.remove('active'));
    document.getElementById('pane-' + btn.dataset.panel).classList.add('active');
  });
});

document.getElementById('collapseBtn').addEventListener('click', () => {
  document.getElementById('drawer').classList.toggle('collapsed');
});

function populateGallery() {
  const assets = ['logo/web-bunny-logo.png', 'images/newlogo.png', 'images/Tips.png', 'logo/java-cat-logo.png', 'logo/python-forg-logo.png', 'logo/sql-bear-logo.png'];
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = '';
  assets.forEach(src => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.title = src;
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    const span = document.createElement('span');
    span.textContent = src;
    item.append(img, span);
    grid.appendChild(item);
  });
}

async function exportZip() {
  if (typeof JSZip === 'undefined') return;
  files[activeFile] = codeEditor.value;
  const zip = new JSZip();
  zip.file('index.html', files.html);
  zip.file('style.css', files.css);
  zip.file('script.js', files.js);
  const blob = await zip.generateAsync({ type: 'blob' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = projectConfig.id + '-techbunny.zip';
  a.click();
}

document.getElementById('topDownloadBtn').addEventListener('click', exportZip);
document.getElementById('drawerDownloadBtn').addEventListener('click', exportZip);

codeEditor.value = files.html;
renderTabs();
renderHighlight();
renderStep();
populateGallery();
runPreview();
