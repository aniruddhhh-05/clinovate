  // Section rail (as on the main site's home page): marks the section in view, fills the track with the scroll position, and steps aside over the footer.
  // Same approach as nav-current.js: positions are measured once (load / resize / page-height change) and the scroll handler
  // only compares numbers, so it never reads layout while the page is moving.
  // A section counts as reached when its top passes 40% of the screen (the rule the nav uses); the first one is reached at the top of the page.
  (function(){
    var rail=document.querySelector('[data-srail]'); if(!rail) return;
    var stops=[].slice.call(rail.querySelectorAll('.srail-stop'))
      .map(function(a){ return [a, document.getElementById(a.getAttribute('href').slice(1))]; })
      .filter(function(p){ return p[1]; });
    if(stops.length<2) return;
    var now=rail.querySelector('[data-srail-now]'), footer=document.querySelector('body > footer');
    var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var marks=[], offAt=Infinity, cur=-1, off=null, lastP='', ticking=false;

    function measure(){
      var y=window.scrollY, vh=window.innerHeight;
      var end=Math.max(0, document.documentElement.getBoundingClientRect().bottom + y - vh);   // furthest the page can scroll
      marks=stops.map(function(p,k){ return k===0 ? 0 : Math.min(end, Math.max(0, p[1].getBoundingClientRect().top + y - vh*0.4)); });
      // scroll position at which the footer's top edge comes within 24px of the rail's lower end
      offAt=footer ? footer.getBoundingClientRect().top + y - rail.getBoundingClientRect().bottom - 24 : Infinity;
    }
    function update(){
      ticking=false;
      var y=window.scrollY, last=marks.length-1, i=0, t=0;
      for(var k=1;k<=last;k++){ if(y>=marks[k]-1) i=k; }
      if(i<last){ var span=marks[i+1]-marks[i]; t=span>0 ? Math.max(0, Math.min(1, (y-marks[i])/span)) : 1; }
      var p=((i+t)/last).toFixed(4);
      if(p!==lastP){ lastP=p; rail.style.setProperty('--srail-p', p); }
      var o=y>=offAt; if(o!==off){ off=o; rail.classList.toggle('is-off', o); }
      if(i===cur) return;
      var first=cur<0; cur=i;
      stops.forEach(function(s,k){
        s[0].classList.toggle('is-done', k<i); s[0].classList.toggle('is-now', k===i);
        if(k===i) s[0].setAttribute('aria-current','location'); else s[0].removeAttribute('aria-current');
      });
      if(now){
        now.textContent=stops[i][0].querySelector('.srail-name').textContent;
        if(!first && !reduce && now.animate) now.animate([{opacity:0},{opacity:1}], {duration:320, easing:'cubic-bezier(.16,1,.3,1)'});
      }
    }
    // not while the page is still loading (each reading would lay the half-loaded page out on the spot): the first
    // measuring is queued for once the content has been painted, at the end of this script
    function remeasure(){ if(window.__sk && !window.__sk.done) return; measure(); update(); }
    window.addEventListener('scroll', function(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } }, {passive:true});
    var rz=0; function later(){ clearTimeout(rz); rz=setTimeout(remeasure,150); }
    window.addEventListener('resize', later); window.addEventListener('load', remeasure);
    if('ResizeObserver' in window) new ResizeObserver(later).observe(document.body);
    (window.__sk && window.__sk.idle || setTimeout)(remeasure);   // first measured once the page has been painted (BaseLayout)
  })();
