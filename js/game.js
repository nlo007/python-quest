/* ═══════════════════════════════════════════════════════════
   PYTHON QUEST — Game Engine
   ═══════════════════════════════════════════════════════════ */

// ─── STATE ──────────────────────────────────────────────────
const STATE = {
  gold: 0,
  completedLevels: new Set(),
  currentWorld: null,
  currentLevel: null,
  currentView: 'map',   // 'map' | 'world' | 'level'
  lastAttemptClean: false   // true if first-try success
};

// ─── BOOT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  bindNav();
  bindModals();
  showWorldMap();
});

// ─── PERSISTENCE ────────────────────────────────────────────
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem('pythonquest') || '{}');
    STATE.gold = saved.gold || 0;
    STATE.completedLevels = new Set(saved.completedLevels || []);
  } catch(e) { /* fresh start */ }
  updateGoldDisplay();
}

function saveProgress() {
  localStorage.setItem('pythonquest', JSON.stringify({
    gold: STATE.gold,
    completedLevels: [...STATE.completedLevels]
  }));
}

// ─── NAVIGATION ─────────────────────────────────────────────
function bindNav() {
  document.getElementById('back-btn').addEventListener('click', () => {
    if (STATE.currentView === 'level')  showWorld(STATE.currentWorld.id);
    else if (STATE.currentView === 'world') showWorldMap();
  });
}

function setView(view) {
  STATE.currentView = view;
  const backBtn = document.getElementById('back-btn');
  const breadcrumb = document.getElementById('breadcrumb');
  if (view === 'map') {
    backBtn.classList.add('hidden');
    breadcrumb.classList.add('hidden');
  } else if (view === 'world') {
    backBtn.classList.remove('hidden');
    breadcrumb.classList.remove('hidden');
    breadcrumb.innerHTML = `<span>⚔️ Python Quest</span> › ${STATE.currentWorld.name}`;
  } else if (view === 'level') {
    backBtn.classList.remove('hidden');
    breadcrumb.classList.remove('hidden');
    breadcrumb.innerHTML = `<span>⚔️ Python Quest</span> › <span>${STATE.currentWorld.name}</span> › ${STATE.currentLevel.name}`;
  }
}

// ─── GOLD ────────────────────────────────────────────────────
function updateGoldDisplay() {
  document.getElementById('gold-count').textContent = STATE.gold.toLocaleString();
}

function awardGold(amount) {
  STATE.gold += amount;
  updateGoldDisplay();
  const el = document.getElementById('gold-count');
  el.style.transform = 'scale(1.5)';
  el.style.color = '#ffe033';
  setTimeout(() => {
    el.style.transform = '';
    el.style.color = '';
  }, 500);
  saveProgress();
}

// ─── WORLD MAP ───────────────────────────────────────────────
function showWorldMap() {
  setView('map');
  STATE.currentWorld = null;
  STATE.currentLevel = null;

  const app = document.getElementById('app');
  const levelsPerWorld = {};
  CURRICULUM.worlds.forEach(w => {
    const done = w.levels.filter(l => STATE.completedLevels.has(l.id)).length;
    levelsPerWorld[w.id] = { done, total: w.levels.length };
  });

  app.innerHTML = `
    <div class="world-map-header">
      <span class="pixel-knight">🧙</span>
      <h1>CHOOSE YOUR REALM</h1>
      <p>Complete challenges, earn gold,<br>and master Python data science!</p>
    </div>
    <div class="world-grid">
      ${CURRICULUM.worlds.map(w => {
        const { done, total } = levelsPerWorld[w.id];
        const pct = Math.round((done / total) * 100);
        return `
          <div class="world-card ${w.cssClass}" onclick="showWorld('${w.id}')">
            <div class="world-card-header">
              <span class="world-emoji">${w.emoji}</span>
              <div class="world-names">
                <h2>${w.name.toUpperCase()}</h2>
                <p>${w.subtitle}</p>
              </div>
            </div>
            <p class="world-subtitle">${w.description}</p>
            <div class="world-progress-bar">
              <div class="world-progress-fill" style="width:${pct}%"></div>
            </div>
            <p class="world-progress-text">
              ${done}/${total} levels complete &nbsp;·&nbsp; ${pct}%
            </p>
          </div>`;
      }).join('')}
    </div>`;
}

