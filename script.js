(() => {
  // -----------------------------
  // Config / Data
  // -----------------------------
  const STORAGE_KEY = 'liminal-vr-wiki-levels-v2';
  const OWNER_KEY = 'liminal-vr-wiki-owner-v1';
  // Change this passphrase before publishing.
  const OWNER_PASSPHRASE = 'liminal-owner-2026';

  const DEFAULT_LEVELS = [
    {
      id: 'level-0',
      navLabel: 'Level 0 — The Lobby',
      status: 'documented',
      statusDot: 'green',
      kicker: 'Document 01 / Level Entry',
      title: 'Level 0',
      subtitle: 'The Lobby',
      threatPill: 'Low threat',
      threatTone: 'green',
      lead: "The first space most people find themselves in. It is quiet, empty, and strangely familiar. There are no monsters here. That doesn't mean it feels safe.",
      metaThreat: 'Low',
      metaEntities: 'None confirmed',
      metaEnvironment: 'Stable',
      metaExit: 'Present (unmarked)',
      description: [
        "Level 0 resembles a large, empty interior space — the kind of place you might walk through without thinking about it. Rooms and corridors connect in ways that feel almost ordinary. The lighting is flat and constant. There is no weather, no time of day, no visible outside.",
        "The most common report from people who spend time here is not fear, exactly. It's the feeling of being noticed. The rooms are empty, but the silence has a weight to it, like someone stopped talking right before you walked in.",
        "Sound carries in a muted way. Your own footsteps are often the loudest thing in the room. Some testers report a faint electrical hum behind the walls, steady enough to forget until it stops for a moment."
      ],
      conditions: [
        { key: 'Lighting', value: 'Uniform, slightly warm. No dark zones.' },
        { key: 'Sound', value: 'Low ambient hum. Footsteps audible. No voices.' },
        { key: 'Temperature', value: 'Neutral. No discomfort reported.' },
        { key: 'Layout', value: 'Connected rooms and corridors. Non-hostile but disorienting over time.' }
      ],
      hazards: [],
      tips: [
        { title: 'Keep moving.', text: "There is no immediate danger, but standing still for too long tends to make the place feel heavier. Find your bearings and look for a way forward." },
        { title: 'Trust the quiet.', text: "The absence of sound is normal here. If you hear something that isn't you, pay attention — but don't panic. No hostile contact has been confirmed on this level." },
        { title: "Don't expect company.", text: "You are alone in this level. The feeling of being watched has been reported by most visitors, but no entity has ever been observed. Treat it as atmosphere, not a threat." }
      ],
      warningTitle: '',
      warningText: '',
      bg: 'images/level0.jpg'
    },
    {
      id: 'level-1',
      navLabel: 'Level 1 — The Garage',
      status: 'documented',
      statusDot: 'amber',
      kicker: 'Document 02 / Level Entry',
      title: 'Level 1',
      subtitle: 'The Garage',
      threatPill: 'Moderate threat',
      threatTone: 'amber',
      lead: "A concrete parking structure, bigger than it should be. The air is colder here. The lights don't cover everything. Something in the dark pays attention to noise.",
      metaThreat: 'Moderate',
      metaEntities: 'Smilers, [Unconfirmed]',
      metaEnvironment: 'Stable / low visibility',
      metaExit: 'Present (hazardous)',
      description: [
        "Level 1 takes the shape of an underground parking garage. Concrete pillars, painted lines, low ceilings, and long rows that disappear into dim light. Some areas are lit by flickering fixtures. Others are completely dark.",
        "Unlike Level 0, this place is not empty. The entities here do not wander aimlessly — they respond. The garage is manageable if you control your movement and your noise. If you rush, panic, or make a lot of sound, it becomes a very different place.",
        "The general rule for Level 1 is simple: the quieter you are, the longer you last."
      ],
      conditions: [
        { key: 'Lighting', value: 'Uneven. Functional in some areas, absent in others. Dark corners should be treated as occupied.' },
        { key: 'Sound', value: 'Echoes travel far. Footsteps, breathing, and impacts can attract attention.' },
        { key: 'Temperature', value: 'Cool. Damp concrete smell reported.' },
        { key: 'Layout', value: 'Open garage floors with pillars, ramps, and dead-end parking rows.' }
      ],
      hazards: [
        { title: 'Dark zones', text: "Areas without light are the most common place to encounter a Smiler. Do not sprint into darkness. Scan what you can before committing to a path.", tone: 'amber' },
        { title: 'Noise', text: "Running, bumping into objects, or making sudden movements can draw a response. In this level, noise is not just a risk — it is a trigger.", tone: 'amber' },
        { title: 'Panic movement', text: "Most failed runs in Level 1 come from panic. Once you know something is nearby, the instinct is to run. That's usually the worst thing you can do.", tone: 'red' }
      ],
      tips: [
        { title: 'Move slowly.', text: "Walk when you can. Running should be a last resort, not a default. Every loud step gives away your position." },
        { title: 'Watch the dark.', text: "If you see a faint glow or a shape that doesn't belong to the room, stop. Look. Decide. Do not walk toward it to \"check\"." },
        { title: 'If it reacts to you, freeze first.', text: "Smilers respond to movement and noise. If one appears, your first move should be to stop making both. Breathe, assess, then move carefully." }
      ],
      warningTitle: '',
      warningText: '',
      bg: 'images/level1.jpg'
    },
    {
      id: 'level-run',
      navLabel: 'Level RUN',
      status: 'documented',
      statusDot: 'red',
      kicker: 'Document 03 / Level Entry',
      title: 'Level RUN',
      subtitle: 'Red Corridor',
      threatPill: 'Severe threat',
      threatTone: 'red',
      lead: "This is not a level you explore. There is no safe route to memorize and no room to stop. Something is behind you, and the only correct response is to move.",
      metaThreat: 'Severe',
      metaEntities: 'The Pursuer (active)',
      metaEnvironment: 'Hostile / obstacle course',
      metaExit: 'Forward only',
      description: [
        "Level RUN is a narrow, hostile stretch of space built around one purpose: forcing you forward. The path is obstructed. The lighting is harsh and disorienting. Behind you, something moves when you move — and it does not lose interest.",
        "There is no exploration phase here. No lore to collect, no corners to check. The layout is a sequence of obstacles between you and the exit. Every second spent looking back is a second you are not gaining distance.",
        "Testers describe it as the moment the game stops being liminal and starts being honest about what it wants from you."
      ],
      conditions: [
        { key: 'Lighting', value: 'Red-tinted, high contrast. Readable but stressful.' },
        { key: 'Sound', value: 'Loud. Pursuit audio, impacts, your own movement. Hard to isolate details.' },
        { key: 'Layout', value: 'Linear forward path with physical obstacles and choke points.' },
        { key: 'Pace', value: 'Constant. Stopping is not a viable strategy.' }
      ],
      hazards: [],
      tips: [
        { title: "Don't look back.", text: "You already know what's there. Looking back slows you down and breaks your line through obstacles. Keep your eyes on the path." },
        { title: 'Commit to your route.', text: "Hesitation at an obstacle costs more time than picking the slightly worse route. Choose fast, adjust after." },
        { title: 'Expect to fail once.', text: "The first attempt is often how you learn the layout. The goal is to make the second attempt clean." }
      ],
      warningTitle: 'Immediate danger',
      warningText: 'Level RUN is an active pursuit scenario. Hesitation is the main cause of failure. Read this entry before you enter, not during.',
      bg: 'images/level-run.jpg'
    }
  ];

  const ENTITY_STORAGE_KEY = 'liminal-vr-wiki-entities-v1';

  const DEFAULT_ENTITIES = [
    {
      id: 'entity-1',
      number: '01',
      name: 'Smiler',
      status: 'Hostile',
      tone: 'amber',
      found: 'Level 1 — The Garage',
      trigger: 'Sound / movement',
      threat: 'Moderate',
      body: `## Description
Smilers are most often noticed first by what they leave visible: a faint, floating set of teeth in the dark. The rest of the body, if there is one, does not show clearly. They tend to appear in unlit areas of Level 1, especially where sound carries.

They are not constantly aggressive. A Smiler that hasn't noticed you is not an immediate emergency. A Smiler that has noticed you is a different problem.

## Behaviour
Smilers react to noise and movement. Running, fast turns, bumping objects, or loud breathing can all draw a response. When triggered, they move toward the source and become aggressive.

They are less responsive to a player who stays still and quiet. Silence is not a guarantee of safety, but it is the best tool you have.

## How to survive
- Slow down when entering dark areas.
- If you spot one, stop moving and make as little noise as possible.
- Do not run unless you already know your exit path.
- Avoid drawing attention in places with no light and no cover.`
    },
    {
      id: 'entity-2',
      number: '02',
      name: 'The Pursuer',
      status: 'Lethal',
      tone: 'red',
      found: 'Level RUN',
      trigger: 'Always active',
      threat: 'Severe',
      body: `## Description
The entity present in Level RUN is not one you observe or study. It exists to close distance. Field reports are short for a reason: people who spend time documenting it usually don't finish the level.

What is known is enough. It pursues. It is fast. It punishes hesitation.

## Behaviour
The Pursuer is active from the moment the level begins. It does not need to be triggered by sound or line of sight — the chase is already happening. Its speed and pressure are designed to force mistakes at obstacles.

## How to survive
- Run. This is the one level where silence is not the answer.
- Keep your eyes forward and read obstacles early.
- Don't stop to confirm where it is.
- If you fall or hit something, recover immediately and keep moving.`
    },
    {
      id: 'entity-3',
      number: '03',
      name: '[Unconfirmed presence]',
      status: 'Unverified',
      tone: 'muted',
      found: 'Level 1 (reports only)',
      trigger: 'Unknown',
      threat: 'Unknown',
      body: `## Field note
A small number of testers have reported a second presence in Level 1, separate from Smilers. The reports are inconsistent — different sounds, different timing, no clear visual. Nothing has been confirmed.

This entry exists so the reports are not lost. If a pattern emerges, it will be documented properly.`
    }
  ];

  let levels = loadLevels();
  let activeLevelId = levels[0] ? levels[0].id : null;
  let entities = loadEntities();
  let activeEntityId = entities[0] ? entities[0].id : null;
  let isOwner = false;

  // -----------------------------
  // Elements
  // -----------------------------
  const sideNav = document.getElementById('side-nav');
  const statusList = document.getElementById('status-list');
  const panelsRoot = document.getElementById('panels-root');
  const breadcrumbCurrent = document.getElementById('breadcrumb-current');
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('mobile-scrim');
  const ownerBtn = document.getElementById('owner-btn');
  const ownerHint = document.getElementById('owner-hint');
  const modeBadge = document.getElementById('mode-badge');
  const ownerPanel = document.getElementById('owner-panel');
  const panelHint = document.getElementById('panel-hint');
  const entitiesRoot = document.getElementById('entities-root');

  const editorSelect = document.getElementById('editor-select');
  const addLevelBtn = document.getElementById('add-level-btn');
  const saveLevelBtn = document.getElementById('save-level-btn');
  const duplicateLevelBtn = document.getElementById('duplicate-level-btn');
  const deleteLevelBtn = document.getElementById('delete-level-btn');
  const exportBtn = document.getElementById('export-btn');
  const importBtn = document.getElementById('import-btn');
  const importFile = document.getElementById('import-file');

  const f = {
    id: document.getElementById('ed-id'),
    kicker: document.getElementById('ed-kicker'),
    threatTone: document.getElementById('ed-threatTone'),
    title: document.getElementById('ed-title'),
    subtitle: document.getElementById('ed-subtitle'),
    threatPill: document.getElementById('ed-threatPill'),
    bg: document.getElementById('ed-bg'),
    lead: document.getElementById('ed-lead'),
    metaThreat: document.getElementById('ed-metaThreat'),
    metaEntities: document.getElementById('ed-metaEntities'),
    metaEnvironment: document.getElementById('ed-metaEnvironment'),
    metaExit: document.getElementById('ed-metaExit'),
    description: document.getElementById('ed-description'),
    warningTitle: document.getElementById('ed-warningTitle'),
    warningText: document.getElementById('ed-warningText'),
  };

  const conditionsEditor = document.getElementById('conditions-editor');
  const tipsEditor = document.getElementById('tips-editor');
  const hazardsEditor = document.getElementById('hazards-editor');
  const addConditionBtn = document.getElementById('add-condition-btn');
  const addTipBtn = document.getElementById('add-tip-btn');
  const addHazardBtn = document.getElementById('add-hazard-btn');

  // Entity editor
  const entitySelect = document.getElementById('entity-select');
  const addEntityBtn = document.getElementById('add-entity-btn');
  const saveEntityBtn = document.getElementById('save-entity-btn');
  const duplicateEntityBtn = document.getElementById('duplicate-entity-btn');
  const deleteEntityBtn = document.getElementById('delete-entity-btn');
  const entityPanelHint = document.getElementById('entity-panel-hint');
  const en = {
    number: document.getElementById('en-number'),
    name: document.getElementById('en-name'),
    status: document.getElementById('en-status'),
    tone: document.getElementById('en-tone'),
    threat: document.getElementById('en-threat'),
    found: document.getElementById('en-found'),
    trigger: document.getElementById('en-trigger'),
    body: document.getElementById('en-body'),
  };

  // -----------------------------
  // Utilities
  // -----------------------------
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function hasContentLevel(lvl) {
    if (!lvl) return false;
    const hasDesc = Array.isArray(lvl.description) && lvl.description.some(x => String(x).trim());
    const hasLead = String(lvl.lead || '').trim().length > 0;
    const hasTips = Array.isArray(lvl.tips) && lvl.tips.some(t => String(t.title || '').trim() || String(t.text || '').trim());
    return hasDesc || hasLead || hasTips;
  }

  function mergeWithDefaults(stored) {
    if (!Array.isArray(stored) || !stored.length) return clone(DEFAULT_LEVELS);
    return stored.map(item => {
      const def = DEFAULT_LEVELS.find(d => d.id === item.id);
      // If this is a known default level but was saved empty/broken, restore default content.
      if (def && !hasContentLevel(item)) {
        return clone(def);
      }
      // Fill missing fields from default (if same id) without overwriting existing values
      if (def) {
        const merged = { ...clone(def), ...item };
        // keep arrays/strings from item when they exist as proper types
        ['description','conditions','hazards','tips'].forEach(k => {
          if (Array.isArray(item[k])) merged[k] = item[k];
        });
        return merged;
      }
      return item;
    });
  }

  function loadLevels() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_LEVELS);
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return mergeWithDefaults(parsed);
      // support combined export format
      if (parsed && Array.isArray(parsed.levels) && parsed.levels.length) return mergeWithDefaults(parsed.levels);
      return clone(DEFAULT_LEVELS);
    } catch (e) {
      return clone(DEFAULT_LEVELS);
    }
  }
  function persistLevels() { localStorage.setItem(STORAGE_KEY, JSON.stringify(levels)); }

  function loadEntities() {
    try {
      const raw = localStorage.getItem(ENTITY_STORAGE_KEY);
      if (!raw) {
        // also check combined format in levels key
        const raw2 = localStorage.getItem(STORAGE_KEY);
        if (raw2) {
          const parsed2 = JSON.parse(raw2);
          if (parsed2 && Array.isArray(parsed2.entities) && parsed2.entities.length) return clone(parsed2.entities);
        }
        return clone(DEFAULT_ENTITIES);
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
      return clone(DEFAULT_ENTITIES);
    } catch (e) {
      return clone(DEFAULT_ENTITIES);
    }
  }
  function persistEntities() { localStorage.setItem(ENTITY_STORAGE_KEY, JSON.stringify(entities)); }
  function slugify(str) {
    return String(str || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'level';
  }
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function setHint(message, type) {
    if (!ownerHint) return;
    ownerHint.textContent = message || '';
    ownerHint.className = 'owner-hint' + (type ? ' is-' + type : '');
  }
  function setPanelHint(message, type) {
    if (!panelHint) return;
    panelHint.textContent = message || '';
    panelHint.className = 'owner-hint owner-hint--panel' + (type ? ' is-' + type : '');
  }
  function getLevelById(id) { return levels.find(l => l.id === id) || null; }
  function toneClass(tone) {
    if (tone === 'red') return 'pill--red';
    if (tone === 'amber') return 'pill--amber';
    return 'pill--green';
  }
  function metaValueClass(tone, fieldName) {
    if (fieldName === 'metaThreat' && tone === 'red') return ' meta-value--red';
    return '';
  }

  // -----------------------------
  // Rendering
  // -----------------------------
  function renderNav() {
    const navItems = levels.map((lvl, i) => {
      const index = String(i + 1).padStart(2, '0');
      const active = lvl.id === activeLevelId ? ' is-active' : '';
      const label = lvl.navLabel || [lvl.title, lvl.subtitle].filter(Boolean).join(' — ') || lvl.id;
      return `
        <button class="nav-item${active}" data-target="${esc(lvl.id)}" type="button">
          <span class="nav-index">${index}</span>
          <span class="nav-text">${esc(label)}</span>
        </button>`;
    }).join('');

    const entitiesActive = activeLevelId === 'entities' ? ' is-active' : '';
    const entityIndex = String(levels.length + 1).padStart(2, '0');

    sideNav.innerHTML = navItems + `
      <button class="nav-item${entitiesActive}" data-target="entities" type="button">
        <span class="nav-index">${entityIndex}</span>
        <span class="nav-text">Entity Index</span>
      </button>`;

    sideNav.querySelectorAll('[data-target]').forEach(btn => {
      btn.addEventListener('click', () => setActivePanel(btn.dataset.target, { scrollTop: true }));
    });
  }

  function renderStatus() {
    const items = levels.map(lvl => {
      const dot = ['green', 'amber', 'red', 'muted'].includes(lvl.statusDot) ? lvl.statusDot : 'muted';
      const status = lvl.status || 'documented';
      const label = (lvl.navLabel || lvl.title || 'Level').split('—')[0].trim();
      return `<li><span class="dot dot--${dot}"></span>${esc(label)} <span class="status-tag">${esc(status)}</span></li>`;
    });
    items.push(`<li><span class="dot dot--muted"></span>Further levels <span class="status-tag">pending</span></li>`);
    statusList.innerHTML = items.join('');
  }

  function renderPanels() {
    panelsRoot.innerHTML = levels.map((lvl, i) => renderLevelPanel(lvl, i)).join('');
    syncActivePanel();
  }

  function syncActivePanel() {
    Array.from(document.querySelectorAll('.panel[data-level-panel]')).forEach(p => {
      p.classList.toggle('is-active', p.id === activeLevelId);
    });
    const entitiesPanel = document.getElementById('entities');
    if (entitiesPanel) entitiesPanel.classList.toggle('is-active', activeLevelId === 'entities');
  }

  function renderLevelPanel(lvl, index) {
    const tone = lvl.threatTone || 'green';
    const dangerClass = tone === 'red' ? ' panel--danger' : '';
    const overlayClass = tone === 'red' ? ' panel-overlay panel-overlay--danger' : ' panel-overlay';
    const desc = (lvl.description || []).filter(p => String(p).trim() !== '').map(p => `<p>${esc(p)}</p>`).join('\n                ');
    const conditions = (lvl.conditions || []).map(c => `
                <li><span class="detail-key">${esc(c.key || '')}</span><span class="detail-val">${esc(c.value || '')}</span></li>`).join('');
    const hazards = (lvl.hazards || []).filter(h => h && (h.title || h.text));
    const hazardsBlock = hazards.length ? `
            <section class="content-block">
              <h2 class="section-heading">Known hazards</h2>
              <div class="hazard-list">
                ${hazards.map(h => `
                <div class="hazard">
                  <div class="hazard-marker ${h.tone === 'red' ? 'hazard-marker--red' : 'hazard-marker--amber'}"></div>
                  <div class="hazard-body">
                    <p class="hazard-title">${esc(h.title || '')}</p>
                    <p>${esc(h.text || '')}</p>
                  </div>
                </div>`).join('')}
              </div>
            </section>` : '';
    const tips = (lvl.tips || []).map(t => `
                <div class="note${tone === 'red' ? ' note--danger' : ''}">
                  <p class="note-title">${esc(t.title || '')}</p>
                  <p>${esc(t.text || '')}</p>
                </div>`).join('');
    const warning = (lvl.warningTitle || lvl.warningText) ? `
          <div class="warning-banner">
            <div class="warning-icon" aria-hidden="true">!</div>
            <div class="warning-body">
              <p class="warning-title">${esc(lvl.warningTitle || 'Warning')}</p>
              <p>${esc(lvl.warningText || '')}</p>
            </div>
          </div>` : '';
    const bgStyle = lvl.bg ? ` style="--bg-image: url('${String(lvl.bg).replace(/'/g, "%27")}');"` : '';

    return `
      <article class="panel has-bg${dangerClass}" id="${esc(lvl.id)}" data-level-panel="true">
        <div class="panel-bg" aria-hidden="true"${bgStyle}></div>
        <div class="${overlayClass}" aria-hidden="true"></div>
        <div class="panel-inner">
          <div class="panel-header">
            <p class="panel-kicker">${esc(lvl.kicker || `Document ${String(index + 1).padStart(2,'0')} / Level Entry`)}</p>
            <div class="panel-title-row">
              <h1 class="panel-title">${esc(lvl.title || 'Level')} <span class="title-thin">${esc(lvl.subtitle || '')}</span></h1>
              <span class="pill ${toneClass(tone)}">${esc(lvl.threatPill || '')}</span>
            </div>
            <p class="panel-lead">${esc(lvl.lead || '')}</p>
          </div>
          <div class="meta-strip${tone === 'red' ? ' meta-strip--danger' : ''}">
            <div class="meta-item"><p class="meta-label">Threat level</p><p class="meta-value${metaValueClass(tone,'metaThreat')}">${esc(lvl.metaThreat || '')}</p></div>
            <div class="meta-item"><p class="meta-label">Entities</p><p class="meta-value">${esc(lvl.metaEntities || '')}</p></div>
            <div class="meta-item"><p class="meta-label">Environment</p><p class="meta-value">${esc(lvl.metaEnvironment || '')}</p></div>
            <div class="meta-item"><p class="meta-label">Exit</p><p class="meta-value">${esc(lvl.metaExit || '')}</p></div>
          </div>
          ${warning}
          <div class="content-grid content-grid--single">
            <section class="content-block">
              <h2 class="section-heading">Description</h2>
              <div class="desc-block">${desc || '<p></p>'}</div>
            </section>
            <section class="content-block">
              <h2 class="section-heading">Conditions</h2>
              <ul class="detail-list">${conditions || '<li><span class="detail-key">—</span><span class="detail-val">—</span></li>'}</ul>
            </section>
            ${hazardsBlock}
            <section class="content-block">
              <h2 class="section-heading">Tips</h2>
              <div class="note-list">${tips || ''}</div>
            </section>
          </div>
        </div>
      </article>`;
  }

  function formatEntityBody(text) {
    const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');
    let html = '';
    let inList = false;
    const closeList = () => { if (inList) { html += '</ul>'; inList = false; } };
    const flushParagraph = (buf) => {
      const t = buf.join(' ').trim();
      if (t) html += `<p>${esc(t)}</p>`;
    };
    let para = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      if (!trimmed) {
        closeList();
        if (para.length) { flushParagraph(para); para = []; }
        continue;
      }
      if (trimmed.startsWith('## ')) {
        closeList();
        if (para.length) { flushParagraph(para); para = []; }
        html += `<h3 class="entity-subhead">${esc(trimmed.slice(3).trim())}</h3>`;
        continue;
      }
      if (trimmed.startsWith('- ')) {
        if (para.length) { flushParagraph(para); para = []; }
        if (!inList) { html += '<ul class="survival-list">'; inList = true; }
        html += `<li>${esc(trimmed.slice(2).trim())}</li>`;
        continue;
      }
      para.push(trimmed);
    }
    closeList();
    if (para.length) flushParagraph(para);
    return html;
  }

  function renderEntities() {
    if (!entitiesRoot) return;
    entitiesRoot.innerHTML = entities.map((ent, i) => {
      const tone = ent.tone || 'muted';
      const cardTone = tone === 'red' ? ' entity-card--red' : (tone === 'muted' ? ' entity-card--unknown' : '');
      const pill = `<span class="pill ${toneClass(tone)}">${esc(ent.status || '')}</span>`;
      const threatClass = tone === 'red' ? ' meta-value--red' : '';
      return `
            <section class="entity-card${cardTone}">
              <div class="entity-header">
                <div class="entity-header-left">
                  <p class="entity-id">Entity ${esc(ent.number || String(i + 1).padStart(2,'0'))}</p>
                  <h2 class="entity-name">${esc(ent.name || '')}</h2>
                </div>
                <div class="entity-header-right">
                  ${pill}
                </div>
              </div>
              <div class="entity-body">
                <div class="entity-meta">
                  <div class="meta-item">
                    <p class="meta-label">Found in</p>
                    <p class="meta-value">${esc(ent.found || '')}</p>
                  </div>
                  <div class="meta-item">
                    <p class="meta-label">Trigger</p>
                    <p class="meta-value">${esc(ent.trigger || '')}</p>
                  </div>
                  <div class="meta-item">
                    <p class="meta-label">Threat</p>
                    <p class="meta-value${threatClass}">${esc(ent.threat || '')}</p>
                  </div>
                </div>
                <div class="entity-desc">
                  ${formatEntityBody(ent.body || '')}
                </div>
              </div>
            </section>`;
    }).join('');
  }

  function renderAll() {
    renderNav();
    renderStatus();
    renderPanels();
    renderEntities();
    refreshEditorSelect();
    refreshEntitySelect();
    syncBreadcrumb();
  }

  function syncBreadcrumb() {
    if (activeLevelId === 'entities') {
      breadcrumbCurrent.textContent = 'Entity Index';
      return;
    }
    const lvl = getLevelById(activeLevelId);
    breadcrumbCurrent.textContent = lvl ? (lvl.navLabel || [lvl.title, lvl.subtitle].filter(Boolean).join(' — ') || lvl.id) : 'Level';
  }

  function setActivePanel(id, options = {}) {
    const exists = id === 'entities' || getLevelById(id);
    if (!exists) return;
    activeLevelId = id;
    syncActivePanel();
    sideNav.querySelectorAll('[data-target]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.target === id);
      if (btn.dataset.target === id) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    syncBreadcrumb();
    if (options.updateHash !== false) history.replaceState(null, '', '#' + id);
    closeMenu();
    if (options.scrollTop) window.scrollTo({ top: 0, behavior: 'auto' });
    if (isOwner && editorSelect && id !== 'entities' && getLevelById(id)) {
      editorSelect.value = id;
      loadLevelIntoEditor(id);
    }
    if (isOwner && id === 'entities' && entitySelect) {
      const entId = (activeEntityId && entities.find(e => e.id === activeEntityId)) ? activeEntityId : (entities[0] && entities[0].id);
      if (entId) {
        entitySelect.value = entId;
        loadEntityIntoEditor(entId);
      }
    }
  }

  // Mobile menu
  function openMenu() {
    sidebar.classList.add('is-open');
    scrim.classList.add('is-visible');
    menuToggle.setAttribute('aria-expanded', 'true');
  }
  function closeMenu() {
    sidebar.classList.remove('is-open');
    scrim.classList.remove('is-visible');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  // Owner / Editor
  function setOwnerMode(enabled) {
    isOwner = enabled;
    document.body.classList.toggle('is-editing', enabled);
    ownerPanel.hidden = !enabled;
    ownerBtn.textContent = enabled ? 'Lock editor' : 'Owner access';
    ownerBtn.classList.toggle('is-active', enabled);
    ownerBtn.setAttribute('aria-pressed', String(enabled));
    modeBadge.textContent = enabled ? 'OWNER MODE' : 'READ ONLY';
    modeBadge.classList.toggle('is-edit', enabled);
    if (enabled) {
      localStorage.setItem(OWNER_KEY, '1');
      setHint('Editor unlocked on this device.', 'ok');
      refreshEditorSelect();
      refreshEntitySelect();
      const targetId = (activeLevelId && getLevelById(activeLevelId)) ? activeLevelId : (levels[0] && levels[0].id);
      if (targetId) {
        editorSelect.value = targetId;
        loadLevelIntoEditor(targetId);
      } else if (levels[0]) {
        editorSelect.value = levels[0].id;
        loadLevelIntoEditor(levels[0].id);
      }
      const entId = (activeEntityId && entities.find(e => e.id === activeEntityId)) ? activeEntityId : (entities[0] && entities[0].id);
      if (entId) { entitySelect.value = entId; loadEntityIntoEditor(entId); }
    } else {
      localStorage.removeItem(OWNER_KEY);
      setHint('Editor locked.', null);
      setPanelHint('', null);
      if (entityPanelHint) entityPanelHint.textContent = '';
    }
  }

  function handleOwnerToggle() {
    if (isOwner) { setOwnerMode(false); return; }
    const input = window.prompt('Enter owner passphrase:');
    if (input === null) return;
    if (input === OWNER_PASSPHRASE) setOwnerMode(true);
    else setHint('Incorrect passphrase.', 'error');
  }

  function refreshEditorSelect() {
    if (!editorSelect) return;
    const current = editorSelect.value;
    editorSelect.innerHTML = levels.map(l => `<option value="${esc(l.id)}">${esc(l.navLabel || l.title || l.id)}</option>`).join('');
    if (levels.some(l => l.id === current)) editorSelect.value = current;
    else if (levels.some(l => l.id === activeLevelId)) editorSelect.value = activeLevelId;
    else if (levels[0]) editorSelect.value = levels[0].id;
  }

  function refreshEntitySelect() {
    if (!entitySelect) return;
    const current = entitySelect.value;
    entitySelect.innerHTML = entities.map(e => `<option value="${esc(e.id)}">${esc((e.number ? e.number + ' - ' : '') + (e.name || e.id))}</option>`).join('');
    if (entities.some(e => e.id === current)) entitySelect.value = current;
    else if (entities.some(e => e.id === activeEntityId)) entitySelect.value = activeEntityId;
    else if (entities[0]) entitySelect.value = entities[0].id;
  }

  function loadEntityIntoEditor(id) {
    const ent = entities.find(e => e.id === id);
    if (!ent) return;
    en.number.value = ent.number || '';
    en.name.value = ent.name || '';
    en.status.value = ent.status || '';
    en.tone.value = ent.tone || 'muted';
    en.threat.value = ent.threat || '';
    en.found.value = ent.found || '';
    en.trigger.value = ent.trigger || '';
    en.body.value = ent.body || '';
    if (entityPanelHint) {
      entityPanelHint.textContent = `Editing: ${ent.name || ent.id}`;
      entityPanelHint.className = 'owner-hint owner-hint--panel';
    }
  }

  function collectEntityData() {
    return {
      id: (entities.find(e => e.id === entitySelect.value) || {}).id || slugify(en.name.value || 'entity'),
      number: en.number.value.trim(),
      name: en.name.value.trim(),
      status: en.status.value.trim(),
      tone: en.tone.value || 'muted',
      found: en.found.value.trim(),
      trigger: en.trigger.value.trim(),
      threat: en.threat.value.trim(),
      body: en.body.value.replace(/\r\n/g, '\n').trim(),
    };
  }

  function saveCurrentEntity() {
    const selectedId = entitySelect.value;
    const index = entities.findIndex(e => e.id === selectedId);
    if (index === -1) { if (entityPanelHint) entityPanelHint.textContent = 'No entity selected.'; return; }
    const data = collectEntityData();
    data.id = selectedId; // keep stable id
    entities[index] = data;
    persistEntities();
    activeEntityId = data.id;
    renderEntities();
    refreshEntitySelect();
    entitySelect.value = data.id;
    loadEntityIntoEditor(data.id);
    setActivePanel('entities', { scrollTop: false });
    if (entityPanelHint) { entityPanelHint.textContent = 'Entity saved.'; entityPanelHint.className = 'owner-hint owner-hint--panel is-ok'; }
  }

  function addNewEntity() {
    const n = entities.length + 1;
    let id = `entity-${n}`;
    let i = 1;
    while (entities.some(e => e.id === id)) { i++; id = `entity-${n}-${i}`; }
    const ent = {
      id,
      number: String(n).padStart(2, '0'),
      name: 'New Entity',
      status: 'Unknown',
      tone: 'muted',
      found: '',
      trigger: '',
      threat: 'Unknown',
      body: `## Description
Write the entity description here.

## How to survive
- Add a tip.`
    };
    entities.push(ent);
    persistEntities();
    activeEntityId = id;
    renderEntities();
    refreshEntitySelect();
    entitySelect.value = id;
    loadEntityIntoEditor(id);
    setActivePanel('entities', { scrollTop: false });
    if (entityPanelHint) { entityPanelHint.textContent = 'New entity created.'; entityPanelHint.className = 'owner-hint owner-hint--panel is-ok'; }
  }

  function duplicateCurrentEntity() {
    const src = entities.find(e => e.id === entitySelect.value);
    if (!src) return;
    const copy = clone(src);
    let id = src.id + '-copy';
    let n = 2;
    while (entities.some(e => e.id === id)) { id = `${src.id}-copy-${n++}`; }
    copy.id = id;
    copy.name = (src.name || 'Entity') + ' (Copy)';
    entities.push(copy);
    persistEntities();
    activeEntityId = id;
    renderEntities();
    refreshEntitySelect();
    entitySelect.value = id;
    loadEntityIntoEditor(id);
    setActivePanel('entities', { scrollTop: false });
    if (entityPanelHint) { entityPanelHint.textContent = 'Entity duplicated.'; entityPanelHint.className = 'owner-hint owner-hint--panel is-ok'; }
  }

  function deleteCurrentEntity() {
    if (entities.length <= 1) { if (entityPanelHint) entityPanelHint.textContent = 'At least one entity is required.'; return; }
    const selectedId = entitySelect.value;
    const ent = entities.find(e => e.id === selectedId);
    if (!ent) return;
    const ok = window.confirm(`Delete "${ent.name || ent.id}"?`);
    if (!ok) return;
    entities = entities.filter(e => e.id !== selectedId);
    persistEntities();
    activeEntityId = entities[0].id;
    renderEntities();
    refreshEntitySelect();
    entitySelect.value = activeEntityId;
    loadEntityIntoEditor(activeEntityId);
    setActivePanel('entities', { scrollTop: false });
    if (entityPanelHint) { entityPanelHint.textContent = 'Entity deleted.'; entityPanelHint.className = 'owner-hint owner-hint--panel is-ok'; }
  }

  function loadLevelIntoEditor(id) {
    const lvl = getLevelById(id);
    if (!lvl) return;
    f.id.value = lvl.id || '';
    f.kicker.value = lvl.kicker || '';
    f.threatTone.value = lvl.threatTone || 'green';
    f.title.value = lvl.title || '';
    f.subtitle.value = lvl.subtitle || '';
    f.threatPill.value = lvl.threatPill || '';
    f.bg.value = lvl.bg || '';
    f.lead.value = lvl.lead || '';
    f.metaThreat.value = lvl.metaThreat || '';
    f.metaEntities.value = lvl.metaEntities || '';
    f.metaEnvironment.value = lvl.metaEnvironment || '';
    f.metaExit.value = lvl.metaExit || '';
    f.description.value = (lvl.description || []).join('\n\n');
    f.warningTitle.value = lvl.warningTitle || '';
    f.warningText.value = lvl.warningText || '';
    renderConditionRows(lvl.conditions || []);
    renderTipRows(lvl.tips || []);
    renderHazardRows(lvl.hazards || []);
    const composed = [lvl.title, lvl.subtitle].filter(Boolean).join(' — ');
    setPanelHint(`Editing: ${lvl.navLabel || composed || lvl.id}`, null);
  }

  function collectEditorData() {
    const rawId = f.id.value.trim();
    const id = slugify(rawId || f.title.value || 'level');
    const description = f.description.value.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    const conditions = Array.from(conditionsEditor.querySelectorAll('.repeat-row')).map(row => ({
      key: row.querySelector('[data-field="key"]').value.trim(),
      value: row.querySelector('[data-field="value"]').value.trim(),
    })).filter(c => c.key || c.value);
    const tips = Array.from(tipsEditor.querySelectorAll('.repeat-row')).map(row => ({
      title: row.querySelector('[data-field="title"]').value.trim(),
      text: row.querySelector('[data-field="text"]').value.trim(),
    })).filter(t => t.title || t.text);
    const hazards = Array.from(hazardsEditor.querySelectorAll('.repeat-row')).map(row => ({
      title: row.querySelector('[data-field="title"]').value.trim(),
      text: row.querySelector('[data-field="text"]').value.trim(),
      tone: row.querySelector('[data-field="tone"]').value || 'amber',
    })).filter(h => h.title || h.text);
    const threatTone = f.threatTone.value || 'green';
    const title = f.title.value.trim();
    const subtitle = f.subtitle.value.trim();
    const composed = [title, subtitle].filter(Boolean).join(' — ');
    return {
      id,
      navLabel: composed || title || id,
      status: 'documented',
      statusDot: threatTone === 'red' ? 'red' : (threatTone === 'amber' ? 'amber' : 'green'),
      kicker: f.kicker.value.trim(),
      title,
      subtitle,
      threatPill: f.threatPill.value.trim(),
      threatTone,
      lead: f.lead.value.trim(),
      metaThreat: f.metaThreat.value.trim(),
      metaEntities: f.metaEntities.value.trim(),
      metaEnvironment: f.metaEnvironment.value.trim(),
      metaExit: f.metaExit.value.trim(),
      description,
      conditions,
      hazards,
      tips,
      warningTitle: f.warningTitle.value.trim(),
      warningText: f.warningText.value.trim(),
      bg: f.bg.value.trim(),
    };
  }

  function saveCurrentLevel() {
    const selectedId = editorSelect.value;
    const index = levels.findIndex(l => l.id === selectedId);
    if (index === -1) { setPanelHint('No level selected.', 'error'); return; }
    const data = collectEditorData();
    if (!data.id) { setPanelHint('ID is required.', 'error'); return; }
    const conflict = levels.find((l, i) => i !== index && l.id === data.id);
    if (conflict) { setPanelHint('That ID is already used by another level.', 'error'); return; }
    levels[index] = data;
    persistLevels();
    activeLevelId = data.id;
    renderAll();
    editorSelect.value = data.id;
    loadLevelIntoEditor(data.id);
    setActivePanel(data.id, { updateHash: true });
    setPanelHint('Level saved.', 'ok');
  }

  function addNewLevel() {
    const n = levels.length + 1;
    let id = `level-${n}`;
    let i = 1;
    while (levels.some(l => l.id === id)) { i++; id = `level-${n}-${i}`; }
    const lvl = {
      id,
      navLabel: `Level ${n} — New Level`,
      status: 'documented',
      statusDot: 'muted',
      kicker: `Document ${String(n + 1).padStart(2,'0')} / Level Entry`,
      title: `Level ${n}`,
      subtitle: 'New Level',
      threatPill: 'Unknown',
      threatTone: 'green',
      lead: '',
      metaThreat: '',
      metaEntities: '',
      metaEnvironment: '',
      metaExit: '',
      description: [''],
      conditions: [{ key: 'Lighting', value: '' }, { key: 'Sound', value: '' }],
      hazards: [],
      tips: [{ title: '', text: '' }],
      warningTitle: '',
      warningText: '',
      bg: 'images/level0.jpg'
    };
    levels.push(lvl);
    persistLevels();
    renderAll();
    editorSelect.value = id;
    loadLevelIntoEditor(id);
    setActivePanel(id, { scrollTop: true });
    setPanelHint('New level created. Edit it and click Save level.', 'ok');
  }

  function duplicateCurrentLevel() {
    const src = getLevelById(editorSelect.value);
    if (!src) return;
    const copy = clone(src);
    let id = src.id + '-copy';
    let n = 2;
    while (levels.some(l => l.id === id)) { id = `${src.id}-copy-${n++}`; }
    copy.id = id;
    copy.navLabel = (src.navLabel || src.title) + ' (Copy)';
    copy.title = (src.title || 'Level') + ' Copy';
    levels.push(copy);
    persistLevels();
    renderAll();
    editorSelect.value = id;
    loadLevelIntoEditor(id);
    setActivePanel(id, { scrollTop: true });
    setPanelHint('Level duplicated.', 'ok');
  }

  function deleteCurrentLevel() {
    if (levels.length <= 1) { setPanelHint('At least one level is required.', 'error'); return; }
    const selectedId = editorSelect.value;
    const lvl = getLevelById(selectedId);
    if (!lvl) return;
    const ok = window.confirm(`Delete "${lvl.navLabel || lvl.title || lvl.id}"? This cannot be undone.`);
    if (!ok) return;
    levels = levels.filter(l => l.id !== selectedId);
    persistLevels();
    activeLevelId = levels[0].id;
    renderAll();
    editorSelect.value = activeLevelId;
    loadLevelIntoEditor(activeLevelId);
    setActivePanel(activeLevelId, { updateHash: true });
    setPanelHint('Level deleted.', 'ok');
  }

  // Repeaters
  function makeRemoveBtn() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--small btn--danger';
    btn.textContent = 'Remove';
    btn.addEventListener('click', () => btn.closest('.repeat-row').remove());
    return btn;
  }
  function renderConditionRows(items) {
    conditionsEditor.innerHTML = '';
    (items.length ? items : [{ key: '', value: '' }]).forEach(item => {
      const row = document.createElement('div');
      row.className = 'repeat-row repeat-row--condition';
      row.innerHTML = `
        <input class="editor-input" data-field="key" type="text" placeholder="Label (e.g. Lighting)" value="${esc(item.key || '')}">
        <input class="editor-input" data-field="value" type="text" placeholder="Value" value="${esc(item.value || '')}">
      `;
      row.appendChild(makeRemoveBtn());
      conditionsEditor.appendChild(row);
    });
  }
  function renderTipRows(items) {
    tipsEditor.innerHTML = '';
    (items.length ? items : [{ title: '', text: '' }]).forEach(item => {
      const row = document.createElement('div');
      row.className = 'repeat-row repeat-row--tip';
      row.innerHTML = `
        <input class="editor-input" data-field="title" type="text" placeholder="Tip title" value="${esc(item.title || '')}">
        <textarea class="editor-input editor-textarea editor-textarea--small" data-field="text" rows="2" placeholder="Tip text">${esc(item.text || '')}</textarea>
      `;
      row.appendChild(makeRemoveBtn());
      tipsEditor.appendChild(row);
    });
  }
  function renderHazardRows(items) {
    hazardsEditor.innerHTML = '';
    (items || []).forEach(item => {
      const row = document.createElement('div');
      row.className = 'repeat-row repeat-row--hazard';
      row.innerHTML = `
        <input class="editor-input" data-field="title" type="text" placeholder="Hazard title" value="${esc(item.title || '')}">
        <input class="editor-input" data-field="text" type="text" placeholder="Hazard description" value="${esc(item.text || '')}">
        <select class="editor-input" data-field="tone">
          <option value="amber"${item.tone === 'amber' ? ' selected' : ''}>Amber</option>
          <option value="red"${item.tone === 'red' ? ' selected' : ''}>Red</option>
        </select>
      `;
      row.appendChild(makeRemoveBtn());
      hazardsEditor.appendChild(row);
    });
  }
  function collectCurrentRepeater(container, fields) {
    return Array.from(container.querySelectorAll('.repeat-row')).map(row => {
      const obj = {};
      fields.forEach(name => { const el = row.querySelector(`[data-field="${name}"]`); obj[name] = el ? el.value : ''; });
      return obj;
    });
  }
  function addConditionRow() { renderConditionRows([...collectCurrentRepeater(conditionsEditor, ['key','value']), { key: '', value: '' }]); }
  function addTipRow() { renderTipRows([...collectCurrentRepeater(tipsEditor, ['title','text']), { title: '', text: '' }]); }
  function addHazardRow() { renderHazardRows([...collectCurrentRepeater(hazardsEditor, ['title','text','tone']), { title: '', text: '', tone: 'amber' }]); }

  // Export / Import
  function exportLevels() {
    const payload = { version: 2, levels, entities };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'liminal-vr-wiki-data.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setPanelHint('Exported JSON file (levels + entities).', 'ok');
  }

  function normalizeImportedLevels(arr) {
    return arr.map((l, i) => ({
      id: slugify(l.id || l.title || `level-${i+1}`),
      navLabel: String(l.navLabel || l.title || `Level ${i+1}`),
      status: String(l.status || 'documented'),
      statusDot: String(l.statusDot || (l.threatTone === 'red' ? 'red' : l.threatTone === 'amber' ? 'amber' : 'green')),
      kicker: String(l.kicker || ''),
      title: String(l.title || ''),
      subtitle: String(l.subtitle || ''),
      threatPill: String(l.threatPill || ''),
      threatTone: ['green','amber','red'].includes(l.threatTone) ? l.threatTone : 'green',
      lead: String(l.lead || ''),
      metaThreat: String(l.metaThreat || ''),
      metaEntities: String(l.metaEntities || ''),
      metaEnvironment: String(l.metaEnvironment || ''),
      metaExit: String(l.metaExit || ''),
      description: Array.isArray(l.description) ? l.description.map(String) : [String(l.description || '')].filter(Boolean),
      conditions: Array.isArray(l.conditions) ? l.conditions.map(c => ({ key: String(c.key||''), value: String(c.value||'') })) : [],
      hazards: Array.isArray(l.hazards) ? l.hazards.map(h => ({ title: String(h.title||''), text: String(h.text||''), tone: h.tone === 'red' ? 'red' : 'amber' })) : [],
      tips: Array.isArray(l.tips) ? l.tips.map(t => ({ title: String(t.title||''), text: String(t.text||'') })) : [],
      warningTitle: String(l.warningTitle || ''),
      warningText: String(l.warningText || ''),
      bg: String(l.bg || '')
    }));
  }

  function normalizeImportedEntities(arr) {
    return arr.map((e, i) => ({
      id: slugify(e.id || e.name || `entity-${i+1}`),
      number: String(e.number || String(i + 1).padStart(2, '0')),
      name: String(e.name || ''),
      status: String(e.status || ''),
      tone: ['green','amber','red','muted'].includes(e.tone) ? e.tone : 'muted',
      found: String(e.found || ''),
      trigger: String(e.trigger || ''),
      threat: String(e.threat || ''),
      body: String(e.body || '')
    }));
  }

  function importLevels(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        let importedLevels = null;
        let importedEntities = null;
        if (Array.isArray(parsed) && parsed.length) {
          importedLevels = parsed;
        } else if (parsed && typeof parsed === 'object') {
          if (Array.isArray(parsed.levels)) importedLevels = parsed.levels;
          if (Array.isArray(parsed.entities)) importedEntities = parsed.entities;
        }
        if (!importedLevels && !importedEntities) throw new Error('Invalid format');
        if (importedLevels && importedLevels.length) {
          levels = normalizeImportedLevels(importedLevels);
          persistLevels();
          activeLevelId = levels[0].id;
        }
        if (importedEntities && importedEntities.length) {
          entities = normalizeImportedEntities(importedEntities);
          persistEntities();
          activeEntityId = entities[0].id;
        }
        renderAll();
        setActivePanel(activeLevelId || (levels[0] && levels[0].id) || 'entities', { updateHash: true });
        if (levels[0]) loadLevelIntoEditor(editorSelect.value || levels[0].id);
        if (entities[0]) loadEntityIntoEditor(entitySelect.value || entities[0].id);
        setPanelHint('Import successful.', 'ok');
      } catch (err) {
        setPanelHint('Import failed: invalid JSON file.', 'error');
      }
    };
    reader.readAsText(file);
  }

  // (no-op: sidebar label is derived from title/subtitle on save)

  // Events
  if (menuToggle) menuToggle.addEventListener('click', () => { sidebar.classList.contains('is-open') ? closeMenu() : openMenu(); });
  if (scrim) scrim.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  if (ownerBtn) ownerBtn.addEventListener('click', handleOwnerToggle);
  if (editorSelect) editorSelect.addEventListener('change', () => { const id = editorSelect.value; loadLevelIntoEditor(id); setActivePanel(id, { scrollTop: false }); });
  if (saveLevelBtn) saveLevelBtn.addEventListener('click', saveCurrentLevel);
  if (addLevelBtn) addLevelBtn.addEventListener('click', addNewLevel);
  if (duplicateLevelBtn) duplicateLevelBtn.addEventListener('click', duplicateCurrentLevel);
  if (deleteLevelBtn) deleteLevelBtn.addEventListener('click', deleteCurrentLevel);
  if (addConditionBtn) addConditionBtn.addEventListener('click', addConditionRow);
  if (addTipBtn) addTipBtn.addEventListener('click', addTipRow);
  if (addHazardBtn) addHazardBtn.addEventListener('click', addHazardRow);
  if (exportBtn) exportBtn.addEventListener('click', exportLevels);
  if (importBtn) importBtn.addEventListener('click', () => importFile.click());
  if (importFile) importFile.addEventListener('change', (e) => { const file = e.target.files && e.target.files[0]; importLevels(file); importFile.value = ''; });

  // Entity editor events
  if (entitySelect) entitySelect.addEventListener('change', () => { const id = entitySelect.value; loadEntityIntoEditor(id); activeEntityId = id; setActivePanel('entities', { scrollTop: false }); });
  if (saveEntityBtn) saveEntityBtn.addEventListener('click', saveCurrentEntity);
  if (addEntityBtn) addEntityBtn.addEventListener('click', addNewEntity);
  if (duplicateEntityBtn) duplicateEntityBtn.addEventListener('click', duplicateCurrentEntity);
  if (deleteEntityBtn) deleteEntityBtn.addEventListener('click', deleteCurrentEntity);

  // Init
  function handleHash() {
    const hash = window.location.hash.replace('#', '').trim();
    if (hash === 'entities') { setActivePanel('entities', { updateHash: false }); return; }
    if (hash && getLevelById(hash)) { setActivePanel(hash, { updateHash: false }); return; }
    setActivePanel(levels[0] ? levels[0].id : 'entities', { updateHash: false });
  }

  renderAll();
  setOwnerMode(localStorage.getItem(OWNER_KEY) === '1');
  window.addEventListener('hashchange', handleHash);
  handleHash();
})();