  // Motion: hero stagger on load, reveal-on-scroll elsewhere.
  // Starts when the loading skeleton hands the page over (window.__sk, see scripts/skeleton.js), so the stagger plays as
  // the content appears instead of behind the skeleton.
  (function(){
   function start(){
    var hero=[].slice.call(document.querySelectorAll('[data-hero]'));
    hero.forEach(function(el,i){ setTimeout(function(){ el.classList.add('in'); }, 80*i); });
    var items=[].slice.call(document.querySelectorAll('[data-reveal]'));
    if(!('IntersectionObserver' in window)){ items.forEach(function(el){ el.classList.add('in'); }); return; }
    var io=new IntersectionObserver(function(entries){
      entries.filter(function(e){ return e.isIntersecting; }).forEach(function(e,i){
        setTimeout(function(){ e.target.classList.add('in'); }, 60*i); io.unobserve(e.target);
      });
    },{threshold:0.15});
    items.forEach(function(el){ io.observe(el); });
   }
   if(window.__sk) window.__sk.then(start); else start();
  })();