// ─── WORLD VIEW ──────────────────────────────────────────────
function showWorld(worldId) {
  const world = CURRICULUM.worlds.find(w => w.id === worldId);
  if (!world) return;
  STATE.currentWorld = world;
  setView('world');

  const totalGold = world.levels
    .filter(l => STATE.completedLevels.has(l.id))
    .reduce((acc, l) => acc + l.goldReward, 0);

  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="world-view world-${world.cssClass}">
      <div class="world-view-header">
        <span class="world-view-emoji">${world.emoji}</span>
        <div class="world-view-title">
          <h1>${world.name.toUpperCase()}</h1>
          <p>${world.description}</p>
        </div>
      </div>
      <div class="world-stats">
        <div class="stat-pill">Levels: <span>${world.levels.filter(l=>STATE.completedLevels.has(l.id)).length}/${world.levels.length}</span></div>
        <div class="stat-pill">Gold Earned: <span>🪙 ${totalGold}</span></div>
        <div class="stat-pill">Available: <span>${world.levels.filter(l=>isLevelAvailable(world,l)).length}</span></div>
      </div>
      <div class="level-list">
        ${world.levels.map((level, idx) => {
          const completed  = STATE.completedLevels.has(level.id);
          const available  = isLevelAvailable(world, level);
          const locked     = !completed && !available;
          let rowClass = 'level-row';
          if (completed) rowClass += ' level-completed';
          else if (available) rowClass += ' level-available';
          else rowClass += ' level-locked';
          return `
            <div class="${rowClass}" onclick="${locked ? '' : `showLevel('${world.id}','${level.id}')`}">
              <div class="level-number">${completed ? '✓' : idx + 1}</div>
              <div class="level-info">
                <h3>${level.emoji} ${level.name}</h3>
                <p>${getLevelSummary(level)}</p>
              </div>
              <div class="level-gold-badge">🪙 ${level.goldReward}</div>
              ${locked ? '<span class="level-lock-icon">🔒</span>' : ''}
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

function isLevelAvailable(world, level) {
  if (STATE.completedLevels.has(level.id)) return true;
  const idx = world.levels.indexOf(level);
  if (idx === 0) return true;
  return STATE.completedLevels.has(world.levels[idx - 1].id);
}

function getLevelSummary(level) {
  const t = level.challenge.type;
  if (t === 'fill-blank')      return `${level.challenge.answers.length} blank${level.challenge.answers.length>1?'s':''} to fill · Fill the Code`;
  if (t === 'multiple-choice') return '4 options · Choose the Right Spell';
  return 'Code Writing Challenge';
}

// ─── LEVEL VIEW ──────────────────────────────────────────────
function showLevel(worldId, levelId) {
  const world = CURRICULUM.worlds.find(w => w.id === worldId);
  const level = world.levels.find(l => l.id === levelId);
  if (!world || !level) return;
  STATE.currentWorld = world;
  STATE.currentLevel = level;
  STATE.lastAttemptClean = true;
  setView('level');

  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="level-view">
      <!-- LESSON PANEL -->
      <div class="lesson-panel">
        <div class="lesson-header">
          <h2>${level.emoji} ${level.name}</h2>
        </div>
        <div class="lesson-lore">"${level.lore}"</div>
        <div class="lesson-body" id="lesson-body">
          ${level.lesson}
        </div>
      </div>

      <!-- CHALLENGE PANEL -->
      <div class="challenge-panel">
        <div class="challenge-header">
          <h2>⚔️ CHALLENGE</h2>
          <span class="challenge-gold-badge">🪙 ${level.goldReward} GOLD</span>
        </div>
        <div class="challenge-body" id="challenge-body">
          ${renderChallenge(level.challenge)}
        </div>
      </div>
    </div>`;

  // Apply syntax highlighting to lesson code blocks
  document.querySelectorAll('.lesson-body pre code').forEach(block => {
    if (typeof hljs !== 'undefined') hljs.highlightElement(block);
  });

  // Bind challenge events
  bindChallenge(level.challenge);
}

// ─── RENDER CHALLENGE ────────────────────────────────────────
function renderChallenge(challenge) {
  if (challenge.type === 'fill-blank') {
    return renderFillBlank(challenge);
  } else if (challenge.type === 'multiple-choice') {
    return renderMultipleChoice(challenge);
  }
  return '<p>Unknown challenge type</p>';
}

function renderFillBlank(challenge) {
  const template = challenge.template;
  const parts = template.split('___');
  let html = `<div class="challenge-instruction">${challenge.instruction}</div>`;
  html += '<pre class="code-template">';
  parts.forEach((part, i) => {
    html += escapeHtml(part);
    if (i < parts.length - 1) {
      html += `<input type="text" class="code-blank" data-index="${i}" placeholder="???" autocomplete="off" spellcheck="false">`;
    }
  });
  html += '</pre>';
  html += `
    <div class="challenge-actions">
      <button class="btn btn-gold" id="submit-btn">⚔️ SUBMIT ANSWER</button>
      <button class="btn btn-hint" id="hint-btn">🔮 HINT</button>
    </div>`;
  return html;
}

function renderMultipleChoice(challenge) {
  const letters = ['A', 'B', 'C', 'D'];
  let html = `<div class="challenge-instruction">${challenge.question}</div>`;
  if (challenge.code) {
    html += `<pre class="mc-code">${escapeHtml(challenge.code)}</pre>`;
  }
  html += '<div class="mc-options" id="mc-options">';
  challenge.options.forEach((opt, i) => {
    html += `<button class="mc-option" data-index="${i}">
      <span class="mc-letter">${letters[i]}.</span>
      <span>${escapeHtml(opt)}</span>
    </button>`;
  });
  html += '</div>';
  html += `
    <div class="challenge-actions">
      <button class="btn btn-gold" id="submit-btn" disabled>⚔️ SUBMIT ANSWER</button>
    </div>`;
  return html;
}

// ─── BIND CHALLENGE EVENTS ────────────────────────────────────
function bindChallenge(challenge) {
  const submitBtn = document.getElementById('submit-btn');
  const hintBtn   = document.getElementById('hint-btn');

  if (challenge.type === 'fill-blank') {
    // Submit on Enter in last blank
    document.querySelectorAll('.code-blank').forEach(input => {
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') submitBtn.click();
      });
    });
    submitBtn.addEventListener('click', () => checkFillBlank(challenge));

    if (hintBtn) {
      hintBtn.addEventListener('click', () => showHint(challenge.hints));
    }

  } else if (challenge.type === 'multiple-choice') {
    document.querySelectorAll('.mc-option').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mc-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        submitBtn.disabled = false;
        submitBtn.dataset.selected = btn.dataset.index;
      });
    });
    submitBtn.addEventListener('click', () => checkMultipleChoice(challenge));
  }
}

