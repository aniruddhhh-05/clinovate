// Home: About us card (#about). Folder tabs rotate Vision → Mission → Approach every 7s while the card is on screen;
// a click jumps and the rotation carries on from there. With reduced motion it still rotates, just without the animations.
// All panels share one height (CSS grid stacking), so the card doesn't jump when the tab switches.
(function(){
  var root=document.querySelector('.ab3-card'); if(!root) return;
  var tabs=[].slice.call(root.querySelectorAll('[data-rt]')), ps=[].slice.call(root.querySelectorAll('[data-rp]')),
      cur=0, timer=null, seen=!('IntersectionObserver' in window), MS=7000;
  function sel(i,focus){
    cur=i;
    tabs.forEach(function(t,j){ var on=j===i; t.setAttribute('aria-selected',on); t.tabIndex=on?0:-1; });
    ps.forEach(function(p,j){ p.hidden=j!==i; });
    var bar=tabs[i].parentNode;
    if(bar.scrollWidth>bar.clientWidth){ bar.scrollTo({left:Math.max(0,tabs[i].offsetLeft-bar.clientWidth/2+tabs[i].offsetWidth/2),behavior:'smooth'}); }
    if(focus) tabs[i].focus();
    run();
  }
  function run(){
    clearTimeout(timer); root.classList.remove('is-run');
    if(!seen||document.hidden) return;
    void root.offsetWidth; root.classList.add('is-run');
    timer=setTimeout(function(){ sel((cur+1)%tabs.length); },MS);
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){ sel(i); });
    t.addEventListener('keydown',function(e){
      var n=e.key==='ArrowRight'?(i+1)%tabs.length:e.key==='ArrowLeft'?(i-1+tabs.length)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;
      if(n<0) return; e.preventDefault(); sel(n,true);
    });
  });
  document.addEventListener('visibilitychange',run);
  if(!seen){ new IntersectionObserver(function(es){ seen=es[0].isIntersecting; run(); },{threshold:0.2}).observe(root); }

  // Equal panel heights come from CSS (panels share one grid cell, see about-card.css).
  run();
})();
