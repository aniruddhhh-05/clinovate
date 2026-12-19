// Pauses CSS animations inside page sections that are off screen, so their
// looping keyframes stop restyling the page every frame while you scroll.
(function(){
  if(!('IntersectionObserver' in window)) return;
  var els=document.querySelectorAll('main > section, main > div, body > footer, footer');
  if(!els.length) return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ e.target.toggleAttribute('data-off', !e.isIntersecting); });
  },{rootMargin:'150px 0px'});
  els.forEach(function(el){ io.observe(el); });
})();
