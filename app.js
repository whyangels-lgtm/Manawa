
(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const poses = window.MANAWA_POSES || [];
  const poseById = new Map(poses.map(pose => [pose.id, pose]));
  const catalogue = window.MANAWA_PRACTICES || {};
  const storageKey = 'manawa-state';
  const durations = [5, 10, 15, 20, 30, 45, 60];
  const intensities = ['gentle', 'steady'];
  const feelings = ['grounded', 'energised', 'stiff', 'tender', 'unsettled', 'sleepy'];

  const defaults = {
    feeling: 'grounded',
    duration: 15,
    intensity: 'steady',
    props: ['mat'],
    voice: false,
    reduceMotion: false,
    showRitual: true,
    favourites: [],
    excluded: [],
    history: [],
    feedback: []
  };

  function normaliseState(data) {
    const input = data && typeof data === 'object' && !Array.isArray(data)
      ? data
      : {};
    const next = { ...defaults, ...input };
    for (const key of ['props', 'favourites', 'excluded', 'history', 'feedback']) {
      if (!Array.isArray(next[key])) next[key] = [...defaults[key]];
    }
    next.history = next.history.filter(item =>
      item && Array.isArray(item.poses) && Number.isFinite(Date.parse(item.date))
    );
    next.duration = durations.includes(Number(next.duration)) ? Number(next.duration) : 15;
    next.intensity = intensities.includes(next.intensity) ? next.intensity : 'steady';
    next.feeling = feelings.includes(next.feeling) ? next.feeling : 'grounded';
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
  let currentScreen = 'today';
  let activeFilter = 'all';
  let savedTab = 'favourites';
  let practiceMode = 'dynamic';
  let selectedPracticeKey = null;
  let plan = null;
  let playerIndex = 0;
  let timerId = null;
  let timerLeftMs = 0;
  let timerLastTick = 0;
  let timerPaused = false;
  let speechRun = 0;
  let activeUtterance = null;
  let toastId = null;

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      return true;
    } catch {
      toast('Changes could not be saved on this device.');
      return false;
    }
  }

  function toast(message) {
    const element = $('#toast');
    element.textContent = message;
    element.classList.add('show');
    clearTimeout(toastId);
    toastId = setTimeout(() => element.classList.remove('show'), 2600);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function scrollTo(element) {
    element.scrollIntoView({
      behaviour: undefined,
      behavior: state.reduceMotion ? 'instant' : 'smooth',
      block: 'start'
    });
  }

  function showScreen(name) {
    currentScreen = name;
    $$('.screen').forEach(element =>
      element.classList.toggle('active', element.id === `${name}-screen`)
    );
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

  function moonInfo(date = new Date()) {
    const cycle = 29.530588853;
    const known = Date.UTC(2000, 0, 6, 18, 14);
    const days = (date.getTime() - known) / 86400000;
    const phase = (((days % cycle) + cycle) % cycle) / cycle;
    let name, icon;
    if (phase < .03 || phase > .97) [name, icon] = ['New moon', '●'];
    else if (phase < .22) [name, icon] = ['Waxing crescent', '☽'];
    else if (phase < .28) [name, icon] = ['First quarter', '◐'];
    else if (phase < .47) [name, icon] = ['Waxing gibbous', '◕'];
    else if (phase < .53) [name, icon] = ['Full moon', '○'];
    else if (phase < .72) [name, icon] = ['Waning gibbous', '◕'];
    else if (phase < .78) [name, icon] = ['Last quarter', '◑'];
    else [name, icon] = ['Waning crescent', '☾'];
    return { name, icon, illumination: Math.round((1 - Math.cos(2 * Math.PI * phase)) * 50) };
  }

  function syncSettings() {
    for (const id of ['today-duration', 'practice-duration', 'default-duration']) {
      $( '#' + id).value = String(state.duration);
    }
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

  // Pose library and saved poses.
  function poseArt(pose) {
    return pose.illustration
      ? `<img src="${escapeHtml(pose.illustration)}" alt="${escapeHtml(pose.alt || pose.name)}" loading="lazy">`
      : '<div class="pose-art-empty">MANAWA</div>';
  }

  function poseRow(pose, index) {
    const name = escapeHtml(pose.name);
    const saved = state.favourites.includes(pose.id);
    return `<article class="pose-item pose-card" tabindex="0" data-pose-index="${index}" aria-label="Open ${name}">
      <div class="pose-thumb">${poseArt(pose)}</div>
      <div class="pose-card-copy">
        <h3>${name}</h3>
        <p class="pose-alt">${escapeHtml(pose.sanskritName || pose.alternateName || pose.categoryLabel)}</p>
        <p>${escapeHtml(pose.categoryLabel)} · ${escapeHtml(pose.summary)}</p>
      </div>
      <button type="button" class="small-icon" data-favourite aria-pressed="${saved}" aria-label="Favourite ${name}">${saved ? '♥' : '♡'}</button>
    </article>`;
  }

  function drawPoseList(box, list, emptyText) {
    box.innerHTML = list.length
      ? list.map(poseRow).join('')
      : `<p class="empty-state">${escapeHtml(emptyText)}</p>`;
    const ids = list.map(pose => pose.id);

    box.querySelectorAll('[data-pose-index]').forEach(card => {
      const index = Number(card.dataset.poseIndex);
      const open = () => openPose(ids, index);
      card.onclick = event => {
        if (!event.target.closest('[data-favourite]')) open();
      };
      card.onkeydown = event => {
        if (event.target === card && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          open();
        }
      };
      card.querySelector('[data-favourite]').onclick = () => toggleFavourite(ids[index]);
    });
  }

  function renderLibrary() {
    const query = $('#pose-search').value.trim().toLowerCase();
    const list = poses.filter(pose =>
      (activeFilter === 'all' || pose.category === activeFilter) &&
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
    if (currentScreen === 'library') renderLibrary();
    if (currentScreen === 'saved') renderSaved();
    if (save()) toast(wasSaved ? 'Removed from favourites' : 'Added to favourites');
  }

  function openPose(ids, index) {
    const pose = poseById.get(ids[index]);
    if (!pose) return;

    const sections = [
      ['About this pose', pose.summary],
      ['Benefits', pose.benefits],
      ['How to practise', pose.steps],
      ['Breathing', pose.breathing],
      ['Alignment cues', pose.alignment],
      ['Make it your own', pose.modification],
      ['Prop options', pose.propOptions?.join(', ') || pose.prop],
      ['Suggested hold in the pose library', pose.recommendedHold],
      ['Coming out of the pose', pose.entryExit],
      ['Safety and comfort', pose.safety]
    ];

    $('#pose-detail').innerHTML = `
      <p class="eyebrow">${escapeHtml(pose.categoryLabel)}</p>
      <h2>${escapeHtml(pose.name)}</h2>
      ${pose.sanskritName ? `<p class="sanskrit-name">${escapeHtml(pose.sanskritName)} <span>${escapeHtml(pose.sanskritPronunciation)}</span></p>` : ''}
      ${pose.alternateName ? `<p class="alternate-name">Also known as: ${escapeHtml(pose.alternateName)}</p>` : ''}
      <div class="pose-art">${poseArt(pose)}</div>
      ${sections.filter(([, text]) => text).map(([heading, text]) =>
        `<section class="pose-info"><h3>${heading}</h3><p>${escapeHtml(text)}</p></section>`
      ).join('')}
      <div class="detail-actions">
        <button type="button" class="secondary-btn" id="detail-fav">${state.favourites.includes(pose.id) ? '♥ Saved' : '♡ Save pose'}</button>
        <button type="button" class="secondary-btn" id="detail-exclude">${state.excluded.includes(pose.id) ? 'Restore pose' : 'Exclude pose'}</button>
      </div>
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
    };
    $('#detail-exclude').onclick = () => {
      const wasExcluded = state.excluded.includes(pose.id);
      state.excluded = wasExcluded
        ? state.excluded.filter(id => id !== pose.id)
        : [...state.excluded, pose.id];
      clearPreview();
      if (currentScreen === 'saved') renderSaved();
      openPose(ids, index);
      if (save()) toast(wasExcluded ? 'Pose restored' : 'Pose excluded from future practices');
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

  function renderSaved() {
    const box = $('#saved-list');
    if (savedTab === 'history') {
      box.innerHTML = state.history.length
        ? state.history.map(item => `<article class="pose-item">
            <div class="pose-thumb" aria-hidden="true">◌</div>
            <div><h3>${escapeHtml(item.title || 'Practice completed')}</h3>
            <p>${new Date(item.date).toLocaleDateString('en-NZ')} · ${escapeHtml(item.minutes)} planned min · ${item.poses.length} steps</p></div>
          </article>`).join('')
        : '<p class="empty-state">Your completed practices will appear here.</p>';
      return;
    }
    const ids = savedTab === 'excluded' ? state.excluded : state.favourites;
    drawPoseList(box, ids.map(id => poseById.get(id)).filter(Boolean),
      savedTab === 'excluded' ? 'You haven’t excluded any poses.' : 'Save poses you love and they’ll live here.');
  }

  $$('.filter[data-saved]').forEach(button => {
    button.onclick = () => {
      savedTab = button.dataset.saved;
      $$('.filter[data-saved]').forEach(item => item.classList.toggle('active', item === button));
      renderSaved();
    };
  });

  // Practice selection: only complete, authored sequences are playable.
  function clearPreview() {
    plan = null;
    const box = $('#practice-result');
    box.hidden = true;
    box.replaceChildren();
  }

  function setPracticeMode(mode) {
    practiceMode = mode;
    selectedPracticeKey = null;
    $$('[data-practice-mode]').forEach(button => {
      const selected = button.dataset.practiceMode === mode;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    $('#curated-practice-list').hidden = mode !== 'curated';
    $('#generate-practice').hidden = mode === 'curated';
    clearPreview();
  }

  const totalSeconds = steps => steps.reduce((sum, step) => sum + step.seconds, 0);

  function makePlan(key) {
    const definition = catalogue[key];
    if (!definition) {
      return { error: 'Practice not loaded. Check that data/yoga-sequences.js loads before app.js.' };
    }

    const sections = [
      ['Warm-up', definition.warm],
      ['Main practice', definition.main],
      ['Cool-down', definition.cool],
      ['Final rest', definition.finish]
    ];
    const authored = sections.flatMap(([, steps]) => steps);
    const missing = authored.find(step => !poseById.has(step.id));
    if (missing) return { error: `Missing pose in the library: ${missing.id}.` };

    const excluded = authored.find(step => state.excluded.includes(step.id));
    if (excluded) {
      return { error: `This sequence includes ${poseById.get(excluded.id).name}, which you’ve excluded. Choose another practice.` };
    }

    const required = [...new Set(authored.flatMap(step => step.props || []))];
    const missingProps = required.filter(prop => !state.props.includes(prop));
    if (missingProps.length) {
      return { error: `This practice needs: ${missingProps.join(', ')}. Select them under Available props if you have them.` };
    }

    const budget = state.duration * 60;
    const fixed = totalSeconds([...definition.warm, ...definition.cool, ...definition.finish]);
    const round = totalSeconds(definition.main);
    const rounds = Math.max(1, Math.min(
      definition.maxRounds || 1,
      Math.floor((budget - fixed) / round)
    ));

    const steps = sections.flatMap(([phase, list]) => {
      const count = phase === 'Main practice' ? rounds : 1;
      return Array.from({ length: count }, (_, index) => list.map(step => ({
        ...step,
        pose: poseById.get(step.id),
        phase: count > 1 ? `${phase} · Round ${index + 1} of ${count}` : phase
      }))).flat();
    });

    return { key, definition, steps, seconds: totalSeconds(steps), budget };
  }

  function cueTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    if (!minutes) return `${remainder} sec`;
    return remainder ? `${minutes} min ${remainder} sec` : `${minutes} min`;
  }

  function showPlanError(message, scroll = true) {
    clearPreview();
    const box = $('#practice-result');
    const paragraph = document.createElement('p');
    paragraph.textContent = message;
    box.append(paragraph);
    box.hidden = false;
    if (scroll) scrollTo(box);
  }

  function showPlan(next, scroll = true) {
    plan = next;
    const box = $('#practice-result');
    const label = {
      adapted: 'Adaptation',
      inspired_adaptation: 'Inspired variation',
      manawa_curated: 'MANAWA practice'
    }[next.definition.status] || 'Ready-made practice';

    box.innerHTML = `
      <p class="eyebrow">${escapeHtml(label)}</p>
      <h3>${escapeHtml(next.definition.title)}</h3>
      <p>${escapeHtml(next.definition.description)}</p>
      <p><strong>${cueTime(next.seconds)}</strong> at the suggested pace · ${next.steps.length} steps</p>
      ${next.seconds > next.budget ? '<p><strong>The shortest complete version is longer than the time you selected.</strong></p>' : ''}
      <p>Times are suggestions, not required holds. The player waits for you to choose Next.</p>
      <details>
        <summary>View the full sequence</summary>
        <ol class="sequence-asana-list">${next.steps.map(step => `
          <li>
            <strong>${escapeHtml(step.pose.name)}</strong>
            <small> · ${escapeHtml(step.phase)} · ${cueTime(step.seconds)}</small>
            <p>${escapeHtml(step.cue)}</p>
          </li>`).join('')}
        </ol>
      </details>
      <div class="result-actions">
        <button type="button" class="primary-btn" id="start-generated">Start practice ↗</button>
      </div>`;
    box.hidden = false;
    $('#start-generated').onclick = startPlayer;
    if (scroll) scrollTo(box);
  }

  function chooseCurated(key, scroll = true) {
    selectedPracticeKey = key;
    const next = makePlan(key);
    if (next.error) showPlanError(next.error, scroll);
    else showPlan(next, scroll);
  }

  function recommendPractice() {
    const options = Object.keys(catalogue)
      .map(makePlan)
      .filter(next => !next.error && next.definition.intensity === state.intensity);

    options.sort((a, b) =>
      Number(a.seconds > a.budget) - Number(b.seconds > b.budget) ||
      Number(b.definition.feeling.includes(state.feeling)) -
        Number(a.definition.feeling.includes(state.feeling)) ||
      Math.abs(a.seconds - a.budget) - Math.abs(b.seconds - b.budget)
    );

    if (options.length) showPlan(options[0]);
    else showPlanError(Object.keys(catalogue).length
      ? 'No complete practice matches this intensity and your current props or exclusions. Try another intensity or browse Ready-made practices.'
      : 'No sequences loaded. Check that data/yoga-sequences.js loads before app.js.');
  }

  function refreshSelection() {
    if (practiceMode === 'curated' && selectedPracticeKey) {
      chooseCurated(selectedPracticeKey, false);
    } else {
      clearPreview();
    }
  }

  function populatePracticeCards() {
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
      grid.textContent = 'No sequences loaded. Check the script order in index.html.';
    }
  }

  $$('[data-practice-mode]').forEach(button => {
    button.onclick = () => setPracticeMode(button.dataset.practiceMode);
  });
  $$('.sequence-card button[data-sequence]').forEach(button => {
    button.onclick = () => {
      setPracticeMode('curated');
      chooseCurated(button.dataset.sequence);
    };
  });
  $('#generate-practice').onclick = recommendPractice;
  $('#create-today').onclick = () => {
    setPracticeMode('dynamic');
    showScreen('practice');
    recommendPractice();
  };

  // Timed player. Expiry never advances the sequence automatically.
  function stopVoice() {
    speechRun++;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    activeUtterance = null;
    const button = $('#speak-pose');
    if (button) button.textContent = 'Read instructions aloud';
  }

  function speak(text) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
    stopVoice();
    const run = speechRun;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-NZ';
    activeUtterance = utterance;

    const finish = () => {
      if (run !== speechRun) return;
      activeUtterance = null;
      const button = $('#speak-pose');
      if (button) button.textContent = 'Read instructions aloud';
    };
    utterance.onend = finish;
    utterance.onerror = finish;
    $('#speak-pose').textContent = 'Stop voice';
    window.speechSynthesis.speak(utterance);
  }

  function clock(seconds) {
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function updateTimer() {
    const now = performance.now();
    if (!timerPaused) timerLeftMs = Math.max(0, timerLeftMs - (now - timerLastTick));
    timerLastTick = now;
    $('#timer-display').textContent = clock(Math.ceil(timerLeftMs / 1000));
    if (timerLeftMs === 0) {
      clearInterval(timerId);
      const button = $('#pause-timer');
      button.disabled = true;
      button.textContent = 'Timer complete';
    }
  }

  function startPlayer() {
    if (!plan?.steps.length) return;
    playerIndex = 0;
    const dialog = $('#player-dialog');
    if (!dialog.open) dialog.showModal();
    renderPlayer();
  }

  function renderPlayer() {
    clearInterval(timerId);
    stopVoice();

    const step = plan.steps[playerIndex];
    const last = playerIndex === plan.steps.length - 1;
    const progress = (playerIndex + 1) / plan.steps.length * 100;
    timerPaused = false;
    timerLeftMs = step.seconds * 1000;

    $('#player-content').innerHTML = `
      <p class="eyebrow">${escapeHtml(step.phase)} · ${playerIndex + 1} of ${plan.steps.length}</p>
      <div class="player-progress" aria-hidden="true"><span style="width:${progress}%"></span></div>
      <h2 tabindex="-1" id="player-step-title">${escapeHtml(step.pose.name)}</h2>
      <div class="pose-art">${poseArt(step.pose)}</div>
      <p>${escapeHtml(step.cue)}</p>
      <div class="timer" id="timer-display">${clock(step.seconds)}</div>
      <p>Suggested time only. Move on when you’re ready.</p>
      <button type="button" class="text-btn" id="pause-timer">Pause timer</button>
      <div class="player-controls">
        <button type="button" class="secondary-btn" id="prev-pose" ${playerIndex ? '' : 'disabled'}>Back</button>
        <button type="button" class="primary-btn" id="next-pose">${last ? 'Finish' : 'Next'} ↗</button>
      </div>
      ${last ? '' : '<button type="button" class="text-btn" id="skip-pose">Skip this step</button>'}
      <button type="button" class="text-btn" id="speak-pose">Read instructions aloud</button>`;

    $('#prev-pose').onclick = () => {
      if (playerIndex > 0) {
        playerIndex--;
        renderPlayer();
      }
    };
    function advance() {
      if (last) finishPractice();
      else {
        playerIndex++;
        renderPlayer();
      }
    }
    $('#next-pose').onclick = advance;
    const skip = $('#skip-pose');
    if (skip) skip.onclick = advance;
    $('#pause-timer').onclick = () => {
      updateTimer();
      if (timerLeftMs === 0) return;
      timerPaused = !timerPaused;
      $('#pause-timer').textContent = timerPaused ? 'Resume timer' : 'Pause timer';
    };
    $('#speak-pose').onclick = () => {
      if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
        $('#speak-pose').textContent = 'Voice guidance is unavailable in this browser';
      } else if (activeUtterance) {
        stopVoice();
      } else {
        speak(step.cue);
      }
    };

    $('#player-dialog').scrollTop = 0;
    $('#player-step-title').focus({ preventScroll: true });
    timerLastTick = performance.now();
    timerId = setInterval(updateTimer, 200);
    if (state.voice) speak(step.cue);
  }

  function finishPractice() {
    clearInterval(timerId);
    stopVoice();
    state.history.unshift({
      date: new Date().toISOString(),
      title: plan.definition.title,
      poses: plan.steps.map(step => step.id),
      minutes: Math.max(1, Math.round(plan.seconds / 60)),
      sequence: `curated-${plan.key}`
    });
    state.history = state.history.slice(0, 50);
    $('#player-dialog').close();
    const saved = save();
    savedTab = 'history';
    $$('.filter[data-saved]').forEach(button =>
      button.classList.toggle('active', button.dataset.saved === savedTab)
    );
    showScreen('saved');
    if (saved) toast('Practice complete. Thank you for showing up.');
  }

  for (const id of ['pose', 'player']) {
    const dialog = $(`#${id}-dialog`);
    $(`#close-${id}`).onclick = event => {
      event.preventDefault();
      dialog.close();
    };
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) {
        dialog.close();
      }
    });
  }
  $('#player-dialog').addEventListener('close', () => {
    if ($('#player-dialog').open) return;
    clearInterval(timerId);
    stopVoice();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && activeUtterance) stopVoice();
  });
  window.addEventListener('pagehide', () => {
    if ($('#player-dialog').open) $('#player-dialog').close();
    clearInterval(timerId);
    stopVoice();
  });

  // Preferences, backup and installation.
  const todayPicker = $('#today-duration');
  if (!todayPicker.querySelector('option[value="5"]')) todayPicker.prepend(new Option('5 minutes', '5'));
  if (!todayPicker.querySelector('option[value="60"]')) todayPicker.append(new Option('60 minutes', '60'));
  $('#practice-intensity').querySelector('option[value="strong"]')?.remove();

  for (const id of ['today-duration', 'practice-duration', 'default-duration']) {
    $(`#${id}`).onchange = event => {
      const minutes = Number(event.target.value);
      if (!durations.includes(minutes)) return;
      state.duration = minutes;
      syncSettings();
      save();
      refreshSelection();
    };
  }

  $('#practice-intensity').onchange = event => {
    state.intensity = event.target.value;
    save();
    if (practiceMode === 'dynamic') clearPreview();
  };

  $$('[data-feeling]').forEach(button => {
    button.onclick = () => {
      state.feeling = button.dataset.feeling;
      syncSettings();
      save();
      if (practiceMode === 'dynamic') clearPreview();
    };
  });
  $$('[data-prop]').forEach(button => {
    button.onclick = () => {
      const prop = button.dataset.prop;
      state.props = state.props.includes(prop)
        ? state.props.filter(value => value !== prop)
        : [...state.props, prop];
      syncSettings();
      save();
      refreshSelection();
    };
  });

  $('#voice-setting').onchange = event => {
    state.voice = event.target.checked;
    if (!state.voice) stopVoice();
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
  if (welcome.open) welcome.close();
  $('#enter-quietly').onclick = () => {
    if ($('#skip-ritual').checked) {
      state.showRitual = false;
      syncSettings();
      save();
    }
    welcome.close();
  };

  $('#export-data').onclick = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json'
    }));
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
          !Object.keys(defaults).some(key => Object.hasOwn(data, key))) {
        throw new Error('Unrecognised backup');
      }

      const previous = state;
      state = normaliseState(data);
      if (!save()) {
        state = previous;
        return;
      }
      syncSettings();
      clearPreview();
      renderSaved();
      toast('Backup restored');
    } catch {
      toast('That backup could not be read.');
    } finally {
      input.value = '';
    }
  };

  function updateOnlineStatus() {
    const element = $('#online-status');
    element.classList.toggle('offline', !navigator.onLine);
    element.title = navigator.onLine ? 'Online' : 'Offline';
  }
  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  updateOnlineStatus();

  let deferredInstall = null;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstall = event;
    $('#install-btn').hidden = false;
  });
  $('#install-btn').onclick = async () => {
    if (!deferredInstall) {
      toast('Use your browser’s Add to Home Screen option.');
      return;
    }
    const prompt = deferredInstall;
    deferredInstall = null;
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      toast('Open your browser menu to install MANAWA.');
    }
    $('#install-btn').hidden = true;
  };

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('service-worker.js').catch(() => {});
    });
  }

  const today = new Date();
  $('#today-date').textContent = today.toLocaleDateString('en-NZ', {
    weekday: 'long', day: 'numeric', month: 'long'
  }).toUpperCase();
  const moon = moonInfo(today);
  $('#moon-visual').textContent = moon.icon;
  $('#moon-phase').textContent = moon.name;
  $('#moon-illumination').textContent = `${moon.illumination}% illuminated`;

  populatePracticeCards();
  setPracticeMode('dynamic');
  syncSettings();
  renderLibrary();
})();
