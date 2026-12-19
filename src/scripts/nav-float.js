// Header: switches to its compact "floating" state once the page is scrolled (shorter bar, stronger shadow).
(function(){
  var nav=document.querySelector('[data-nav]'); if(!nav) return;
  var floating=false;
  function update(){
    var f=window.scrollY>80;
    if(f===floating) return;
    floating=f; nav.classList.toggle('is-float',f);
  }
  // once per frame at most (Dec 7 perf): reading scrollY inside every raw scroll event could force layout mid-animation
  var ticking=false;
  window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(function(){ ticking=false; update(); }); } },{passive:true});
  // first check in the first frame, where the page is laid out anyway (read now, scrollY lays out the half-loaded page)
  requestAnimationFrame(update);
})();
