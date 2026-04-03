// ══════════════════════════════════════════════════════
// 🎮 APP STATE
// ══════════════════════════════════════════════════════
const state = {
  screen: 'home',   // home | practice | summary
  category: 'all',
  queue: [],
  current: 0,
  answers: {},       // { blankIndex: selectedOption } or { order: [...] }
  checked: false,
  score: { correct: 0, wrong: 0 },
  dragSrc: null
};

// ══════════════════════════════════════════════════════
// 🖥️ RENDER ENGINE
// ══════════════════════════════════════════════════════
function render() {
  const app = document.getElementById('app');
  if (state.screen === 'home') return renderHome(app);
  if (state.screen === 'summary') return renderSummary(app);
  renderPractice(app);
}

function renderHome(app) {
  const counts = {
    smalltalk: DIALOGUES.filter(d => d.category === 'smalltalk').length,
    meeting: DIALOGUES.filter(d => d.category === 'meeting').length,
    email: DIALOGUES.filter(d => d.category === 'email').length,
    all: DIALOGUES.length
  };

  app.innerHTML = `
    <div class="header">
      <h1>BizTalk Practice</h1>
      <p>Master business English, one conversation at a time</p>
    </div>
    <div class="home-screen">
      <div class="category-cards">
        <div class="category-card" onclick="startPractice('smalltalk')">
          <div class="cat-icon chat">💬</div>
          <div class="cat-info">
            <h3>Small Talk</h3>
            <p>Greetings, casual chats & rapport</p>
          </div>
          <span class="cat-count">${counts.smalltalk}</span>
        </div>
        <div class="category-card" onclick="startPractice('meeting')">
          <div class="cat-icon meeting">📊</div>
          <div class="cat-info">
            <h3>Meetings & Presentations</h3>
            <p>Leading, reporting & discussing</p>
          </div>
          <span class="cat-count">${counts.meeting}</span>
        </div>
        <div class="category-card" onclick="startPractice('email')">
          <div class="cat-icon email">✉️</div>
          <div class="cat-info">
            <h3>Email & Slack</h3>
            <p>Professional written communication</p>
          </div>
          <span class="cat-count">${counts.email}</span>
        </div>
        <div class="category-card" onclick="startPractice('all')">
          <div class="cat-icon all">🎯</div>
          <div class="cat-info">
            <h3>Mix All</h3>
            <p>Random practice across all scenes</p>
          </div>
          <span class="cat-count">${counts.all}</span>
        </div>
      </div>
    </div>
  `;
}

function renderPractice(app) {
  const d = state.queue[state.current];
  if (!d) return renderSummary(app);

  const total = state.queue.length;
  const pct = ((state.current) / total * 100).toFixed(0);
  const typeLabel = { fill: 'Fill in the Blank', type: 'Type the Word', order: 'Arrange the Order' }[d.type];
  const typeClass = { fill: 'type-fill', type: 'type-type', order: 'type-order' }[d.type];

  let content = '';
  if (d.type === 'fill') content = renderFill(d);
  else if (d.type === 'type') content = renderType(d);
  else if (d.type === 'order') content = renderOrder(d);

  app.innerHTML = `
    <div class="header" style="padding-bottom:16px">
      <h1>BizTalk Practice</h1>
    </div>
    <div class="scene-tabs">
      ${['all','smalltalk','meeting','email'].map(c => `
        <button class="scene-tab ${state.category === c ? 'active' : ''}" onclick="switchCategory('${c}')">
          ${{ all:'All', smalltalk:'💬 Small Talk', meeting:'📊 Meeting', email:'✉️ Email' }[c]}
        </button>
      `).join('')}
    </div>
    <div class="progress-text">
      <span>${state.current + 1} / ${total}</span>
      <span>${state.score.correct} correct</span>
    </div>
    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="card">
      <div class="card-badge ${typeClass}"><span class="dot"></span> ${typeLabel}</div>
      <div class="scene-context">${d.context}</div>
      ${content}
    </div>
  `;
}

