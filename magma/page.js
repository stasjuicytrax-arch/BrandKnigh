const glassMap = document.querySelector('#magma-glass-map');
const chrome = document.querySelector('.hero__object');

if (glassMap && /Chrome\/|Edg\/|YaBrowser\//.test(navigator.userAgent) &&
    CSS.supports('backdrop-filter', 'url(#magma-glass)')) {
  // The Digital Events displacement map keeps the middle of the nav undistorted.
  const map = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
    <defs>
      <linearGradient id="x"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
      <linearGradient id="y" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient>
      <filter id="bezel"><feGaussianBlur stdDeviation="10.67"/></filter>
    </defs>
    <rect width="256" height="256" fill="url(#x)"/>
    <rect width="256" height="256" fill="url(#y)" style="mix-blend-mode:screen"/>
    <rect x="32" y="32" width="192" height="192" rx="32" fill="#808000" filter="url(#bezel)"/>
  </svg>`;
  glassMap.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(map));
  document.documentElement.classList.add('glass-refraction');
}

if (chrome && 'IntersectionObserver' in window) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let loaded = false;
  let spent = false;
  let elapsed = 0;
  let lastFrame;
  let frame = 0;
  let sculpture;
  const duration = 3900;

  const shouldPlay = () => visible && !document.hidden && !motion.matches && !spent;

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = undefined;
  }

  function play(time) {
    frame = 0;
    if (!shouldPlay()) return;

    elapsed += lastFrame === undefined ? 0 : Math.min(time - lastFrame, 50);
    lastFrame = time;
    const progress = Math.min(elapsed / duration, 1);
    sculpture.draw(progress);
    chrome.classList.add('is-rendered');

    if (progress === 1) {
      spent = true;
      observer.disconnect();
      sculpture.dispose();
      chrome.classList.remove('is-rendered');
      return;
    }

    frame = requestAnimationFrame(play);
  }

  async function sync() {
    if (!shouldPlay()) {
      pause();
      if (motion.matches) chrome.classList.remove('is-rendered');
      return;
    }

    if (!loaded) {
      loaded = true;
      try {
        const { makeSculpture } = await import('./art.js');
        if (!shouldPlay()) {
          loaded = false;
          return;
        }
        sculpture = makeSculpture(chrome.querySelector('canvas'), Math.min(devicePixelRatio, 1.65));
      } catch {
        spent = true;
        return;
      }
    }

    if (sculpture && !frame && shouldPlay()) frame = requestAnimationFrame(play);
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    void sync();
  }, { threshold: .12 });
  observer.observe(chrome);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  chrome.querySelector('canvas').addEventListener('webglcontextlost', () => {
    spent = true;
    pause();
    observer.disconnect();
    sculpture?.dispose();
    chrome.classList.remove('is-rendered');
  });
}
