(() => {
  const sky = document.querySelector(".night-sky");
  if (!sky || sky.childElementCount) return;

  // A tiny stationary grain tile avoids redrawing noise on every frame.
  const tile = document.createElement("canvas");
  tile.width = tile.height = 144;
  const ctx = tile.getContext("2d");
  if (ctx) {
    const pixels = ctx.createImageData(144, 144);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const shade = Math.random() * 255;
      pixels.data.set([shade, shade, shade, 255], i);
    }
    ctx.putImageData(pixels, 0, 0);
    sky.style.setProperty("--grain", "url(" + tile.toDataURL() + ")");
  }

  const range = (min, max) => min + Math.random() * (max - min);
  for (let i = 0; i < 40; i++) {
    const star = document.createElement("i");
    const duration = range(5, 12);
    star.style.left = range(1, 99) + "%";
    star.style.top = range(8, 95) + "%";
    star.style.width = range(1.3, 3.1) + "px";
    star.style.animationDuration = duration + "s";
    star.style.animationDelay = -duration * Math.random() + "s";
    sky.appendChild(star);
  }
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const banner = sky.parentElement;
  let visible = true;
  function sync() {
    const active = visible && !document.hidden && !motion.matches;
    sky.classList.toggle("paused", !active);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(banner);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  sync();
})();