// ── Fill-in-blank renderer ──
function renderFill(d) {
  let blankIdx = 0;
  const linesHTML = d.lines.map(l => {
    let text = l.text;
    if (l.options) {
      const bi = blankIdx;
      const chosen = state.answers[bi];
      let cls = 'blank';
      let display = '______';
      if (chosen !== undefined) {
        display = l.options[chosen];
        cls += ' filled';
        if (state.checked) cls += chosen === l.answer ? ' correct' : ' wrong';
      }
      text = text.replace(`{${bi}}`, `<span class="${cls}">${display}</span>`);
      blankIdx++;
    }
    // handle multiple blanks in subsequent lines
    while (text.includes(`{${blankIdx}}`)) {
      const bi = blankIdx;
      const lineWithOpt = d.lines.find((ll, idx) => {
        let c = 0;
        for (let i = 0; i < d.lines.length; i++) {
          if (d.lines[i].options) { if (c === bi) return i === idx; c++; }
        }
        return false;
      });
      blankIdx++;
    }
    const side = l.speaker === 'a' ? '' : 'right';
    const speakerLabel = d.speakers[l.speaker] || l.speaker.toUpperCase();
    return `
      <div class="line ${side}">
        <div class="line-speaker ${l.speaker}">${speakerLabel.charAt(0)}</div>
        <div class="line-bubble">${text}</div>
      </div>`;
  }).join('');

  // Collect all blanks' options
  let optionsHTML = '';
  let bi2 = 0;
  d.lines.forEach(l => {
    if (l.options) {
      optionsHTML += `<div style="margin-bottom:6px;font-size:11px;color:var(--text-muted)">Blank ${bi2 + 1}:</div><div class="options">`;
      l.options.forEach((opt, oi) => {
        const sel = state.answers[bi2] === oi ? 'selected' : '';
        const dis = state.checked ? 'disabled' : '';
        optionsHTML += `<button class="option-btn ${sel}" ${dis} onclick="selectOption(${bi2},${oi})">${opt}</button>`;
      });
      optionsHTML += `</div>`;
      bi2++;
    }
  });

  const allFilled = (() => { let c = 0; d.lines.forEach(l => { if (l.options) { if (state.answers[c] === undefined) return; c++; } }); return c > 0; })();

  let feedbackHTML = '';
  if (state.checked) {
    const allCorrect = (() => { let c = 0; let ok = true; d.lines.forEach(l => { if (l.options) { if (state.answers[c] !== l.answer) ok = false; c++; } }); return ok; })();
    feedbackHTML = `<div class="feedback ${allCorrect ? 'correct' : 'wrong'}">${allCorrect ? '✅ Perfect!' : '❌ Not quite — check the highlighted words.'}</div>`;
    if (d.explanation) feedbackHTML += `<div class="explanation">${d.explanation}</div>`;
  }

  return `
    <div class="dialogue">${linesHTML}</div>
    ${optionsHTML}
    <div class="btn-row">
      ${!state.checked
        ? `<button class="btn btn-primary" onclick="checkAnswer()">Check</button>`
        : `<button class="btn btn-primary" onclick="nextCard()">Next →</button>`}
      <button class="btn btn-ghost" onclick="goHome()">✕</button>
    </div>
    ${feedbackHTML}
  `;
}

