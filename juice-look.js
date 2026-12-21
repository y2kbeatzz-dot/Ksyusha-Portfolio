(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const wall = byId('kxJuiceWallpaper'), dialog = byId('kxJuiceWarning'), toggle = byId('kxJuiceToggle');
  const status = byId('kxJuiceStatus'), soundButton = byId('kxJuiceSound');
  if (!wall || !dialog || !toggle || !soundButton) return;
  const video = 'AswIlgs0RYY', youtube = 'https://www.youtube-nocookie.com';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = () => document.body.dataset.look === 'juice';
  let frame = null, timer = 0, audible = false, ready = false;

  function command(func, args = []) {
    frame?.contentWindow?.postMessage(JSON.stringify({event:'command',func,args}), youtube);
  }
  function sync() {
    toggle.textContent = frame ? 'Turn wallpaper off' : 'Play wallpaper';
    toggle.disabled = reduced.matches;
    soundButton.hidden = !ready;
    soundButton.textContent = audible ? 'Mute wallpaper' : 'Sound on';
    soundButton.setAttribute('aria-pressed', String(audible));
  }
  function stop(message = '') {
    clearTimeout(timer);
    ready = false;
    audible = false;
    frame?.remove();
    frame = null;
    wall.hidden = true;
    document.body.removeAttribute('data-juice-video');
    status.textContent = message;
    sync();
  }
  function start(withSound) {
    if (!active() || reduced.matches || !dialog.open) return;
    dialog.close();
    audible = withSound;
    ready = false;
    const next = document.createElement('iframe');
    next.title = 'Drive Me Crazy by Juice WRLD, video wallpaper';
    next.tabIndex = -1;
    next.allow = 'autoplay; encrypted-media';
    next.referrerPolicy = 'strict-origin-when-cross-origin';
    const q = new URLSearchParams({
      autoplay:'1',controls:'0',disablekb:'1',enablejsapi:'1',playsinline:'1',loop:'1',
      playlist:video,rel:'0',mute:withSound?'0':'1'
    });
    if (location.protocol === 'https:' || location.protocol === 'http:') q.set('origin', location.origin);
    next.addEventListener('load', () => {
      if (frame !== next) return;
      next.contentWindow?.postMessage(JSON.stringify({event:'listening',id:'kxJuiceVideo'}), youtube);
      for (const name of ['onReady','onStateChange','onError','onAutoplayBlocked']) command('addEventListener',[name]);
    });
    frame = next;
    next.src = youtube + '/embed/' + video + '?' + q;
    wall.hidden = false;
    wall.append(next);
    status.textContent = 'Loading the YouTube wallpaper…';
    timer = setTimeout(() => {
      if (frame === next && !ready) stop('The wallpaper didn’t start. Try again or open the track on YouTube.');
    }, 16000);
    sync();
  }
  addEventListener('message', event => {
    if (!frame || event.origin !== youtube || event.source !== frame.contentWindow) return;
    let msg = event.data;
    if (typeof msg === 'string') { try { msg = JSON.parse(msg); } catch { return; } }
    if (!msg || typeof msg !== 'object') return;
    if (msg.event === 'onError') return stop('This video can’t play as wallpaper. Open the track on YouTube instead.');
    if (msg.event === 'onAutoplayBlocked') return stop('Your browser blocked wallpaper playback. Try Play muted or open YouTube.');
    if (msg.event === 'onReady') { command(audible ? 'unMute' : 'mute'); command('playVideo'); }
    const state = msg.event === 'onStateChange' ? msg.info : msg.info?.playerState;
    if (state === 1) {
      clearTimeout(timer);
      ready = true;
      document.body.setAttribute('data-juice-video','');
      status.textContent = '';
      sync();
    }
  });
  toggle.addEventListener('click', () => {
    if (!active() || reduced.matches) return;
    if (frame) { stop(); return; }
    if (!dialog.open) dialog.showModal();
  });
  soundButton.addEventListener('click', () => {
    if (!ready) return;
    audible = !audible;
    command(audible ? 'unMute' : 'mute');
    sync();
  });
  dialog.querySelector('[data-juice-cancel]').addEventListener('click', () => dialog.close());
  dialog.querySelectorAll('[data-juice-play]').forEach(button => {
    button.addEventListener('click', () => start(button.dataset.juicePlay === 'sound'));
  });
  document.addEventListener('kx-look-change', () => {
    if (!active()) { if (dialog.open) dialog.close(); stop(); }
    else sync();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && frame) stop('Wallpaper paused while you were away.');
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) { if (dialog.open) dialog.close(); stop('Wallpaper is off while Reduce Motion is enabled.'); }
    else stop();
  });
  if (reduced.matches) stop('Wallpaper is off while Reduce Motion is enabled.');
  else sync();
})();
