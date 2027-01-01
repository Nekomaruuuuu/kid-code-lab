const TRACK_CURRICULUM = {
  web: {
    stage: 'STAGE 1 • EXPLORE TRACK',
    title: 'Web Development: HTML5 & CSS3',
    desc: 'Start with your very first HTML tag in Level 1, craft pastel grid layouts in Level 2, and build the animated Pocket Click Store in Level 3!',
    mascot: 'logo/web-bunny-logo.png',
    tint: '#FFF5F8',
    border: '#F6C6D4',
    badges: ['badges/web-bunny-1.png', 'badges/web-bunny-2.png', 'badges/web-bunny-3.png', 'badges/web-bunny-4.png', 'badges/web-bunny-5.png'],
    levels: {
      1: {
        heading: 'Level 1: Seedling Explorer (Basic HTML & CSS)',
        projects: [
          { id: 'w1-1', phase: 'Explore', star: '1★', title: 'My First Bunny Bio Card', desc: 'Use <h1>, <p>, and <img> tags to introduce your favorite TechBunny Studio mascot.', art: 'logo/web-bunny-logo.png' },
          { id: 'w1-2', phase: 'Explore', star: '1★', title: 'Boba & Snack Menu List', desc: 'Create bulleted lists (<ul>, <li>) and clickable links (<a>) for a cute café menu.', art: 'images/Tips.png' },
          { id: 'w1-3', phase: 'Design', star: '1★', title: 'Pastel Sticker Profile Card', desc: 'Style your bio card with soft background colors, dashed borders, and rounded corners.', art: 'logo/web-bunny-logo.png' },
          { id: 'w1-4', phase: 'Design', star: '2★', title: 'Pocket Click Navigation Bar', desc: 'Arrange logo and menu links side-by-side using CSS Flexbox.', art: 'images/newlogo.png' },
          { id: 'w1-5', phase: 'Invent', star: '2★', title: 'My Digital Bunny Postcard', desc: 'Combine headings, colors, stickers, and links to design your own custom postcard!', art: 'images/Popup%20Hint%20.png' }
        ]
      },
      2: {
        heading: 'Level 2: Pastel Crafter (Intermediate Layouts & Fonts)',
        projects: [
          { id: 'w2-1', phase: 'Explore', star: '3★', title: 'Mascot Hero Banner & Pillows', desc: 'Layer a hero welcome card with floating decorative badges and call-to-action buttons.', art: 'logo/web-bunny-logo.png' },
          { id: 'w2-2', phase: 'Explore', star: '3★', title: 'Keychain & Plushie Grid', desc: 'Build a responsive 3-column product showcase using CSS Grid (display: grid).', art: 'images/Tips.png' },
          { id: 'w2-3', phase: 'Design', star: '3★', title: 'Custom Cute Fonts & Tags', desc: 'Load custom @font-face typography and style pastel price tags and star ratings.', art: 'images/newlogo.png' },
          { id: 'w2-4', phase: 'Design', star: '4★', title: 'Hover Sparkles & Lift Motion', desc: 'Add smooth CSS transitions (:hover) so keychain cards float and glow when pointed at.', art: 'logo/web-bunny-logo.png' },
          { id: 'w2-5', phase: 'Invent', star: '4★', title: 'My Mini Creator Shopfront', desc: 'Design your own themed mini-shopfront with custom colors, cards, and hover effects!', art: 'images/Popup%20Hint%20.png' }
        ]
      },
      3: {
        heading: 'Level 3: Master Builder (Advanced Animation & Store)',
        projects: [
          { id: 'w3-1', phase: 'Explore', star: '4★', title: 'Bouncing Mascot Keyframes', desc: 'Write @keyframes animations to make your bunny mascot gently bounce and wave.', art: 'logo/web-bunny-logo.png' },
          { id: 'w3-2', phase: 'Explore', star: '4★', title: 'Promo Ribbons & Badge Shelf', desc: 'Create sticky top announcement ribbons and an interactive 5-star badge showcase.', art: 'images/Tips.png' },
          { id: 'w3-3', phase: 'Design', star: '5★', title: 'Mobile-Friendly Store (@media)', desc: 'Use @media queries so your store adapts cleanly to phones, tablets, and laptops.', art: 'images/newlogo.png' },
          { id: 'w3-4', phase: 'Design', star: '5★', title: 'Multi-Section Store & Footer', desc: 'Connect navigation links smoothly across Hero, Shop Grid, About, and 4-Column Footer.', art: 'logo/web-bunny-logo.png' },
          { id: 'w3-5', phase: 'Invent', star: '5★', title: 'Full Pocket Click Store + .ZIP', desc: 'Complete your flagship animated Pocket Click Store and export it as a ready-to-share .ZIP!', art: 'images/Popup%20Hint%20.png' }
        ]
      }
    }
  }
};