// ── Type input renderer ──
function renderType(d) {
  let blankIdx = 0;
  const linesHTML = d.lines.map(l => {
    let text = l.text;
    if (l.answer) {
      const bi = blankIdx;
      const typed = state.answers[bi] || '';
      let cls = 'blank';
      let display = '______';
      if (typed) {
        display = typed;
        cls += ' filled';
        if (state.checked) cls += typed.toLowerCase().trim() === l.answer.toLowerCase() ? ' correct' : ' wrong';
      }
      text = text.replace(`{${bi}}`, `<span class="${cls}">${display}</span>`);
      blankIdx++;
    }
    const side = l.speaker === 'a' ? '' : 'right';
    const speakerLabel = d.speakers[l.speaker] || l.speaker.toUpperCase();
    return `
      <div class="line ${side}">
        <div class="line-speaker ${l.speaker}">${speakerLabel.charAt(0)}</div>
        <div class="line-bubble">${text}</div>
      </div>`;
  }).join('');

  let inputsHTML = '';
  let bi2 = 0;
  d.lines.forEach(l => {
    if (l.answer) {
      const val = state.answers[bi2] || '';
      const dis = state.checked ? 'disabled' : '';
      inputsHTML += `
        <div class="type-input-wrap">
          <input class="type-input" placeholder="Type your answer..." 
            value="${val}" ${dis}
            oninput="typeAnswer(${bi2}, this.value)"
            onkeydown="if(event.key==='Enter')checkAnswer()" />
          <div class="type-hint">Hint: ${l.hint}</div>
        </div>`;
      bi2++;
    }
  });

  let feedbackHTML = '';
  if (state.checked) {
    let bi3 = 0; let ok = true;
    d.lines.forEach(l => { if (l.answer) { if ((state.answers[bi3]||'').toLowerCase().trim() !== l.answer.toLowerCase()) ok = false; bi3++; } });
    feedbackHTML = `<div class="feedback ${ok ? 'correct' : 'wrong'}">${ok ? '✅ Perfect!' : '❌ Not quite. The correct answers are highlighted above.'}</div>`;
    if (!ok) {
      let bi4 = 0;
      let corrections = '';
      d.lines.forEach(l => { if (l.answer) { corrections += `Blank ${bi4+1}: <strong>${l.answer}</strong><br>`; bi4++; } });
      feedbackHTML += `<div class="explanation">${corrections}${d.explanation ? '<br>' + d.explanation : ''}</div>`;
    } else if (d.explanation) {
      feedbackHTML += `<div class="explanation">${d.explanation}</div>`;
    }
  }

  return `
    <div class="dialogue">${linesHTML}</div>
    ${inputsHTML}
    <div class="btn-row">
      ${!state.checked
        ? `<button class="btn btn-primary" onclick="checkAnswer()">Check</button>`
        : `<button class="btn btn-primary" onclick="nextCard()">Next →</button>`}
      <button class="btn btn-ghost" onclick="goHome()">✕</button>
    </div>
    ${feedbackHTML}
  `;
}