// ─── CHECK ANSWERS ───────────────────────────────────────────
function checkFillBlank(challenge) {
  const inputs = document.querySelectorAll('.code-blank');
  const userAnswers = [...inputs].map(inp => inp.value);
  const expected    = challenge.answers;

  const results = userAnswers.map((ans, i) => ({
    index: i,
    got: ans.trim(),
    want: expected[i],
    correct: ans.trim() === expected[i].trim()
  }));

  const allCorrect = results.every(r => r.correct);

  // Visual feedback on blanks
  inputs.forEach((inp, i) => {
    inp.classList.remove('correct', 'incorrect');
    inp.classList.add(results[i].correct ? 'correct' : 'incorrect');
  });

  if (allCorrect) {
    onLevelSuccess();
  } else {
    STATE.lastAttemptClean = false;
    const wrong = results.filter(r => !r.correct);
    const detailHtml = wrong.map(r =>
      `<div class="blank-result">
        Blank ${r.index+1}: <span class="got">You: "${r.got || '(empty)'}"</span>
        <span class="want">→ Try again!</span>
      </div>`
    ).join('');
    showFailModal(`${wrong.length} blank${wrong.length>1?'s':''} incorrect. Check the lesson and try again!<br><br>${detailHtml}`);
  }
}

function checkMultipleChoice(challenge) {
  const submitBtn = document.getElementById('submit-btn');
  const selected  = parseInt(submitBtn.dataset.selected);

  document.querySelectorAll('.mc-option').forEach((btn, i) => {
    btn.classList.remove('selected');
    if (i === challenge.correctIndex) btn.classList.add('correct');
    else if (i === selected && i !== challenge.correctIndex) btn.classList.add('incorrect');
  });

  submitBtn.disabled = true;

  if (selected === challenge.correctIndex) {
    onLevelSuccess();
  } else {
    STATE.lastAttemptClean = false;
    showFailModal(`Not quite! ${challenge.explanation}`);
  }
}

