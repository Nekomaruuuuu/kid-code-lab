/* KID-FRIENDLY CODE COACH WARNING BOX */
.coach-alert {
  background: #FFF4E5;
  border-bottom: 2px solid #F59E0B;
  color: #78350F;
  padding: 0.65rem 1rem;
  font-size: 0.82rem;
  line-height: 1.45;
  display: none;
  align-items: flex-start;
  gap: 0.55rem;
}

.coach-alert.show {
  display: flex;
}

.coach-badge {
  background: #F59E0B;
  color: #FFF;
  font-weight: 800;
  font-size: 0.72rem;
  padding: 0.15rem 0.45rem;
  border-radius: 5px;
  white-space: nowrap;
  margin-top: 1px;
}
function triggerStepCelebration(completedStepNum, totalSteps) {
  playSwitchClick(true);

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

prevStepBtn.addEventListener('click', () => {
  if (currentStep > 0) {
    playSwitchClick(false);
    currentStep--;
    renderStep();
  }
});

nextStepBtn.addEventListener('click', () => {
  if (currentStep < steps.length - 1) {
    const finishedStep = currentStep + 1;
    currentStep++;
    renderStep();
    triggerStepCelebration(finishedStep, steps.length);
  }
});

function parseStepsText(raw) {
  return raw.split('===STEP===').map(block => block.trim()).filter(Boolean).map(block => {
    const title = (block.match(/TITLE:\s*(.*)/) || new Array('', '')).at(1).trim();
    const desc = (block.match(/DESC:\s*(.*)/) || new Array('', '')).at(1).trim();
    const tip = (block.match(/TIP:\s*(.*)/) || new Array('', '')).at(1).trim();
    const codeMatch = block.match(/CODE:\n([\s\S]*?)\nEXPLAIN:/);
    const code = codeMatch ? codeMatch.at(1) : '';
    const explainMatch = block.match(/EXPLAIN:\n([\s\S]*?)\nTIP:/);
    const explain = explainMatch ? explainMatch.at(1).split('\n').filter(Boolean).map(line => {
      const idx = line.indexOf('::');
      return idx > -1
        ? { word: line.slice(0, idx).trim(), text: line.slice(idx + 2).trim() }
        : { word: 'Note', text: line.trim() };
    }) : new Array();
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
    const badge = document.createElement('span');
    badge.className = 'coach-badge';
    badge.textContent = 'CODE COACH';
    const msg = document.createElement('div');
    msg.textContent = warnings.at(0);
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
  fixedCss = fixedCss.split('fonts/Acidrop Demo.ttf').join(folderUrl + 'fonts/Acidrop%20Demo.ttf');
  fixedCss = fixedCss.split('fonts/Super Bubble.ttf').join(folderUrl + 'fonts/Super%20Bubble.ttf');

  const styleTag = L + 'style' + R + '\n' + fixedCss + '\n' + L + '/style' + R;
  const scriptTag = L + 'script' + R + '\n' + files.js + '\n' + L + '/script' + R;

  if (doc.includes(L + 'head' + R)) {
    doc = doc.replace(L + 'head' + R, L + 'head' + R + '\n  ' + baseTag);
  } else {
    doc = baseTag + '\n' + doc;
  }

  if (doc.includes('style.css')) {
    doc = doc.split('\n').map(line => line.includes('style.css') ? styleTag : line).join('\n');
  }

  if (doc.includes('script.js')) {
    doc = doc.split('\n').map(line => line.includes('script.js') ? scriptTag : line).join('\n');
  }

  return doc;
}

function runCode() {
  playSwitchClick(false);
  checkStudentCode();
  preview.srcdoc = buildFullHTML();
}

document.getElementById('runBtn').addEventListener('click', runCode);
document.getElementById('resetBtn').addEventListener('click', () => {
  if (confirm('Clear all 3 files back to blank?')) {
    files.html = ''; files.css = ''; files.js = '';
    openTabs = ['html']; switchFile('html');
    const banner = document.getElementById('coachAlert');
    if (banner) banner.classList.remove('show');
    preview.srcdoc = buildFullHTML();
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

preview.srcdoc = buildFullHTML();