// ── Order renderer ──
function renderOrder(d) {
  if (!state.answers.order) {
    // Shuffle
    const arr = d.correctOrder.map((t, i) => ({ text: t, origIdx: i }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    state.answers.order = arr;
  }

  const items = state.answers.order;
  const listHTML = items.map((item, i) => {
    let posClass = '';
    if (state.checked) {
      posClass = item.origIdx === i ? 'correct-pos' : 'wrong-pos';
    }
    return `
      <div class="order-item ${posClass}" draggable="true"
        ondragstart="dragStart(event,${i})" ondragover="dragOver(event,${i})"
        ondragleave="dragLeave(event)" ondrop="drop(event,${i})"
        ontouchstart="touchStart(event,${i})" ontouchmove="touchMove(event,${i})" ontouchend="touchEnd(event,${i})">
        <span class="order-num">${i + 1}</span>
        <span>${item.text}</span>
        <span class="drag-handle">⠿</span>
      </div>`;
  }).join('');

  let feedbackHTML = '';
  if (state.checked) {
    const ok = items.every((item, i) => item.origIdx === i);
    feedbackHTML = `<div class="feedback ${ok ? 'correct' : 'wrong'}">${ok ? '✅ Perfect order!' : '❌ Not quite right. The correct positions are highlighted.'}</div>`;
    if (d.explanation) feedbackHTML += `<div class="explanation">${d.explanation}</div>`;
  }

  return `
    <div class="scene-context" style="border-left-color:#c084fc">🔀 Drag to reorder the conversation</div>
    <div class="order-list">${listHTML}</div>
    <div class="btn-row">
      ${!state.checked
        ? `<button class="btn btn-primary" onclick="checkAnswer()">Check</button>`
        : `<button class="btn btn-primary" onclick="nextCard()">Next →</button>`}
      <button class="btn btn-ghost" onclick="goHome()">✕</button>
    </div>
    ${feedbackHTML}
  `;
}

function renderSummary(app) {
  const total = state.score.correct + state.score.wrong;
  const pct = total > 0 ? Math.round(state.score.correct / total * 100) : 0;

  app.innerHTML = `
    <div class="header">
      <h1>BizTalk Practice</h1>
    </div>
    <div class="summary-screen">
      <div class="summary-score">${pct}%</div>
      <div class="summary-label">Session Complete</div>
      <div class="summary-stats">
        <div class="stat-item"><div class="stat-num green">${state.score.correct}</div><div class="stat-label">Correct</div></div>
        <div class="stat-item"><div class="stat-num red">${state.score.wrong}</div><div class="stat-label">Incorrect</div></div>
        <div class="stat-item"><div class="stat-num" style="color:var(--text)">${total}</div><div class="stat-label">Total</div></div>
      </div>
      <div class="btn-row" style="max-width:300px;margin:0 auto">
        <button class="btn btn-primary" onclick="startPractice('${state.category}')">Again</button>
        <button class="btn btn-ghost" onclick="goHome()">Home</button>
      </div>
    </div>
  `;
}

// ══════════════════════════════════════════════════════
// 🎬 ACTIONS
// ══════════════════════════════════════════════════════
function startPractice(cat) {
  state.category = cat;
  state.queue = (cat === 'all' ? [...DIALOGUES] : DIALOGUES.filter(d => d.category === cat));
  // Shuffle
  for (let i = state.queue.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.queue[i], state.queue[j]] = [state.queue[j], state.queue[i]];
  }
  state.current = 0;
  state.answers = {};
  state.checked = false;
  state.score = { correct: 0, wrong: 0 };
  state.screen = 'practice';
  render();
}

function switchCategory(cat) {
  startPractice(cat);
}

function goHome() {
  state.screen = 'home';
  render();
}

function selectOption(blankIdx, optIdx) {
  if (state.checked) return;
  state.answers[blankIdx] = optIdx;
  render();
}

function typeAnswer(blankIdx, val) {
  state.answers[blankIdx] = val;
}

function checkAnswer() {
  const d = state.queue[state.current];
  state.checked = true;

  let isCorrect = false;
  if (d.type === 'fill') {
    let bi = 0; isCorrect = true;
    d.lines.forEach(l => { if (l.options) { if (state.answers[bi] !== l.answer) isCorrect = false; bi++; } });
  } else if (d.type === 'type') {
    let bi = 0; isCorrect = true;
    d.lines.forEach(l => { if (l.answer) { if ((state.answers[bi]||'').toLowerCase().trim() !== l.answer.toLowerCase()) isCorrect = false; bi++; } });
  } else if (d.type === 'order') {
    isCorrect = state.answers.order.every((item, i) => item.origIdx === i);
  }

  if (isCorrect) state.score.correct++;
  else state.score.wrong++;

  render();
}

function nextCard() {
  state.current++;
  state.answers = {};
  state.checked = false;
  if (state.current >= state.queue.length) {
    state.screen = 'summary';
  }
  render();
}

// ══════════════════════════════════════════════════════
// 🖱️ DRAG & DROP
// ══════════════════════════════════════════════════════
function dragStart(e, idx) {
  state.dragSrc = idx;
  e.target.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
}
function dragOver(e, idx) {
  e.preventDefault();
  e.currentTarget.classList.add('drag-over');
}
function dragLeave(e) {
  e.currentTarget.classList.remove('drag-over');
}
function drop(e, idx) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  if (state.dragSrc === null || state.checked) return;
  const arr = state.answers.order;
  const [moved] = arr.splice(state.dragSrc, 1);
  arr.splice(idx, 0, moved);
  state.dragSrc = null;
  render();
}

// ── Touch drag for mobile ──
let touchIdx = null;
let touchClone = null;
function touchStart(e, idx) {
  if (state.checked) return;
  touchIdx = idx;
  const el = e.currentTarget;
  touchClone = el.cloneNode(true);
  touchClone.style.position = 'fixed';
  touchClone.style.opacity = '0.8';
  touchClone.style.pointerEvents = 'none';
  touchClone.style.zIndex = '1000';
  touchClone.style.width = el.offsetWidth + 'px';
  document.body.appendChild(touchClone);
}
function touchMove(e, idx) {
  if (touchClone) {
    const t = e.touches[0];
    touchClone.style.left = t.clientX - 20 + 'px';
    touchClone.style.top = t.clientY - 20 + 'px';
  }
}
function touchEnd(e, idx) {
  if (touchClone) {
    document.body.removeChild(touchClone);
    touchClone = null;
  }
  if (touchIdx !== null && touchIdx !== idx && !state.checked) {
    const arr = state.answers.order;
    const [moved] = arr.splice(touchIdx, 1);
    arr.splice(idx, 0, moved);
    render();
  }
  touchIdx = null;
}

// ══════════════════════════════════════════════════════
// 🚀 INIT
// ══════════════════════════════════════════════════════
render();