// ─── SUCCESS / FAIL ───────────────────────────────────────────
function onLevelSuccess() {
  const level = STATE.currentLevel;
  const wasCompleted = STATE.completedLevels.has(level.id);
  let goldAwarded = wasCompleted ? 0 : level.goldReward;

  if (!wasCompleted) {
    STATE.completedLevels.add(level.id);
    awardGold(goldAwarded);
  }

  const world = STATE.currentWorld;
  const done  = world.levels.filter(l => STATE.completedLevels.has(l.id)).length;
  const total = world.levels.length;

  document.getElementById('victory-level-name').textContent = `${level.emoji} ${level.name}`;
  document.getElementById('modal-gold-amount').textContent   = wasCompleted ? '0 (already earned)' : goldAwarded;
  document.getElementById('modal-progress-fill').style.width = `${Math.round(done/total*100)}%`;
  document.getElementById('modal-progress-text').textContent = `${world.name}: ${done}/${total} levels`;

  // Coin rain
  spawnCoins();

  document.getElementById('victory-modal').classList.remove('hidden');
}

function showFailModal(msg) {
  document.getElementById('fail-details').innerHTML = msg;
  document.getElementById('fail-modal').classList.remove('hidden');
}

function showHint(hints) {
  if (!hints || hints.length === 0) return;
  const content = '<ul>' + hints.map(h => `<li>${h}</li>`).join('') + '</ul>';
  document.getElementById('hint-content').innerHTML = content;
  document.getElementById('hint-modal').classList.remove('hidden');
}

// ─── MODALS ───────────────────────────────────────────────────
function bindModals() {
  // Victory → continue to next level or back to world
  document.getElementById('continue-btn').addEventListener('click', () => {
    document.getElementById('victory-modal').classList.add('hidden');
    clearCoins();

    const world = STATE.currentWorld;
    const level = STATE.currentLevel;
    const idx   = world.levels.indexOf(level);
    const next  = world.levels[idx + 1];

    if (next && isLevelAvailable(world, next)) {
      showLevel(world.id, next.id);
    } else {
      showWorld(world.id);
    }
  });

  // Fail → retry (close modal and leave challenge intact)
  document.getElementById('retry-btn').addEventListener('click', () => {
    document.getElementById('fail-modal').classList.add('hidden');
  });

  // Hint → close
  document.getElementById('hint-close-btn').addEventListener('click', () => {
    document.getElementById('hint-modal').classList.add('hidden');
  });

  // Click overlay to close modals
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', () => {
      overlay.closest('.modal').classList.add('hidden');
      clearCoins();
    });
  });
}

// ─── COIN RAIN ────────────────────────────────────────────────
function spawnCoins() {
  const container = document.getElementById('coin-rain');
  container.innerHTML = '';
  const count = 24;
  for (let i = 0; i < count; i++) {
    const coin = document.createElement('span');
    coin.textContent = '🪙';
    coin.className = 'coin-particle';
    coin.style.left = `${Math.random() * 100}%`;
    coin.style.animationDuration = `${0.8 + Math.random() * 1.2}s`;
    coin.style.animationDelay    = `${Math.random() * 0.6}s`;
    coin.style.fontSize           = `${0.9 + Math.random() * 0.8}rem`;
    container.appendChild(coin);
  }
}
function clearCoins() {
  document.getElementById('coin-rain').innerHTML = '';
}

// ─── HELPERS ──────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─── KEYBOARD SHORTCUT ────────────────────────────────────────
document.addEventListener('keydown', e => {
  // Escape closes any open modal
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal:not(.hidden)').forEach(m => {
      m.classList.add('hidden');
      clearCoins();
    });
  }
});

// ─── DEV HELPER (open console and type: resetProgress()) ─────
function resetProgress() {
  localStorage.removeItem('pythonquest');
  STATE.gold = 0;
  STATE.completedLevels = new Set();
  updateGoldDisplay();
  showWorldMap();
  console.log('Progress reset!');
}
