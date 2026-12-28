  // Motion: reveal-on-scroll. The hero ([data-hero]) has no entrance: its text shows with the first paint.
  // Starts when the loading skeleton hands the page over (window.__sk, see scripts/skeleton.js), so reveals
  // do not compete with the page loading.
  (function(){
   function start(){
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
