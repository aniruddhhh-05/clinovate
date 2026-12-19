  // Nav: mark the link for the section currently in view (last section whose top has passed 40% of the screen).
  // Performance (Dec 7): section positions are measured once (load / resize / page-height change) and the scroll
  // handler only compares numbers — it never reads layout, so it can't force a style/layout pass mid-animation —
  // and the links are only touched when the current section actually changes.
  (function(){
    // Links are written "/#about" so they also work from other pages; only the part after "#" names the section
    var hashOf=function(a){ var h=a.getAttribute('href'), i=h.indexOf('#'); return i<0?'':h.slice(i); };
    var links=[].slice.call(document.querySelectorAll('.nav-link[href*="#"]')).filter(function(a){ return hashOf(a).length>1; });
    var pairs=links.map(function(a){ return [document.getElementById(hashOf(a).slice(1)),a]; }).filter(function(p){ return p[0]; });
    if(!pairs.length) return;
    var spans=[], ticking=false, cur;
    function measure(){ var y=window.scrollY; spans=pairs.map(function(p){ var r=p[0].getBoundingClientRect(); return [r.top+y, r.bottom+y, p[1]]; }); }
    function update(){ ticking=false; var line=window.scrollY+window.innerHeight*0.4, next=null;
      for(var k=0;k<spans.length;k++){ if(spans[k][0]<=line && spans[k][1]>line) next=spans[k][2]; }
      if(next===cur) return; cur=next;
      links.forEach(function(l){ var on=l===cur; l.classList.toggle('is-current',on); if(on) l.setAttribute('aria-current','true'); else l.removeAttribute('aria-current'); }); }
    // not while the page is still loading (each reading would lay the half-loaded page out on the spot): the first
    // measuring is queued for once the content has been painted, at the end of this script
    function remeasure(){ if(window.__sk && !window.__sk.done) return; measure(); update(); }
    window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } },{passive:true});
    var rz=0; function later(){ clearTimeout(rz); rz=setTimeout(remeasure,150); }
    window.addEventListener('resize',later); window.addEventListener('load',remeasure);
    if('ResizeObserver' in window) new ResizeObserver(later).observe(document.body);
    (window.__sk && window.__sk.idle || setTimeout)(remeasure);   // first measured once the page has been painted (BaseLayout)
  })();
