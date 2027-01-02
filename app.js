(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));

  const poses = Array.isArray(window.MANAWA_POSES) ? window.MANAWA_POSES : [];
  const poseById = new Map(poses.map(pose => [pose.id, pose]));
  const templates = Array.isArray(window.MANAWA_SEQUENCES) ? window.MANAWA_SEQUENCES : [];
  const catalogue = window.MANAWA_PRACTICES || {};

  const storageKey = 'manawa-state';
  const durations = [5, 10, 15, 20, 30, 45, 60];
  const feelings = ['grounded', 'energised', 'stiff', 'tender', 'unsettled', 'sleepy'];
  const intensities = ['gentle', 'steady'];
  const themeColours = Object.freeze({original:'#F3EFE6',contemporary:'#f6f7f5','soft-yoga':'#fbf5f0','earth-soul':'#f1e8d9','midnight-ritual':'#24232a','coastal-calm':'#f2f6f3'});
  const themes = Object.keys(themeColours);
  const defaults = {
    feeling: 'grounded',
    duration: 15,
    intensity: 'steady',
    props: ['mat'],
    voice: false,
    guided: false,
    reduceMotion: false,
    showRitual: true,
    theme: 'original',
    favourites: [],
    excluded: [],
    history: [],
    savedPractices: [],
    feedback: []
  };

  function validStep(step) {
    return step && typeof step.id === 'string' &&
      typeof step.cue === 'string' &&
      Number.isInteger(step.seconds) && step.seconds > 0 &&
      (step.props == null ||
        (Array.isArray(step.props) && step.props.every(prop => typeof prop === 'string')));
  }

  function normaliseState(data) {
    const input = data && typeof data === 'object' && !Array.isArray(data) ? data : {};
    const next = { ...defaults, ...input };
    for (const key of ['props', 'favourites', 'excluded', 'history', 'savedPractices', 'feedback']) {
      if (!Array.isArray(next[key])) next[key] = [...defaults[key]];
    }
    next.history = next.history.filter(item =>
      item && Array.isArray(item.poses) && Number.isFinite(Date.parse(item.date))
    ).slice(0, 50);
    next.savedPractices = next.savedPractices.filter(item =>
      item && typeof item.title === 'string' &&
      Array.isArray(item.steps) && item.steps.length && item.steps.every(validStep)
    );
    next.duration = durations.includes(Number(next.duration)) ? Number(next.duration) : 15;
    next.intensity = intensities.includes(next.intensity) ? next.intensity : 'steady';
    next.feeling = feelings.includes(next.feeling) ? next.feeling : 'grounded';
    next.guided = next.guided === true;
    next.theme = themes.includes(next.theme) ? next.theme : 'original';
    return next;
  }

  function loadState() {
    try {
      return normaliseState(JSON.parse(localStorage.getItem(storageKey) || '{}'));
    } catch {
      return normaliseState({});
    }
  }

  let state = loadState();
  let screen = 'today';
  let activeFilter = 'all';
  let savedTab = 'favourites';
  let mode = 'dynamic';
  let selectedCurated = null;
  let playing = null;
  let playerIndex = 0;
  let practiceIntention = '';
  let toastId = null;
  let timerId = null;
  let leftMs = 0;
  let lastTick = 0;
  let paused = false;
  let voiceRun = 0;
  let narrating = false;
  let closing = false;
  let reminderPlayed = false;
  let missingAudioNotice = false;
  const voicePlayer = $('#practice-welcome-audio');
  let practiceWakeLock = null;
  let wakeRequest = 0;
  let wakePending = false;

  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastId);
    toastId = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      return true;
    } catch {
      toast('Changes could not be saved on this device.');
      return false;
    }
  }

  function html(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function showScreen(name) {
    screen = name;
    $$('.screen').forEach(el => el.classList.toggle('active', el.id === `${name}-screen`));
    $$('.nav-item').forEach(button => {
      const active = button.dataset.screen === name;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    $('#app').focus({ preventScroll: true });
    if (name === 'library') renderLibrary();
    if (name === 'saved') renderSaved();
  }

  $$('.nav-item').forEach(button => {
    button.onclick = () => showScreen(button.dataset.screen);
  });

  // Pose library, favourites and exclusions.
  const measuredArtFits = new Map();
  const artPercent = value => (100 * value).toFixed(5) + '%';

  function artFitStyle(bounds) {
    const [left, top, width, height, originalWidth] = bounds;
    return `--pose-ratio:${(width/height).toFixed(6)};--pose-image-width:${artPercent(originalWidth/width)};--pose-image-left:${artPercent(-left/width)};--pose-image-top:${artPercent(-top/height)}`;
  }

  function art(pose) {
    if (!pose || !pose.illustration) return '<div class="pose-art-empty" aria-hidden="true">MANAWA</div>';
    const bounds = measuredArtFits.get(pose.illustration) || window.MANAWA_ART_BOUNDS?.[pose.id] || [0,0,768,768,768,768];
    const img = `<img src="${html(pose.illustration)}" alt="${html(pose.alt || pose.name)}" loading="lazy">`;
    return `<span class="pose-art-fit" data-pose-id="${html(pose.id)}" data-art-path="${html(pose.illustration)}" style="${artFitStyle(bounds)}">${img}</span>`;
  }

  // Verify the fit when an illustration loads. This also handles replacement
  // PNGs or newly added illustrations without requiring a new manual crop.
  // A small alpha sample is sufficient; measured source bounds remain the
  // precise default and are used when a replacement has not changed its shape.
  document.addEventListener('load', event => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement)) return;
    const frame = img.parentElement;
    if (!frame?.classList.contains('pose-art-fit') || !img.naturalWidth || !img.naturalHeight) return;
    const path = frame.dataset.artPath;
    let bounds = measuredArtFits.get(path);
    if (!bounds) {
      const source = window.MANAWA_ART_BOUNDS?.[frame.dataset.poseId];
      try {
        const iw = img.naturalWidth, ih = img.naturalHeight;
        const scale = Math.min(1,128/Math.max(iw,ih));
        const w = Math.max(1,Math.round(iw*scale)), h = Math.max(1,Math.round(ih*scale));
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d',{willReadFrequently:true});
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.drawImage(img,0,0,w,h);
        const rgba = ctx.getImageData(0,0,w,h).data;
        let l=w, t=h, r=0, b=0;
        for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
          if(rgba[(y*w+x)*4+3]>=32) { l=Math.min(l,x); t=Math.min(t,y); r=Math.max(r,x+1); b=Math.max(b,y+1); }
        }
        if (r>l && b>t) {
          const pad = 12 + Math.ceil(Math.max(iw/w,ih/h));
          const x0 = Math.max(0,Math.floor(l*iw/w)-pad), y0 = Math.max(0,Math.floor(t*ih/h)-pad);
          const x1 = Math.min(iw,Math.ceil(r*iw/w)+pad), y1 = Math.min(ih,Math.ceil(b*ih/h)+pad);
          const sampled = [x0,y0,x1-x0,y1-y0,iw,ih];
          const sameSource = source && source[4]===iw && source[5]===ih &&
            source.slice(0,4).every((value,index)=>Math.abs(value-sampled[index])<=2*pad) &&
            l*iw/w>=source[0] && t*ih/h>=source[1] && r*iw/w<=source[0]+source[2] && b*ih/h<=source[1]+source[3];
          bounds = sameSource ? source : sampled;
        } else bounds = [0,0,iw,ih,iw,ih];
      } catch (_) {
        // If pixels cannot be inspected, display the full image without cropping.
        bounds = source && source[4]===img.naturalWidth && source[5]===img.naturalHeight
          ? source : [0,0,img.naturalWidth,img.naturalHeight,img.naturalWidth,img.naturalHeight];
      }
      measuredArtFits.set(path,bounds);
    }
    frame.setAttribute('style',artFitStyle(bounds));
  }, true);

  function drawPoseList(box, list, empty) {
    box.innerHTML = list.length ? list.map((pose, index) => {
      const favourite = state.favourites.includes(pose.id);
      return `<article class="pose-item pose-card" tabindex="0" data-index="${index}" aria-label="Open ${html(pose.name)}">
        <div class="pose-thumb">${art(pose)}</div>
        <div class="pose-card-copy">
          <h3>${html(pose.name)}</h3>
          <p class="pose-alt">${html(pose.sanskritName || pose.alternateName || pose.categoryLabel)}</p>
          <p>${html(pose.categoryLabel)} · ${html(pose.summary)}</p>
        </div>
        <button type="button" class="small-icon" data-favourite aria-pressed="${favourite}" aria-label="Favourite ${html(pose.name)}">${favourite ? '♥' : '♡'}</button>
      </article>`;
    }).join('') : `<p class="empty-state">${html(empty)}</p>`;

    const ids = list.map(pose => pose.id);
    box.querySelectorAll('[data-index]').forEach(card => {
      const index = Number(card.dataset.index);
      card.onclick = event => {
        if (!event.target.closest('[data-favourite]')) openPose(ids, index);
      };
      card.onkeydown = event => {
        if (event.target === card && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          openPose(ids, index);
        }
      };
      card.querySelector('[data-favourite]').onclick = () => toggleFavourite(ids[index]);
    });
  }

  function renderLibrary() {
    const query = $('#pose-search').value.trim().toLowerCase();
    const list = poses.filter(pose =>
      !pose.archived && (activeFilter === 'all' || pose.category === activeFilter) &&
      [pose.name, pose.summary, pose.categoryLabel, pose.sanskritName, pose.alternateName]
        .join(' ').toLowerCase().includes(query)
    );
    drawPoseList($('#pose-list'), list, poses.length
      ? 'No poses found. Try another search.'
      : 'No poses loaded. Check that data/poses.js loads before app.js.');
  }

  function toggleFavourite(id) {
    const wasSaved = state.favourites.includes(id);
    state.favourites = wasSaved
      ? state.favourites.filter(value => value !== id)
      : [...state.favourites, id];
    if (screen === 'library') renderLibrary();
    if (screen === 'saved') renderSaved();
    if (save()) toast(wasSaved ? 'Removed from favourites' : 'Added to favourites');
  }

  function openPose(ids, index) {
    const pose = poseById.get(ids[index]);
    if (!pose) return;

    const saved = state.favourites.includes(pose.id);
    const excluded = state.excluded.includes(pose.id);
    const props = pose.propOptions?.join(', ') || pose.prop;
    const standardSafety =
      'Come out of the pose if you feel sharp pain, numbness, dizziness or unusual discomfort. Adapt or skip the pose when it does not suit your body.';
    const safety = pose.safety?.trim();
    const specificSafety = safety && safety !== standardSafety;

    const groups = [
      ['Alignment & breathing', [
        ['Alignment', pose.alignment],
        ['Breathing', pose.breathing]
      ]],
      ['Options & props', [
        ['Make it your own', pose.modification || pose.accessibleVariation],
        ['Prop options', props]
      ]],
      ['More about this pose', [
        ['Benefits', pose.benefits],
        ['Suggested hold', pose.recommendedHold],
        ['Coming out of the pose', pose.entryExit],
        ['Safety & comfort', specificSafety ? '' : safety]
      ]]
    ];

    const guidanceRows = groups.map(([title, entries]) => {
      const items = entries.filter(([, text]) => text);
      if (!items.length) return '';
      return `<details class="pose-detail-row">
        <summary>${html(title)}</summary>
        <div class="pose-detail-row-content">
          ${items.map(([label, text]) =>
            `<p><strong>${html(label)}</strong><br>${html(text)}</p>`
          ).join('')}
        </div>
      </details>`;
    }).join('');

    const safetyMarkup = specificSafety
      ? `<p class="pose-safety"><strong>Take care:</strong> ${html(safety)}</p>` : '';

    $('#pose-detail').innerHTML = `
      <p class="eyebrow">${html(pose.categoryLabel)}</p>
      <h2>${html(pose.name)}</h2>
      ${pose.sanskritName ? `<p class="sanskrit-name">
        ${html(pose.sanskritName)}
        ${pose.sanskritPronunciation ? `<span>${html(pose.sanskritPronunciation)}</span>` : ''}
      </p>` : ''}
      ${pose.alternateName ? `<p class="alternate-name">Also known as: ${html(pose.alternateName)}</p>` : ''}
      <div class="detail-actions">
        <button type="button" class="secondary-btn" id="detail-fav" aria-pressed="${saved}">${saved ? '♥ Saved' : '♡ Save'}</button>
        <button type="button" class="secondary-btn" id="detail-exclude">${excluded ? 'Restore pose' : 'Exclude'}</button>
      </div>
      <div class="pose-art">${art(pose)}</div>
      ${pose.steps || pose.summary ? `<section class="pose-quick-guide">
        <h3>How to practise</h3>
        <p>${html(pose.steps || pose.summary)}</p>
        ${safetyMarkup}
      </section>` : safetyMarkup}
      <div class="pose-detail-rows">${guidanceRows}</div>
      <div class="pose-browse-controls">
        <button type="button" class="secondary-btn" id="pose-prev" ${index === 0 ? 'disabled' : ''}>← Previous pose</button>
        <span>${index + 1} / ${ids.length}</span>
        <button type="button" class="secondary-btn" id="pose-next" ${index === ids.length - 1 ? 'disabled' : ''}>Next pose →</button>
      </div>`;

    const dialog = $('#pose-dialog');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;

    $('#detail-fav').onclick = () => {
      toggleFavourite(pose.id);
      openPose(ids, index);
      $('#detail-fav').focus({ preventScroll: true });
    };
    $('#detail-exclude').onclick = () => {
      state.excluded = excluded
        ? state.excluded.filter(id => id !== pose.id)
        : [...state.excluded, pose.id];
      refreshPreview();
      if (screen === 'saved') renderSaved();
      openPose(ids, index);
      $('#detail-exclude').focus({ preventScroll: true });
      if (save()) toast(excluded ? 'Pose restored' : 'Pose excluded from future practices');
    };
    $('#pose-prev').onclick = () => openPose(ids, index - 1);
    $('#pose-next').onclick = () => openPose(ids, index + 1);
  }

  $('#pose-search').oninput = renderLibrary;
  $$('.filter[data-filter]').forEach(button => {
    button.onclick = () => {
      activeFilter = button.dataset.filter;
      $$('.filter[data-filter]').forEach(item => item.classList.toggle('active', item === button));
      renderLibrary();
    };
  });

  const sum = steps => steps.reduce((total, step) => total + step.seconds, 0);
  const phase = (steps, name) => steps.map(step => ({ ...step, phase: name }));
  const cue = (id, seconds, text, props = []) => ({ id, seconds, cue: text, props });
  const both = (id, seconds, text, props = []) =>
    ['right', 'left'].map(side => cue(id, seconds, text(side), props));

  function cueTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    if (!minutes) return `${remainder} sec`;
    return remainder ? `${minutes} min ${remainder} sec` : `${minutes} min`;
  }

  function validationError(steps) {
    if (!Array.isArray(steps) || !steps.length || !steps.every(validStep)) {
      return 'This practice contains a step the app can’t play.';
    }
    const missing = steps.find(step => !poseById.has(step.id));
    if (missing) return `Missing pose in the library: ${missing.id}.`;

    const excluded = steps.find(step => state.excluded.includes(step.id));
    if (excluded) return `This sequence includes ${poseById.get(excluded.id).name}, which you’ve excluded.`;

    const required = [...new Set(steps.flatMap(step => step.props || []))];
    const missingProps = required.filter(prop => !state.props.includes(prop));
    return missingProps.length
      ? `This sequence needs: ${missingProps.join(', ')}. Select them under Available props if you have them.`
      : null;
  }

  // Saved sequences are separate from completed sessions.
  function savePractice(plan) {
    const previous = state.savedPractices;
    const snapshot = {
      id: plan.id,
      templateId: plan.templateId || null,
      title: plan.title,
      steps: plan.steps.map(step => ({
        id: step.id,
        title: step.title || '',
        phase: step.phase || '',
        seconds: step.seconds,
        cue: step.cue,
        props: [...(step.props || [])],
        ...(step.side === 'right' || step.side === 'left' ? {side:step.side} : {}),
        ...(step.flowBlock && ['start','switch','continue'].includes(step.flowEdge)
          ? {flowBlock:step.flowBlock,flowEdge:step.flowEdge} : {})
      }))
    };

    const signature = JSON.stringify(snapshot);
    if (previous.some(item => JSON.stringify(item) === signature)) {
      toast('This practice is already saved.');
      return;
    }
    state.savedPractices = [snapshot, ...previous];
    if (save()) toast('Saved for next time.');
    else state.savedPractices = previous;
  }

  function renderReplayablePractices(box) {
    box.innerHTML = state.savedPractices.length
      ? state.savedPractices.map((item, index) => `<article class="pose-item">
          <div class="pose-thumb" aria-hidden="true">◌</div>
          <div><h3>${html(item.title)}</h3>
            <p>${cueTime(sum(item.steps))} · ${item.steps.length} steps</p>
          </div>
          <div class="item-actions">
            <button type="button" class="secondary-btn" data-replay="${index}">Practise again</button>
            <button type="button" class="text-btn" data-remove-practice="${index}">Remove</button>
          </div>
        </article>`).join('')
      : '<p class="empty-state">Practices you save from the preview will appear here.</p>';

    box.querySelectorAll('[data-replay]').forEach(button => {
      button.onclick = () => {
        const item = state.savedPractices[Number(button.dataset.replay)];
        if (item) startPlayer({ ...item, seconds: sum(item.steps) });
      };
    });
    box.querySelectorAll('[data-remove-practice]').forEach(button => {
      button.onclick = () => {
        const previous = state.savedPractices;
        const index = Number(button.dataset.removePractice);
        state.savedPractices = previous.filter((_, i) => i !== index);
        if (save()) renderSaved();
        else state.savedPractices = previous;
      };
    });
  }

  function renderSaved() {
    const box = $('#saved-list');
    if (savedTab === 'practices') {
      renderReplayablePractices(box);
      return;
    }
    if (savedTab === 'history') {
      box.innerHTML = state.history.length
        ? state.history.map((item, index) => {
            const steps = item.practice?.steps;
            const canSave = Array.isArray(steps) &&
              steps.length > 0 && steps.every(validStep);

            return `<article class="pose-item">
              <div class="pose-thumb" aria-hidden="true">◌</div>
              <div>
                <h3>${html(item.title || 'Practice completed')}</h3>
                <p>${new Date(item.date).toLocaleDateString('en-NZ')} · ${html(item.minutes)} planned min · ${item.poses.length} steps</p>
              </div>
              ${canSave ? `<div class="item-actions">
                <button type="button" class="secondary-btn" data-save-history="${index}">Save for later</button>
              </div>` : ''}
            </article>`;
          }).join('')
        : '<p class="empty-state">Your completed practices will appear here.</p>';

      box.querySelectorAll('[data-save-history]').forEach(button => {
        button.onclick = () => {
          const item = state.history[Number(button.dataset.saveHistory)];
          if (item?.practice) savePractice(item.practice);
        };
      });
      return;
    }

    const ids = savedTab === 'excluded' ? state.excluded : state.favourites;
    drawPoseList(box, ids.map(id => poseById.get(id)).filter(Boolean),
      savedTab === 'excluded' ? 'You haven’t excluded any poses.' : 'Save poses you love and they’ll live here.');
  }

  function selectSavedTab(tab) {
    savedTab = tab;
    $$('.filter[data-saved]').forEach(button =>
      button.classList.toggle('active', button.dataset.saved === tab)
    );
    renderSaved();
  }

  $$('.filter[data-saved]').forEach(button => {
    button.onclick = () => selectSavedTab(button.dataset.saved);
  });

  // Practice previews and ready-made sequences.
  function scrollToResult() {
    $('#practice-result').scrollIntoView({
      behavior: state.reduceMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  function clearPreview() {
    const box = $('#practice-result');
    box.hidden = true;
    box.replaceChildren();
  }

  function showError(message, scroll = true) {
    clearPreview();
    const box = $('#practice-result');
    const paragraph = document.createElement('p');
    paragraph.textContent = message;
    box.append(paragraph);
    box.hidden = false;
    if (scroll) scrollToResult();
  }

  function showPlan(plan, scroll = true) {
    const box = $('#practice-result');
    const difference = plan.budget - plan.seconds;
    const timingNote = difference < 0
      ? '<p><strong>The shortest complete version is longer than the time you selected.</strong></p>'
      : difference >= 60
        ? `<p>This sequence is ${cueTime(difference)} shorter than the time you selected.</p>`
        : '';

    box.innerHTML = `
      <p class="eyebrow">${html(plan.label)}</p>
      <h3>${html(plan.title)}</h3>
      <p>${html(plan.description)}</p>
      <p><strong>${cueTime(plan.seconds)}</strong> at the suggested pace · ${plan.steps.length} steps</p>
      ${timingNote}
      <p>Choose Self-paced or Guided in the player. Spoken setup guidance adds time to the suggested practice duration. Final rest always waits for Finish.</p>
      <details class="sequence-details">
        <summary>View the full sequence <span>${plan.steps.length} steps</span></summary>
        <ol class="sequence-asana-list">${plan.steps.map(step => `
          <li>
            <div class="sequence-step-head">
              <strong>${html(step.title || poseById.get(step.id).name)}</strong>
              <span class="sequence-step-time">${cueTime(step.seconds)}</span>
            </div>
            <small class="sequence-step-phase">${html(step.phase)}</small>
            <p>${html(step.cue)}</p>
          </li>`).join('')}
        </ol>
      </details>
      <div class="result-actions">
        <button type="button" class="primary-btn" id="start-generated">Start practice ↗</button>
      </div>`;

    box.hidden = false;
    $('#start-generated').onclick = () => startPlayer(plan);
    if (scroll) scrollToResult();
  }

  function setMode(nextMode) {
    mode = nextMode;
    selectedCurated = null;
    $$('[data-practice-mode]').forEach(button => {
      const active = button.dataset.practiceMode === mode;
      button.classList.toggle('selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $('#curated-practice-list').hidden = mode !== 'curated';
    $('#generate-practice').hidden = mode === 'curated';
    clearPreview();
  }

  function chooseCurated(key, scroll = true) {
    selectedCurated = key;
    const definition = catalogue[key];
    if (!definition) {
      showError('Sequence not loaded. Check that data/yoga-sequences.js loads before app.js.', scroll);
      return;
    }

    const { warm, main, cool, finish } = definition;
    if (![warm, main, cool, finish].every(Array.isArray) || !main.length) {
      showError('This ready-made sequence is incomplete.', scroll);
      return;
    }
    const error = validationError([...warm, ...main, ...cool, ...finish]);
    if (error) {
      showError(error, scroll);
      return;
    }

    const budget = state.duration * 60;
    const fixed = sum(warm) + sum(cool) + sum(finish);
    const rounds = Math.max(1, Math.min(
      definition.maxRounds || 1,
      Math.floor((budget - fixed) / sum(main))
    ));
    const steps = [
      ...phase(warm, 'Warm-up'),
      ...Array.from({ length: rounds }, (_, i) =>
        phase(main, rounds === 1 ? 'Main practice' : `Main practice · Round ${i + 1} of ${rounds}`)
      ).flat(),
      ...phase(cool, 'Cool-down'),
      ...phase(finish, 'Final rest')
    ];

    const label = {
      adapted: 'Adaptation',
      inspired_adaptation: 'Inspired variation',
      manawa_curated: 'MANAWA sequence'
    }[definition.status] || 'Ready-made sequence';

    showPlan({
      id: `curated-${key}`,
      label,
      title: definition.title,
      description: definition.description,
      steps,
      seconds: sum(steps),
      budget
    }, scroll);
  }

  function populateCurated() {
    const grid = $('#curated-practice-list .curated-practice-grid');
    grid.replaceChildren();
    for (const [key, definition] of Object.entries(catalogue)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'curated-practice';
      button.dataset.curated = key;
      const title = document.createElement('strong');
      title.textContent = definition.title;
      const detail = document.createElement('small');
      detail.textContent = definition.description;
      button.append(title, detail);
      button.onclick = () => chooseCurated(key);
      grid.append(button);
    }
    if (!grid.childElementCount) {
      grid.textContent = 'No ready-made sequences loaded. Check data/yoga-sequences.js.';
    }
  }

  // Personalised practices use the audited mat-only movement catalogue.
  let recordingCheck = null;
  let verifiedFlowGuidance = new Set();
  let verifiedRecordings = new Set(poses.filter(p => !p.recordingStatus && !p.audioFile).map(p => p.id));
  async function availableRecordings() {
    // Existing recordings ship with MANAWA. New uploads become eligible for voice
    // practice automatically after the file is detected; no extra JS changes.
    if (recordingCheck) return recordingCheck;
    recordingCheck = (async () => {
      const pending = poses.filter(p => !p.archived && (p.recordingStatus || p.audioFile));
      const ready = new Set(poses.filter(p => !p.recordingStatus && !p.audioFile).map(p => p.id));
      const exists = async path => {
        const url=new URL(path, location.href);
        try {
          if ('caches' in window && await caches.match(url.href)) return true;
          const abort=new AbortController();
          const timeout=setTimeout(()=>abort.abort(),3500);
          try {
            const response=await fetch(url,{method:'HEAD',cache:'no-store',signal:abort.signal});
            return response.ok && !response.headers.get('content-type')?.includes('text/html');
          } finally { clearTimeout(timeout); }
        } catch { return false; }
      };
      await Promise.allSettled([
        ...pending.map(async p => {
          const id=p.audioFile||p.id;
          if(await exists('audio/poses/'+encodeURIComponent(id)+'.mp3'))ready.add(id);
        }),
        ...['flow-right','flow-left'].map(async id=>{
          if(await exists('audio/transitions/'+id+'.mp3'))verifiedFlowGuidance.add(id);
        })
      ]);
      verifiedRecordings=ready;
      return ready;
    })();
    return recordingCheck;
  }
  function createCustom({startNow=false}={}) {
    // Never await network activity between a user's tap and audio playback.
    // Original tracks are ready immediately; verified new ones join on refresh.
    if (state.voice) availableRecordings();
    const recordings=state.voice?verifiedRecordings:null;
    const previous=Array.isArray(state.lastCustomIds)?state.lastCustomIds:[];
    const plan=window.MANAWA_PERSONALISED?.build({state,poses,templates,previous,recordings});
    if(!plan || validationError(plan.steps)){
      const msg='Not enough suitable poses with these choices. Try restoring excluded mat poses or adjusting your available props.';
      if(startNow)toast(msg);else showError(msg);
      return;
    }
    state.lastCustomIds=[...new Set(plan.steps.map(s=>s.id))];
    save();
    if(startNow)startPlayer(plan);else showPlan(plan);
  }

  function refreshPreview() {
    if (mode === 'curated' && selectedCurated) chooseCurated(selectedCurated, false);
    else clearPreview();
  }

  $$('[data-practice-mode]').forEach(button => {
    button.onclick = () => setMode(button.dataset.practiceMode);
  });
  $$('.sequence-card button[data-sequence]').forEach(button => {
    button.onclick = () => {
      setMode('curated');
      chooseCurated(button.dataset.sequence);
    };
  });
  $('#generate-practice').onclick = () => createCustom();
  $('#create-today').onclick = () => createCustom({ startNow: true });

  // Voice, timer and screen wake lock.
  function stopVoice() {
    voiceRun++;
    narrating = false;
    voicePlayer.onended = voicePlayer.onerror = null;
    voicePlayer.pause();
    voicePlayer.removeAttribute('src');
    voicePlayer.load();
    lastTick = performance.now();
    const button = $('#speak-pose');
    if (button) button.textContent = 'Replay guidance';
    const status = $('#guidance-status');
    if (status) status.textContent = '';
  }

  function guide(files, complete, hold = true) {
    stopVoice();
    const run = voiceRun;
    narrating = hold;
    function next() {
      if (run !== voiceRun || !$('#player-dialog').open) return;
      if (!files.length) {
        stopVoice();
        complete?.();
        return;
      }
      const path = files.shift();
      const button = $('#speak-pose');
      button.textContent = path.startsWith('intros/') ? 'Skip welcome' : 'Stop voice';
      const status = $('#guidance-status');
      if (status && hold) status.textContent = path.startsWith('intros/') ? 'Welcome · hold starts afterwards' : 'Listening · hold starts afterwards';
      let done = false;
      function finish(failed) {
        if (done || run !== voiceRun) return;
        done = true;
        if (failed && !missingAudioNotice) { missingAudioNotice = true; toast('Some recordings are unavailable. Follow the on-screen cues.'); }
        next();
      }
      voicePlayer.onended = () => finish(false);
      voicePlayer.onerror = () => finish(true);
      voicePlayer.src = 'audio/' + path + '.mp3';
      if (!paused) voicePlayer.play().catch(err => {
        if (err.name !== 'AbortError') finish(true);
      });
    }
    next();
  }

  function playPoseVoice(step, welcome = false) {
    const previous = playing.steps[playerIndex - 1];
    const side = item => item?.side || item?.cue?.match(/\b(left|right)\b/i)?.[1].toLowerCase();
    const switching = previous?.id === step.id && side(previous) && side(step)
      && side(previous) !== side(step);
    const tracks = welcome ? ['intros/welcome'] : [];
    const poseTrack='poses/' + encodeURIComponent(poseById.get(step.id)?.audioFile || step.id);
    // Flow changes must announce the side and then guide the FIRST pose of
    // the mirrored chain, not substitute a generic change-sides clip for it.
    if(step.flowBlock){
      if(step.flowEdge==='start'||step.flowEdge==='switch'){
        const clip=step.flowEdge==='start'?'flow-right':'flow-left';
        if(verifiedFlowGuidance.has(clip)) tracks.push('transitions/'+clip);
        else if(step.flowEdge==='switch') tracks.push('transitions/change-sides');
      }
      tracks.push(poseTrack);
    }else tracks.push(switching ? 'transitions/change-sides' : poseTrack);
    guide(tracks);
  }

  function clock(seconds) {
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function stopTimer() {
    clearInterval(timerId);
    timerId = null;
  }

  function tick(allowAdvance = true) {
    if (!playing || !$('#player-dialog').open) return;
    const now = performance.now();
    const elapsed = now - lastTick;
    lastTick = now;
    if (document.hidden) return;

    if (!paused && !narrating) leftMs = Math.max(0, leftMs - elapsed);
    $('#timer-display').textContent = clock(Math.ceil(leftMs / 1000));
    if (state.voice && !paused && !reminderPlayed && !voicePlayer.hasAttribute('src')
        && playing.steps[playerIndex].seconds >= 45 && leftMs <= 25000 && leftMs > 20000) {
      reminderPlayed = true;
      guide([playerIndex % 2 ? 'encouragement/soften' : 'breathing/easy-breath'], null, false);
    }
    if (paused || narrating || leftMs > 0) return;

    const isFinalStep = playerIndex === playing.steps.length - 1;

    if (isFinalStep || !state.guided) {
      const button = $('#pause-timer');
      button.disabled = true;
      button.textContent = 'Done';
      button.setAttribute('aria-label', 'Timer complete');

      // Keep checking on other steps so switching to Guided at zero works.
      if (isFinalStep) stopTimer();
      return;
    }

    if (!allowAdvance || narrating) return;
    playerIndex++;
    renderPlayer();
  }

  async function keepPracticeScreenAwake() {
    if (!navigator.wakeLock || document.hidden || !$('#player-dialog').open) return;
    if (wakePending || (practiceWakeLock && !practiceWakeLock.released)) return;
    const request = ++wakeRequest;
    wakePending = true;
    try {
      const lock = await navigator.wakeLock.request('screen');
      if (request !== wakeRequest || !$('#player-dialog').open || document.hidden) {
        await lock.release();
        return;
      }
      practiceWakeLock = lock;
    } catch {
      // The player still works if the browser doesn’t grant a wake lock.
    } finally {
      if (request === wakeRequest) wakePending = false;
    }
  }

  function releasePracticeScreen() {
    wakeRequest++;
    wakePending = false;
    const lock = practiceWakeLock;
    practiceWakeLock = null;
    if (lock && !lock.released) lock.release().catch(() => {});
  }

  // Compact practice player.
  function startPlayer(plan) {
    const error = validationError(plan?.steps);
    if (error) {
      toast(error);
      return;
    }

    refreshMoonReflection();
    playing = plan;
    missingAudioNotice = false;
    practiceIntention = $('#daily-intention-text')?.textContent.trim() || '';
    playerIndex = 0;

    const dialog = $('#player-dialog');
    if (!dialog.open) dialog.showModal();
    renderPlayer(true);
    keepPracticeScreenAwake();
  }

  function renderPlayer(playWelcome = false) {
    stopTimer();
    stopVoice();

    const step = playing.steps[playerIndex];
    const pose = poseById.get(step.id);
    const last = playerIndex === playing.steps.length - 1;
    const nextStep = playing.steps[playerIndex + 1];
    const nextPose = nextStep ? poseById.get(nextStep.id) : null;
    const progress = (playerIndex + 1) / playing.steps.length * 100;
    const paceLabel = () => state.guided ? 'Pace: Guided' : 'Pace: Self-paced';
    
    closing = reminderPlayed = false;
    leftMs = step.seconds * 1000;
    paused = false;

    $('#player-content').innerHTML = `
     <div class="player-step-body">
      <p class="eyebrow">${html(step.phase || 'Practice')} · ${playerIndex + 1} of ${playing.steps.length}</p>
      <div class="player-progress" role="progressbar" aria-label="Practice progress by step"
           aria-valuemin="0" aria-valuemax="${playing.steps.length}"
           aria-valuenow="${playerIndex + 1}"
           aria-valuetext="Step ${playerIndex + 1} of ${playing.steps.length}">
        <span style="width:${progress}%"></span>
      </div>
      <h2 tabindex="-1" id="player-step-title">${html(step.title || pose.name)}</h2>
      <div class="pose-art">${art(pose)}</div>
      ${practiceIntention && (playerIndex === 0 || last) ? `
        <p class="player-intention">
          <strong>${last ? 'Return to your intention' : 'Today’s intention'}</strong><br>
          <em>${html(practiceIntention)}</em>
        </p>` : ''}
      <p>${html(step.cue)}</p>
      </div>

      <div class="player-footer">
        <div class="timer" id="timer-display">${clock(step.seconds)}</div>
        <p class="guidance-status" id="guidance-status" aria-live="polite"></p>

        <div class="player-up-next">
          <div class="player-up-next-copy">
            <span>${last ? 'Final rest' : 'Up next'}</span>
            <strong>${last
              ? 'Finish when you’re ready'
              : html(nextStep?.title || nextPose?.name || 'Next step')}</strong>
          </div>
          ${nextPose?.illustration
            ? `<img src="${html(nextPose.illustration)}" alt="">`
            : ''}
        </div>
      <div class="player-controls">
        <button type="button" class="secondary-btn" id="prev-pose" ${playerIndex ? '' : 'disabled'}>Back</button>
        <button type="button" class="text-btn" id="pause-timer" aria-label="Pause timer">Pause</button>
        <button type="button" class="primary-btn" id="next-pose">${last ? 'Finish' : 'Next'} ↗</button>
      </div>
      <button type="button" class="text-btn" id="player-pace"
              aria-label="Guided pace" aria-pressed="${state.guided}">${paceLabel()}</button>
      <button type="button" class="text-btn" id="speak-pose">Read aloud</button>
      </div>`;

    $('#prev-pose').onclick = () => {
      if (playerIndex > 0) {
        playerIndex--;
        renderPlayer();
      }
    };
    $('#next-pose').onclick = () => {
      if (last && state.voice && !closing) {
        stopTimer();
        paused = false;
        closing = true;
        $('#next-pose').textContent = 'Skip closing';
        $('#pause-timer').disabled = true;
        $('#speak-pose').hidden = true;
        guide(['transitions/release', 'closing/finish'], finishPractice);
      } else if (last) finishPractice();
      else {
        playerIndex++;
        renderPlayer();
      }
    };
    $('#pause-timer').onclick = () => {
      tick(false);
      const button = $('#pause-timer');
      if (button.disabled) return;
      paused = !paused;
      lastTick = performance.now();
      if (voicePlayer.hasAttribute('src')) {
        if (paused) voicePlayer.pause();
        else {
          const run = voiceRun;
          voicePlayer.play().catch(err => {
            if (run === voiceRun && err.name !== 'AbortError') stopVoice();
          });
        }
      }
      button.textContent = paused ? 'Resume' : 'Pause';
      button.setAttribute('aria-label', paused ? 'Resume timer' : 'Pause timer');
    };
    $('#player-pace').onclick = () => {
      state.guided = !state.guided;
      const button = $('#player-pace');
      button.setAttribute('aria-pressed', String(state.guided));
      button.textContent = paceLabel();
      save();
    };
    $('#speak-pose').onclick = () => {
      if (voicePlayer.getAttribute('src') === 'audio/intros/welcome.mp3') playPoseVoice(step);
      else if (voicePlayer.hasAttribute('src')) stopVoice();
      else playPoseVoice(step);
    };

    $('#player-content .player-step-body').scrollTop = 0;
    $('#player-step-title').focus({ preventScroll: true });
    lastTick = performance.now();
    playerLoop();
    if (state.voice) playPoseVoice(step, playWelcome);
  }

  function playerLoop() {
    timerId = setInterval(() => tick(), 200);
  }

  function finishPractice() {
    const completed = playing;
    if (!completed) return;

    stopTimer();
    stopVoice();
    releasePracticeScreen();
    state.history.unshift({
      date: new Date().toISOString(),
      title: completed.title,
      poses: completed.steps.map(step => step.id),
      minutes: Math.max(1, Math.round(completed.seconds / 60)),
     sequence: completed.id,
      templateId: completed.templateId || null,
      practice: {
        id: completed.id,
        templateId: completed.templateId || null,
        title: completed.title,
        steps: completed.steps
      }
    });
    state.history = state.history.slice(0, 50);
    $('#player-dialog').close();
    const saved = save();
    selectSavedTab('history');
    showScreen('saved');
    if (saved) toast('Practice complete. Thank you for showing up.');
  }

  for (const id of ['pose', 'player']) {
    const dialog = $(`#${id}-dialog`);
    $(`#close-${id}`).onclick = () => dialog.close();
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (rect.left > event.clientX || event.clientX > rect.right ||
          rect.top > event.clientY || event.clientY > rect.bottom) dialog.close();
    });
  }

  $('#player-dialog').addEventListener('close', () => {
    if ($('#player-dialog').open) return;
    releasePracticeScreen();
    stopTimer();
    stopVoice();
    playing = null;
  });

  document.addEventListener('visibilitychange', () => {
    if (!$('#player-dialog').open) return;
    lastTick = performance.now();
    if (document.hidden) {
      releasePracticeScreen();
      voicePlayer.pause();
    } else {
      if (!paused && voicePlayer.hasAttribute('src')) {
        const run = voiceRun;
        voicePlayer.play().catch(() => {
          if (run === voiceRun) closing ? finishPractice() : stopVoice();
        });
      }
      keepPracticeScreenAwake();
    }
  });

  window.addEventListener('pagehide', () => {
    if ($('#player-dialog').open) $('#player-dialog').close();
    releasePracticeScreen();
    stopTimer();
    stopVoice();
  });

  // Preferences, backups and installation.
  const pickerIds = ['today-duration', 'practice-duration', 'default-duration'];
  const todayPicker = $('#today-duration');
  if (!todayPicker.querySelector('option[value="5"]')) todayPicker.prepend(new Option('5 minutes', '5'));
  if (!todayPicker.querySelector('option[value="60"]')) todayPicker.append(new Option('60 minutes', '60'));
  $('#practice-intensity').querySelector('option[value="strong"]')?.remove();

  // Restore the six-theme preference using the original manawa-state.theme
  // key. Existing choices and backups are retained, without a data reset.
  function applyTheme() {
    const theme = themes.includes(state.theme) ? state.theme : 'original';
    document.documentElement.dataset.theme = theme;
    $('meta[name="theme-color"]')?.setAttribute('content', themeColours[theme]);
    $$('[data-theme-choice]').forEach(button => {
      const selected = button.dataset.themeChoice === theme;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  function syncSettings() {
    applyTheme();
    for (const id of pickerIds) $(`#${id}`).value = String(state.duration);
    $('#practice-intensity').value = state.intensity;
    $('#voice-setting').checked = !!state.voice;
    $('#motion-setting').checked = !!state.reduceMotion;
    $('#ritual-setting').checked = state.showRitual !== false;
    document.documentElement.style.scrollBehavior = state.reduceMotion ? 'auto' : '';
    $$('[data-feeling], [data-prop]').forEach(button => {
      const selected = button.dataset.feeling
        ? button.dataset.feeling === state.feeling
        : state.props.includes(button.dataset.prop);
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  for (const id of pickerIds) {
    $(`#${id}`).onchange = event => {
      const minutes = Number(event.target.value);
      if (!durations.includes(minutes)) return;
      state.duration = minutes;
      syncSettings();
      save();
      refreshPreview();
    };
  }
  $('#practice-intensity').onchange = event => {
    state.intensity = intensities.includes(event.target.value) ? event.target.value : 'steady';
    save();
    if (mode === 'dynamic') clearPreview();
  };
  $$('[data-feeling]').forEach(button => {
    button.onclick = () => {
      state.feeling = button.dataset.feeling;
      syncSettings();
      save();
      if (mode === 'dynamic') clearPreview();
    };
  });
  $$('[data-prop]').forEach(button => {
    button.onclick = () => {
      const prop = button.dataset.prop;
      state.props = state.props.includes(prop)
        ? state.props.filter(value => value !== prop) : [...state.props, prop];
      syncSettings();
      save();
      refreshPreview();
    };
  });

  $$('[data-theme-choice]').forEach(button => {
    button.onclick = () => {
      const theme = button.dataset.themeChoice;
      if (!themes.includes(theme)) return;
      state.theme = theme;
      applyTheme();
      if (save()) toast(`${button.querySelector('strong').textContent} style selected`);
    };
  });

  $('#voice-setting').onchange = event => {
    state.voice = event.target.checked;
    if (!state.voice) stopVoice();
    else availableRecordings();
    save();
  };
  $('#motion-setting').onchange = event => {
    state.reduceMotion = event.target.checked;
    syncSettings();
    save();
  };
  $('#ritual-setting').onchange = event => {
    state.showRitual = event.target.checked;
    save();
  };

  const welcome = $('#welcome-dialog');
  if (welcome && !welcome.open && state.showRitual !== false) {
    welcome.showModal();
  }
  $('#enter-quietly').onclick = () => {
    if ($('#skip-ritual').checked) {
      state.showRitual = false;
      syncSettings();
      save();
    }
    welcome.close();
  };

  $('#export-data').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'manawa-backup.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  $('#import-data').onchange = async event => {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || typeof data !== 'object' || Array.isArray(data) ||
          !Object.keys(defaults).some(key => Object.prototype.hasOwnProperty.call(data, key))) {
        throw new Error('Unrecognised backup');
      }

      const previous = state;
      state = normaliseState(data);
      if (!save()) {
        state = previous;
        return;
      }
      syncSettings();
      refreshPreview();
      renderSaved();
      toast('Backup restored');
    } catch {
      toast('That backup could not be read.');
    } finally {
      input.value = '';
    }
  };

  function onlineStatus() {
    const el = $('#online-status');
    el.classList.toggle('offline', !navigator.onLine);
    el.title = navigator.onLine ? 'Online' : 'Offline';
  }
  window.addEventListener('online', onlineStatus);
  window.addEventListener('offline', onlineStatus);

  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    $('#install-btn').hidden = false;
  });
  $('#install-btn').onclick = async () => {
    if (!installPrompt) {
      toast('Use your browser’s Add to Home Screen option.');
      return;
    }
    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      toast('Open your browser menu to install MANAWA.');
    }
    $('#install-btn').hidden = true;
  };

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    const register = () => navigator.serviceWorker.register('service-worker.js').catch(() => {});
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
  }

  // Moon reflection and intention for the New Zealand calendar date.
  const reflections = {
    'New moon': ['●', 'Presence',
      'The Moon is close to the Sun in the sky and usually out of view. When there’s little to see, there’s room to notice what’s already here.', [
        'I meet this moment as it is.',
        'I make room to notice how I feel.',
        'I come back to the breath I have.',
        'I give my attention to what’s here.',
        'I begin where I am.'
      ]],
    'Waxing crescent': ['☽', 'Curiosity',
      'A slender crescent is growing. A little more comes into view each day, without needing the whole picture at once.', [
        'I stay open to what I notice.',
        'I give myself permission to be a beginner.',
        'I meet the unfamiliar with curiosity.',
        'I listen before deciding what this moment means.',
        'I leave room to be surprised.'
      ]],
    'First quarter': ['◐', 'Steadiness',
      'About half the Moon’s visible face is lit, and the light is growing. It’s a reminder that being partway through doesn’t mean being behind.', [
        'I return to what steadies me.',
        'I meet effort with an easy breath.',
        'I trust a pace I can sustain.',
        'I find my footing without rushing.',
        'I stay with myself when I wobble.'
      ]],
    'Waxing gibbous': ['◕', 'Patience',
      'The Moon is more than half lit and still growing fuller. Not everything needs a final push; some things just need time.', [
        'I give growth the time it needs.',
        'I allow things to be unfinished.',
        'I keep trying without getting hard on myself.',
        'I give myself time to learn.',
        'I make room for progress I can’t see yet.'
      ]],
    'Full moon': ['○', 'Appreciation',
      'The Moon looks nearly or fully lit. Let the brightness draw your attention to something good you might otherwise pass by.', [
        'I notice what I’m glad is here.',
        'I appreciate what supports me.',
        'I make room to enjoy what’s going well.',
        'I receive kindness without brushing it aside.',
        'I let one ordinary good thing matter.'
      ]],
    'Waning gibbous': ['◕', 'Ease',
      'The Moon is past full but still mostly lit. As its light recedes, consider where a little less effort might be enough.', [
        'I let steady effort be enough.',
        'I give myself room to move at my own pace.',
        'I make room for ease in the things I already do.',
        'I stay with what matters without gripping it.',
        'I settle into a pace that feels like mine.'
      ]],
    'Last quarter': ['◑', 'Release',
      'About half the Moon’s visible face is lit again, but the light is receding. It’s a chance to notice what you’re ready to hold a little more lightly.', [
        'I loosen my grip on how things should be.',
        'I let an imperfect moment be enough.',
        'I give myself permission to change my mind.',
        'I make room for things to turn out differently.',
        'I let what’s finished be finished.'
      ]],
    'Waning crescent': ['☾', 'Gentleness',
      'The crescent is thinning as the cycle draws to a close. Let the quieter sky remind you that care doesn’t have to be earned.', [
        'I listen to what I need with kindness.',
        'I speak to myself as I would to a friend.',
        'I welcome a quieter pace.',
        'I allow myself to be cared for.',
        'I meet my limits with respect.'
      ]]
  };

  const nzDateFormat = new Intl.DateTimeFormat('en-NZ', {
    timeZone: 'Pacific/Auckland', year: 'numeric', month: 'numeric', day: 'numeric'
  });
  const nzHeadingFormat = new Intl.DateTimeFormat('en-NZ', {
    timeZone: 'Pacific/Auckland', weekday: 'long', day: 'numeric', month: 'long'
  });
  let lastNzDay = null;

  function refreshMoonReflection() {
    const parts = Object.fromEntries(
      nzDateFormat.formatToParts(new Date()).map(({ type, value }) => [type, value])
    );

    // Midnight UTC on the NZ calendar date is noon NZST or 1 pm NZDT.
    const referenceMs = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
    const dayNumber = Math.floor(referenceMs / 86400000);
    if (dayNumber === lastNzDay) return;

    // Mean-cycle estimate, not a reading for a named maramataka night.
    const cycle = 29.530588853;
    const elapsedDays = (referenceMs - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
    const position = (((elapsedDays % cycle) + cycle) % cycle) / cycle;
    const phaseName =
      0.03 > position || position >= 0.97 ? 'New moon'
      : 0.22 > position ? 'Waxing crescent'
      : 0.28 > position ? 'First quarter'
      : 0.47 > position ? 'Waxing gibbous'
      : 0.53 > position ? 'Full moon'
      : 0.72 > position ? 'Waning gibbous'
      : 0.78 > position ? 'Last quarter'
      : 'Waning crescent';

    const illumination = Math.round((1 - Math.cos(2 * Math.PI * position)) * 50);
    const [icon, theme, note, intentions] = reflections[phaseName];
    const count = intentions.length;
    const index = ((dayNumber % count) + count) % count;

    const fields = {
      'today-date': nzHeadingFormat.format(new Date(referenceMs)).toUpperCase(),
      'moon-visual': icon,
      'moon-phase': phaseName,
      'moon-illumination': `${illumination}% illuminated`,
      'moon-theme': `Moon theme · ${theme}`,
      'maramataka-guidance': note,
      'daily-intention-text': intentions[index]
    };
    for (const [id, text] of Object.entries(fields)) {
      const element = document.getElementById(id);
      if (element) element.textContent = text;
    }
    lastNzDay = dayNumber;
  }

  window.addEventListener('pageshow', refreshMoonReflection);
  window.addEventListener('focus', refreshMoonReflection);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshMoonReflection();
  });
  setInterval(refreshMoonReflection, 60_000);

  if (state.voice) availableRecordings();
  populateCurated();
  setMode('dynamic');
  syncSettings();
  renderLibrary();
  onlineStatus();
  refreshMoonReflection();
})();
