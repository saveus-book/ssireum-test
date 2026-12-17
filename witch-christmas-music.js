/*
 * Music: Jingle Bells (James Lord Pierpont, 1857; public-domain song).
 * Historical reference: https://www.loc.gov/item/2023812429/
 * New synthesized arrangement and recording, with no third-party recordings or samples.
 * New audio is made available under CC0 1.0 Universal:
 * https://creativecommons.org/publicdomain/zero/1.0/
 */
(() => {
  const track = new URL('witch-christmas-jingle-bells.mp3', document.currentScript.src);
  const root = document.querySelector('#root, #card');
  if (!root) return;
  const opening = '.witch-star:not(:disabled), [data-action="star"], [data-action="play"]';

  function mount() {
    const stage = root.querySelector('.witch-theatre, .witch-stage');
    if (!stage) return false;

    const css = document.createElement('style');
    css.textContent = `
      @font-face { font-family:WitchAudioPaper; src:url("./witch-3d-assets/paperlogy-ISK7YUMG.woff2") format("woff2"); font-weight:100 900; font-display:swap; }
      .witch-theatre > .witch-scene-caption {
        position:absolute; z-index:1; inset:auto 14px 28px; display:grid; justify-items:center;
        margin:0; color:#fff3dd; text-align:center; pointer-events:none;
      }
      .witch-scene-caption[hidden] { display:none; }
      .witch-scene-caption span {
        box-sizing:border-box; max-width:100%; border:1px solid #ffd8a26b; border-radius:14px;
        background:#201832e8; text-shadow:0 1px 5px #110d1f; padding:6px 12px;
        font:750 clamp(13px, 4cqw, 16px)/1.37 WitchPaper, Apple SD Gothic Neo, sans-serif;
        overflow-wrap:anywhere; word-break:keep-all;
      }
      .witch-scene-caption[data-signature="true"] { inset:60px 14px auto; }
      .witch-scene-caption[data-signature="true"] span {
        color:#ffe1a3; font:750 clamp(16px, 5cqw, 22px)/1.27 WitchPaperDisplay, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
      }
      .witch-bgm-row { display:flex; justify-content:flex-end; margin:0 0 6px; }
      .witch-theatre > .witch-bgm-button { position:absolute; z-index:2; right:9px; top:8px; }
      .witch-theatre[data-phase="paused"] > .witch-paused { top:56px; }
      button.witch-bgm-button, .witch-shell button.witch-bgm-button {
        display:inline-flex; align-items:center; justify-content:center; gap:6px;
        min-width:44px; min-height:44px; padding:5px 11px; border-radius:999px;
        border:1px solid #ffe7b894; background:#211a37; color:#ffedcb;
        font-family:inherit; font-size:12px; font-weight:750;
        line-height:1.2; white-space:nowrap; cursor:pointer; touch-action:manipulation;
      }
      .witch-shell button.witch-bgm-button { font-family:WitchAudioPaper, system-ui, sans-serif; }
      button.witch-bgm-button:hover { background:#39254c; }
      button.witch-bgm-button:focus-visible { outline:2px solid #ffd991; outline-offset:2px; }
      .witch-bgm-button svg { width:16px; height:16px; flex:none; }
      .witch-bgm-button .witch-bgm-waves, .witch-bgm-button[data-playing="true"] .witch-bgm-cross { display:none; }
      .witch-bgm-button[data-playing="true"] .witch-bgm-waves { display:initial; }
      /* Hide the optional instant-greeting controls and both card footers. */
      .witch-demo:has(.witch-theatre[data-phase="ready"]) .witch-ctrl .witch-quiet { display:none!important; }
      .witch-stage-actions [data-action="skip"] { display:none!important; }
      .file-closing, .witch-end { display:none!important; }
    `;
    document.head.append(css);

    const audio = document.createElement('audio');
    audio.id = 'witch-bgm-audio';
    audio.preload = 'metadata';
    audio.loop = true;
    audio.src = track.href;
    audio.hidden = true;
    document.body.append(audio);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'witch-bgm-button';
    button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3Z"/><path class="witch-bgm-cross" d="m16 9 5 6m0-6-5 6"/><path class="witch-bgm-waves" d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg><span></span>`;
    const label = button.querySelector('span');
    const update = () => {
      const active = !audio.paused && !audio.error;
      button.dataset.playing = String(active);
      label.textContent = active ? '음악 끄기' : '음악 켜기';
    };
    update();
    for (const event of ['play', 'playing', 'pause', 'ended', 'error']) audio.addEventListener(event, update);

    if (stage.matches('.witch-theatre')) {
      stage.append(button);
      mountSceneCaptions(stage);
    } else {
      const row = document.createElement('div');
      row.className = 'witch-bgm-row';
      row.append(button);
      stage.before(row);
    }

    let openingHandled = false;
    function play() {
      if (audio.error) audio.load();
      // Invoke play directly during the trusted click, before any async work.
      audio.play().catch(update);
      update();
    }
    button.addEventListener('click', () => {
      openingHandled = true;
      if (audio.paused) play();
      else audio.pause();
    });
    stage.addEventListener('click', event => {
      if (openingHandled || !(event.target instanceof Element) || !event.target.closest(opening)) return;
      openingHandled = true;
      play();
    }, { capture: true });
    window.addEventListener('pagehide', () => audio.pause());
    return true;
  }

  function mountSceneCaptions(stage) {
    const progressBar = stage.querySelector('.witch-timeline span');
    const overlay = document.createElement('p');
    overlay.className = 'witch-scene-caption';
    // The permanent letter below the scene repeats the greetings for assistive technology.
    overlay.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    const text = document.createElement('span');
    overlay.append(text);
    stage.append(overlay);

    function refresh() {
      const phase = stage.dataset.phase;
      let line = '';
      if (phase === 'done') {
        const letterSignature = root.querySelector('.witch-letter .witch-signato')?.textContent || '';
        const person = letterSignature.match(/^사랑을 담아, (.+)$/u)?.[1];
        line = person ? `${person} 드림` : (letterSignature || '땅콩마녀 드림');
      } else if (phase === 'playing' || phase === 'paused') {
        // Use the actual scene clock so the words pause and replay with the scene.
        const progress = Number(progressBar?.style.transform.match(/^scaleX\(([\d.]+)\)$/)?.[1] ?? 0);
        if (progress >= 0.12 && progress < 0.39) line = '올해도 정말 수고했어요.';
        if (progress >= 0.52 && progress < 0.81) line = '마음까지 따뜻한 밤이길.';
      }
      if (text.textContent !== line) text.textContent = line;
      if (overlay.hidden !== !line) overlay.hidden = !line;
      if (overlay.dataset.signature !== String(phase === 'done')) overlay.dataset.signature = String(phase === 'done');
    }

    const observer = new MutationObserver(refresh);
    observer.observe(stage, { attributes: true, attributeFilter: ['data-phase'] });
    if (progressBar) observer.observe(progressBar, { attributes: true, attributeFilter: ['style'] });
    refresh();
  }

  if (!mount()) {
    const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
    observer.observe(root, { childList: true, subtree: true });
  }
})();
