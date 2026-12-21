  // One section per screen (desktop, held landscape): sections marked .pg-screen are one screen tall (pages.css). When a
  // section's content is still a little taller than the screen (short laptops), this shrinks it to fit, as the main site's
  // home page does for its Platforms section, but never below 86%, so text stays readable; past that the section just runs
  // taller. It uses CSS zoom on the section's content wrapper, which resizes the layout too, so nothing else has to adjust.
  // Measured after the page has been painted (window.__sk.idle, BaseLayout) and again on resize; never while scrolling.
  (function(){
    var mq=window.matchMedia('(min-width:1024px) and (orientation:landscape)');
    var boxes=[].slice.call(document.querySelectorAll('main > section.pg-screen > div')).filter(function(b){ return !b.closest('[hidden]'); });
    if(!boxes.length) return;
    var SNAP=80;   // html scroll-padding-top: where scrolling settles a section's top
    function fit(){
      if(window.__sk && !window.__sk.done) return;
      boxes.forEach(function(b){ b.style.zoom=''; });
      if(!mq.matches) return;
      var room=window.innerHeight/(window.__uiZoom||1)-SNAP;
      var need=boxes.map(function(b){ return b.offsetHeight; });   // all read first, then all written: one layout pass
      boxes.forEach(function(b,k){ var z=Math.max(.86, Math.min(1, room/need[k])); if(z<.995) b.style.zoom=z.toFixed(3); });
    }
    var t=0; function later(){ clearTimeout(t); t=setTimeout(fit,150); }
    window.addEventListener('resize', later);
    window.addEventListener('load', later);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(later);
    (window.__sk && window.__sk.idle || setTimeout)(fit);
  })();
