<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TechBunny Studio — Kid's Code Lab</title>
  <link rel="icon" type="image/png" href="images/newlogo.png">
  <link rel="stylesheet" href="style.css?v=9">
</head>
<body>

  <header class="top-header">
    <a href="index.html" class="header-left" style="text-decoration: none;" title="Back to Home">
      <img src="images/newlogo.png" alt="TechBunny Logo" class="header-logo">
      <span class="studio-title">TECHBUNNY <span>STUDIO</span></span>
    </a>
    <div class="header-right">
      <a href="index.html" class="pill-btn-outline" style="text-decoration: none; display: inline-flex; align-items: center; gap: 6px;"><img src="images/icon-home.png" alt="Home" style="width: 15px; height: 15px; object-fit: contain;"> Home</a>
      <button id="resetBtn" class="pill-btn-outline">Reset &#8634;</button>
      <button id="topDownloadBtn" class="pill-btn-outline">Export .ZIP &#8595;</button>
      <button id="runBtn" class="pill-btn-accent">Click &amp; Run &#9654;</button>
    </div>
  </header>

  <main class="workspace" id="workspace">
    <nav class="icon-rail">
      <div class="rail-top">
        <button class="rail-btn active" data-panel="instructions" title="Mission Guide">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
        </button>
        <button class="rail-btn" data-panel="files" title="Code Files">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
        </button>
        <button class="rail-btn" data-panel="gallery" title="Pictures & Fonts">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </button>
        <button class="rail-btn" data-panel="save" title="Save Website">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </button>
      </div>
      <button class="rail-btn collapse-btn" id="collapseBtn" title="Hide or Show Guide">&laquo;</button>
    </nav>

    <aside class="drawer" id="drawer">
      <div class="drawer-pane active" id="pane-instructions">
        <div class="drawer-header">Mission Guide</div>
        <div class="drawer-scroll" id="instructionBody"></div>
        <div class="step-pager">
          <button id="prevStepBtn" class="circle-nav">&lsaquo;</button>
          <span id="stepCounter">1 of 34</span>
          <button id="nextStepBtn" class="circle-nav">&rsaquo;</button>
        </div>
      </div>

      <div class="drawer-pane" id="pane-files">
        <div class="drawer-header">Code Files</div>
        <div class="drawer-scroll">
          <ul class="file-list">
            <li class="file-item active" data-file="html">&lt;/&gt; index.html (LEGO Bricks)</li>
            <li class="file-item" data-file="css"># style.css (Paint &amp; Motion)</li>
            <li class="file-item" data-file="js">{ } script.js (Remote Control)</li>
          </ul>
          <div class="tip-box">Click any file above to open its tab at the top of the editor!</div>
        </div>
      </div>

      <div class="drawer-pane" id="pane-gallery">
        <div class="drawer-header">Pictures &amp; Fonts</div>
        <div class="drawer-scroll">
          <div class="drawer-section-row">
            <span class="drawer-subhead-inline">Pictures</span>
            <label class="upload-mini-btn">+ Add Image<input type="file" id="uploadImageInput" accept="image/*" hidden></label>
          </div>
          <p class="gallery-hint">Type these paths inside <code>src="..."</code> (or upload your own logo/art!):</p>
          <div class="gallery-grid" id="galleryGrid"></div>

          <div class="drawer-section-row" style="margin-top: 1.25rem;">
            <span class="drawer-subhead-inline">Custom Fonts</span>
            <label class="upload-mini-btn">+ Add Font<input type="file" id="uploadFontInput" accept=".ttf,.otf,.woff,.woff2" hidden></label>
          </div>
          <p class="gallery-hint">Type these paths inside <code>@font-face</code> (or upload a .ttf font!):</p>
          <div class="font-list" id="fontGrid"></div>
        </div>
      </div>

      <div class="drawer-pane" id="pane-save">
        <div class="drawer-header">Save Your Website</div>
        <div class="drawer-scroll">
          <p>Download your complete TechBunny Studio project folder as a .ZIP file (includes index.html, style.css, script.js, images, and fonts)!</p>
          <button id="drawerDownloadBtn" class="full-pill-btn">Download .ZIP &#8595;</button>
        </div>
      </div>
    </aside>

    <section class="editor-pane">
      <div class="editor-tabs" id="editorTabs"></div>
      <div class="code-wrap">
        <div class="line-numbers" id="lineNumbers">1</div>
        <div class="editor-stack">
          <div class="highlight-layer" id="highlightLayer"></div>
          <div class="error-backdrop" id="errorBackdrop"></div>
          <textarea id="codeEditor" spellcheck="false"></textarea>
        </div>
      </div>
    </section>

    <section class="output-pane">
      <div class="pane-tab">Live Preview</div>
      <div class="preview-stage" id="previewStage">
        <iframe id="livePreview" title="Live Output"></iframe>
        <div class="buddy-popup" id="buddyPopup">
          <div class="buddy-avatar" id="buddyAvatar"><img id="buddyImg" src="images/Oh%20Noes.png" alt="TechBunny Mascot"></div>
          <div class="buddy-content">
            <div class="buddy-title" id="buddyTitle">Nu uh! Let's check your code</div>
            <div class="buddy-msg" id="buddyMsg">Something looks slightly off.</div>
            <div class="buddy-actions">
              <button type="button" class="show-where-btn" id="showWhereBtn">Show me where</button>
              <button type="button" class="buddy-dismiss-btn" id="buddyCloseBtn">Got it</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script src="https://cloudflare.com"></script>
  <script src="editor.js?v=4"></script>
</body>
</html>
