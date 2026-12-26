// Timing functions from doorlessai/explainer-video, core/runtime/motion.js.
// Copyright 2026 Crazy Mei. MIT license in src/explainer-video.LICENSE.txt.
(() => {
  function clamp(v, min = 0, max = 1) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function invLerp(a, b, v) {
    if (Math.abs(b - a) < 1e-9) return 0;
    return clamp((v - a) / (b - a), 0, 1);
  }
  function smootherstep(edge0, edge1, x) {
    const t = invLerp(edge0, edge1, x);
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  const actions = document.querySelector(".departure-actions, .sp-ctas, .rp-hero__ctas, .route-hero .btn-whatsapp");
  const sticky = document.querySelector(".mobile-cta");
  if (sticky && actions) {
    new IntersectionObserver(([entry]) => {
      sticky.classList.toggle("is-redundant", entry.intersectionRatio >= .8);
    }, {rootMargin:"-64px 0px -84px",threshold:.8}).observe(actions);
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!Element.prototype.animate) return;
  const active = new Set();
  function animate(node, frames, options, cleanup) {
    if (reduced.matches) return;
    const animation = node.animate(frames, options);
    active.add(animation);
    animation.onfinish = animation.oncancel = () => {
      active.delete(animation);
      cleanup?.();
    };
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) active.forEach(animation => animation.cancel());
  });

  function travel(path, marker, duration, cleanup) {
    const length = path.getTotalLength();
    const isCar = marker.classList.contains('car');
    const frames = Array.from({length:61}, (_, i) => {
      const t = smootherstep(0, 60, i);
      const p = path.getPointAtLength(length * (isCar ? lerp(.1, .88, t) : t));
      return {transform:'translate(' + (p.x - (isCar ? 0 : 12)) + 'px,' + (p.y - (isCar ? 0 : 40)) + 'px)'};
    });
    animate(marker, frames, {duration}, cleanup);
  }

  const picker = document.querySelector('.journey-picker');
  if (picker) {
    function drive() {
      travel(picker.querySelector('.drive path'), picker.querySelector('.car'), 1500);
    }
    drive();
    // React replaces the keyed SVG only when the destination changes.
    new MutationObserver(drive).observe(picker, {childList:true});
  }
  const path = document.querySelector('.trip-track path');
  function traceRoute() {
    if (reduced.matches) return;
    path.parentNode.querySelector('.travelling-dot')?.remove();
    const marker = path.nextElementSibling.cloneNode();
    marker.classList.add('travelling-dot');
    marker.setAttribute('r', '4');
    path.parentNode.append(marker);
    travel(path, marker, 1800, () => marker.remove());
  }

  if (path) {
    traceRoute();
    const scene = document.querySelector('#rajasthan-view');
    if (scene) new MutationObserver(traceRoute).observe(scene, {attributes:true, attributeFilter:['hidden'], subtree:true});
  }

  const reveal = new IntersectionObserver(entries => {
    let delay = 0;
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      if (reduced.matches) continue;
      if (target.matches('.rp-stop-connector')) {
        const axis = matchMedia('(max-width:768px)').matches ? 'Y' : 'X';
        animate(target, [{transform:'scale'+axis+'(0)'}, {transform:'none'}],
          {duration:380, delay, easing:'ease-out', fill:'backwards'});
      } else animate(target, [{transform:'translateY(12px)',opacity:.45},{transform:'none',opacity:1}],
        {duration:460,delay, easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'});
      delay = Math.min(delay + 70, 210);
    }
  }, {threshold: .08});
  document.querySelectorAll('.vehicle-card,.route-card,.rp-stop,.rp-stop-connector,.sp-fc,.about-value-card').forEach(el => reveal.observe(el));
})();
