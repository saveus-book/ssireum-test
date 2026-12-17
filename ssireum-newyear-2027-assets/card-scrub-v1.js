function mount(root             ) {
  const el =                                      (id        ) => root.querySelector   (`#${id}`) ;
  const title = el('hero-title'), note = el('heading-note'), copy = el('copy');
  const heading = el('film-heading'), status = el('status'), filmNote = el('film-note');
  const count = el('step-count'), timeline = el                     ('timeline');
  const controls = el('playback'), pause = el                   ('pause'), skip = el                   ('skip');
  const pauseText = pause.querySelector('span') , after = el('after');
  const sound = el                   ('audio-toggle'), film = el                  ('film');
  const soundHint = sound.querySelector             ('.ss-sound-hint') ;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const story = [
    [0, '2027년 응원카드', '당신의 씨름은\n무엇인가?', '새해 첫날, 다시 모래판에 섰습니다.'],
    [2.45, '첫발', '중심을 잡고', '스마트폰 괴물에 맞서 중심을 잡습니다.'],
    [3.82, '승부의 순간', '지금, 한 걸음', '발목을 거는 바로 이 순간.'],
    [4.98, '승부의 순간', '지금, 한 걸음', '씨름꾼이 스마트폰 괴물의 균형을 무너뜨립니다.'],
    [6.48, '2027 응원카드', '당신의 씨름을\n응원합니다!', ''],
  ]         ;
  const last = story.length - 1;
  let stage = -1, finished = false, skipping = false, tried = false, wanted = false, awaitingStart = true;
  let frame = 0, painted = -1, disposed = false, errorTimer = 0;
  let seekActive = false;
  let cueAnimation                       ;
  let attemptGeneration = 0;
  const event = new AbortController();
  const listen = {signal: event.signal};
  const length = () => Number.isFinite(film.duration) && film.duration > 0 ? film.duration : 10;
  const senderLabel = el('sender-label');
  const nameInput = el                  ('sender-name'), maker = el                   ('make-card');
  const shareOutput = el('share-output'), shareURL = el                  ('share-url'), shareResult = el('share-result');
  const allowShare = root.dataset.cardShare === 'public' && /^https?:$/.test(location.protocol);
  function cleanName(value        ) {
    return Array.from(value.normalize('NFC').replace(/[\p{Cc}\p{Cf}<>]/gu, '').trim()).slice(0, 20).join('');
  }
  function nameFromLink() { return cleanName(new URLSearchParams(location.hash.slice(1)).get('n') ?? ''); }
  let senderName = nameFromLink();
  function greet() {
    const sender = senderName || '박중환';
    senderLabel.textContent = `From. ${sender}`;
  }
  function reportShare(message        ) {
    shareResult.textContent = message;
    shareResult.hidden = !message;
  }
  function makeCard() {
    const next = cleanName(nameInput.value);
    if (!next) { reportShare('이름이나 별명을 넣어 주세요.'); nameInput.focus(); return; }
    senderName = next;
    nameInput.value = next;
    greet();
    if (!allowShare) {
      reportShare(`${next} 이름을 카드에 반영했어요. 지금은 비공개 검수본이라 공유할 수 없어요.`);
      return;
    }
    const url = new URL(location.pathname, location.origin);
    url.hash = new URLSearchParams({n:next}).toString();
    shareURL.value = url.href;
    shareOutput.hidden = false;
    reportShare(`${next} 이름을 카드에 반영했어요.`);
  }
  maker.addEventListener('click', makeCard, listen);
  nameInput.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); makeCard(); }
  }, listen);
  nameInput.addEventListener('input', () => { shareOutput.hidden = true; reportShare(''); }, listen);
  el('copy-card').addEventListener('click', async () => {
    if (!allowShare || !shareURL.value || shareOutput.hidden) return;
    try {
      await navigator.clipboard.writeText(shareURL.value);
      reportShare('공유 링크를 복사했어요.');
    } catch {
      shareURL.focus(); shareURL.select();
      reportShare('선택된 링크를 복사해서 보내 주세요.');
    }
  }, listen);
  function showNote(text = '') {
    filmNote.textContent = text;
    filmNote.hidden = !text;
  }
  function draw(force = false) {
    const position = finished ? length() : film.currentTime;
    let next = last;
    while (next > 0 && position < story[next][0]) next -= 1;
    const progress = Math.min(1000, Math.round(position / length() * 1000));
    if (!seekActive && painted !== progress) syncTimeline(progress);
    if (next !== stage || force) {
      const [, eyebrow, text, caption] = story[next];
      const changed = stage >= 0 && title.textContent !== text;
      stage = next;
      root.dataset.stage = String(stage);
      note.textContent = eyebrow;
      title.textContent = text;
      copy.textContent = caption;
      copy.hidden = !caption;
      status.hidden = copy.hidden;
      count.textContent = `${String(stage + 1).padStart(2, '0')} / 05`;
      greet();
      if (changed && !motion.matches && !skipping) {
        cueAnimation?.cancel();
        cueAnimation = heading.animate([{opacity: .32, transform:'translateY(3px)'},{opacity: 1, transform:'translateY(0)'}], {duration: 330, easing: 'ease-out'});
      }
    }
    const moveFocus = finished && controls.contains(document.activeElement);
    root.dataset.complete = String(finished);
    controls.hidden = finished;
    after.hidden = !finished;
    if (moveFocus) title.focus({preventScroll: true});
  }
  function syncTimeline(progress) {
    timeline.value = String(progress);
    timeline.style.setProperty('--played', `${progress / 10}%`);
    const seconds = (progress / 1000 * length()).toFixed(1).replace(/\.0$/, '');
    timeline.setAttribute('aria-valuetext', `${seconds}초 / ${Math.round(length())}초`);
    painted = progress;
  }
  function updateTimeline() {
    timeline.disabled = !!film.error || film.readyState < 1 || !Number.isFinite(film.duration) || film.duration <= 0;
  }
  function seekFilm(preview) {
    if (timeline.disabled) return;
    const value = Number(timeline.value);
    const wasFinished = finished;
    seekActive = preview;
    syncTimeline(value);
    if (value === 1000 && !preview) { finish(true); return; }
    finished = false;
    skipping = false;
    tried = true;
    if (wasFinished) wanted = false;
    if (film.ended && value < 1000) {
      // Start a fresh media session when moving away from the end screen.
      // This also restores previews on mobile browsers that discard the ended decoder.
      const target = value * length() / 1000;
      film.load();
      film.currentTime = target;
    }
    root.dataset.fallback = 'false';
    showNote();
    try { const target = Math.min(length() - .035, value * length() / 1000); if (Math.abs(film.currentTime - target) > .005) film.currentTime = target; }
    catch { seekActive = false; painted = -1; draw(true); return; }
    draw();
    refreshControls();
  }
  let seekPointer = null;
  function applyPointer(e, preview) {
    const box = timeline.getBoundingClientRect();
    const portion = Math.max(0, Math.min(1, (e.clientX - box.left) / box.width));
    timeline.value = String(Math.round(portion * 1000));
    seekFilm(preview);
  }
  timeline.addEventListener('pointerdown', e => {
    if (timeline.disabled || seekPointer !== null || e.button !== 0) return;
    e.preventDefault();
    timeline.focus({preventScroll: true});
    seekPointer = e.pointerId;
    timeline.setPointerCapture(e.pointerId);
    applyPointer(e, true);
  }, listen);
  timeline.addEventListener('pointermove', e => {
    if (e.pointerId === seekPointer) applyPointer(e, true);
  }, listen);
  timeline.addEventListener('pointerup', e => {
    if (e.pointerId !== seekPointer) return;
    applyPointer(e, false);
    seekPointer = null;
  }, listen);
  for (const type of ['pointercancel', 'lostpointercapture']) {
    timeline.addEventListener(type, e => {
      if (e.pointerId === seekPointer) { seekPointer = null; seekActive = false; draw(); }
    }, listen);
  }
  timeline.addEventListener('input', () => seekFilm(true), listen);
  timeline.addEventListener('change', () => seekFilm(false), listen);
  film.addEventListener('loadedmetadata', () => { updateTimeline(); draw(); }, listen);
  film.addEventListener('durationchange', updateTimeline, listen);
  function refreshSound() {
    const on = !film.muted;
    const label = awaitingStart ? '터치하면 시작' : on ? '음악 끄기' : '음악 켜기';
    soundHint.textContent = '터치하면 시작';
    if (awaitingStart) sound.removeAttribute('aria-pressed');
    else sound.setAttribute('aria-pressed', String(on));
    sound.setAttribute('aria-label', label);
    sound.title = label;
    root.dataset.awaitStart = String(awaitingStart);
  }
  function scheduleLoadError() {
    clearTimeout(errorTimer);
    errorTimer = window.setTimeout(() => {
      if (disposed || finished || !film.error) return;
      refreshControls();
      showNote('영상을 불러오지 못했어요. 다시 불러오거나 인사를 볼 수 있어요.');
    }, 3600);
  }
  function refreshControls() {
    const active = !film.paused && !finished;
    root.dataset.paused = String(!active);
    pauseText.textContent = active ? '잠깐 멈춤' : film.error ? '다시 불러오기' : tried && film.currentTime > .05 ? '계속 보기' : '영상 재생';
  }
  function paintWhilePlaying() {
    draw();
    if (!film.paused && !finished && !disposed) frame = requestAnimationFrame(paintWhilePlaying);
  }
  function setMuted(muted         ) { film.muted = muted; refreshSound(); }
  function requestPlay() {
    if (document.hidden || !wanted || finished || disposed) return;
    tried = true;
    const generation = ++attemptGeneration;
    const attempt = film.play();
    if (attempt) void attempt.catch(error => {
      if (generation !== attemptGeneration || error?.name === 'AbortError' || disposed || finished || !wanted) return;
      wanted = false;
      if (error?.name === 'NotAllowedError' && film.currentTime < .05) {
        awaitingStart = true;
        setMuted(true);
      }
      refreshControls();
      if (film.error) scheduleLoadError();
      else showNote('영상이 시작되지 않으면 재생 버튼을 다시 눌러 주세요.');
    });
  }
  function finish(fromSkip         ) {
    wanted = false;
    if (awaitingStart) { awaitingStart = false; setMuted(false); }
    skipping = fromSkip;
    finished = true;
    film.pause();
    if (fromSkip && !film.error && film.readyState >= 1) {
      try { film.currentTime = Math.max(0, length() - .065); } catch { /* Keep the greeting visible. */ }
    }
    root.dataset.fallback = String(fromSkip && (film.readyState < 1 || !!film.error));
    showNote();
    draw(true);
    refreshControls();
  }
  function restart() {
    finished = false;
    skipping = false;
    root.dataset.fallback = 'false';
    if (film.error) film.load();
    try { film.currentTime = 0; } catch { /* Playback starts at zero after reloading. */ }
    wanted = true;
    showNote();
    draw(true);
    refreshControls();
    requestPlay();
  }
  film.addEventListener('playing', () => {
    if (finished) { film.pause(); return; }
    root.dataset.videoReady = 'true';
    clearTimeout(errorTimer);
    showNote();
    refreshControls();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(paintWhilePlaying);
  }, listen);
  film.addEventListener('canplay', () => {
    clearTimeout(errorTimer);
    if (finished) return;
    if (wanted && film.paused) requestPlay();
    else if (!film.error && filmNote.textContent?.startsWith('영상을 불러오지')) { showNote(); refreshControls(); }
  }, listen);
  film.addEventListener('timeupdate', () => draw(), listen);
  film.addEventListener('seeked', () => { if (!film.error) root.dataset.videoReady = 'true'; draw(); }, listen);
  film.addEventListener('pause', () => { cancelAnimationFrame(frame); draw(); refreshControls(); }, listen);
  film.addEventListener('ended', () => finish(false), listen);
  film.addEventListener('volumechange', refreshSound, listen);
  film.addEventListener('error', () => {
    root.dataset.videoReady = 'false';
    updateTimeline();
    if (!finished) scheduleLoadError();
  }, listen);
  function startWithAudio() {
    if (!awaitingStart || finished) return;
    awaitingStart = false;
    wanted = true;
    if (film.error) film.load();
    setMuted(false);
    showNote();
    requestPlay();
  }
  root.addEventListener('click', event => {
    if (!event.isTrusted || !awaitingStart || (event.target                  )?.closest('button,a,input')) return;
    startWithAudio();
  }, {signal: event.signal, capture: true});
  sound.addEventListener('click', () => {
    if (awaitingStart) { startWithAudio(); return; }
    const wasMuted = film.muted;
    setMuted(!wasMuted);
    if (wasMuted && !finished && wanted) requestPlay();
  }, listen);
  pause.addEventListener('click', () => {
    if (awaitingStart) { startWithAudio(); return; }
    if (!film.paused) { wanted = false; film.pause(); }
    else if (film.error) restart();
    else { wanted = true; requestPlay(); }
  }, listen);
  skip.addEventListener('click', () => { finish(true); title.focus({preventScroll: true}); }, listen);
  window.addEventListener('hashchange', () => { senderName = nameFromLink(); greet(); }, listen);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!film.paused) film.pause(); }
    else if (wanted) requestPlay();
  }, listen);
  setMuted(true);
  updateTimeline();
  draw();
  refreshControls();
  sound.disabled = pause.disabled = skip.disabled = false;
  return () => { disposed = true; event.abort(); clearTimeout(errorTimer); cancelAnimationFrame(frame); cueAnimation?.cancel(); film.pause(); };
}

const card = document.querySelector('.card');
if (card) mount(card);