const params = new URLSearchParams(window.location.search);
const trackKey = params.get('track') || 'web';
const track = TRACK_CURRICULUM[trackKey] || TRACK_CURRICULUM.web;
let currentLevel = 1;

document.documentElement.style.setProperty('--track-tint', track.tint);
document.documentElement.style.setProperty('--track-border', track.border);
document.getElementById('trackStagePill').textContent = track.stage;
document.getElementById('trackTitle').textContent = track.title;
document.getElementById('trackDesc').textContent = track.desc;
document.getElementById('trackMascot').src = track.mascot;

function getCompletedProjects() {
  try { return JSON.parse(localStorage.getItem('techbunny_projects') || '{}'); } catch (e) { return {}; }
}

function toggleProjectDone(projId) {
  const done = getCompletedProjects();
  done[projId] = !done[projId];
  localStorage.setItem('techbunny_projects', JSON.stringify(done));

  // Update 1-5 star badge progress on home page
  const totalDone = Object.keys(done).filter(k => k.startsWith('w') && done[k]).length;
  const stars = Math.min(5, Math.ceil(totalDone / 3));
  let badges = {};
  try { badges = JSON.parse(localStorage.getItem('techbunny_badges') || '{}'); } catch (e) {}
  badges[trackKey] = stars;
  localStorage.setItem('techbunny_badges', JSON.stringify(badges));

  renderHeroBadges();
  renderLevel(currentLevel);
}

function renderHeroBadges() {
  const row = document.getElementById('heroBadgesRow');
  let badges = {};
  try { badges = JSON.parse(localStorage.getItem('techbunny_badges') || '{}'); } catch (e) {}
  const earned = badges[trackKey] || 0;
  row.innerHTML = '';
  track.badges.forEach((src, idx) => {
    const chip = document.createElement('div');
    chip.className = 'hero-badge-chip' + (idx < earned ? ' earned' : '');
    const img = document.createElement('img');
    img.src = src;
    img.alt = (idx + 1) + '★';
    img.onerror = () => { chip.textContent = (idx + 1) + '★'; };
    chip.appendChild(img);
    row.appendChild(chip);
  });
}

function renderLevel(lvl) {
  currentLevel = lvl;
  const data = track.levels[lvl];
  const doneMap = getCompletedProjects();
  document.getElementById('activeLevelHeading').textContent = data.heading;

  let doneCount = 0;
  const trail = document.getElementById('projectsTrail');
  trail.innerHTML = '';

  data.projects.forEach((p, idx) => {
    const isDone = !!doneMap[p.id];
    if (isDone) doneCount++;
    const phaseClass = 'phase-' + p.phase.toLowerCase();

    const card = document.createElement('article');
    card.className = 'project-card' + (isDone ? ' is-done' : '');
    card.innerHTML =
      '<div class="step-dot">' + (isDone ? '✓' : (idx + 1)) + '</div>' +
      '<div>' +
        '<div class="proj-meta-row">' +
          '<span class="phase-badge ' + phaseClass + '">' + p.phase + '</span>' +
          '<span class="star-reward-pill">' + p.star + ' Reward</span>' +
        '</div>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.desc + '</p>' +
        '<div class="proj-actions">' +
          '<a href="editor.html?track=' + trackKey + '&level=' + lvl + '&project=' + (idx + 1) + '" class="btn-start-proj">Start Project &#9654;</a>' +
          '<button type="button" class="btn-check-done" data-toggle="' + p.id + '">' + (isDone ? 'Completed ✓' : 'Mark Complete') + '</button>' +
        '</div>' +
      '</div>' +
      '<img src="' + p.art + '" alt="" class="proj-art">';

    trail.appendChild(card);
  });

  document.getElementById('levelProgressText').textContent = doneCount + ' / ' + data.projects.length + ' Projects Completed';
}

document.querySelectorAll('.level-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.level-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderLevel(Number(tab.dataset.level));
  });
});

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-toggle]');
  if (btn) toggleProjectDone(btn.dataset.toggle);
});

renderHeroBadges();
renderLevel(1);
