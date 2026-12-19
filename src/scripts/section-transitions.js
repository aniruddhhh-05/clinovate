  // Section transitions (A–D). Tags each section's parts once, then drives the chosen mode.
  (function(){
    var root=document.documentElement, reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var secs=[].slice.call(document.querySelectorAll('main > section')).filter(function(s){ return !s.hidden; });
    var SEL='p.uppercase, h2, h2 ~ p, h2 ~ ul, .self-end > p, [role=tablist], .plat-panels, .ab-a-row, article:not([data-reveal]), form, ul.space-y-6, .mt-14 > article, .relative.grid > h2, .relative.grid > p, .relative.grid > div';
    secs.forEach(function(s,si){
      if(si===0) return; // hero has its own entrance
      var items=[].slice.call(s.querySelectorAll(SEL)).filter(function(el){ return !el.closest('[data-reveal]') && !el.closest('.sx-i') && !el.closest('[data-no-sx]'); });   // data-no-sx: parts with their own motion
      items.forEach(function(el,k){ el.classList.add('sx-i'); el.style.setProperty('--sxi',Math.min(k,8)); });
      var head=s.querySelector('h2'); if(head){ var hb=head.parentElement; hb.classList.add('sx-head'); }
      s.classList.add('sx-sheet'); s.style.zIndex=si+1;
      var dim=document.createElement('div'); dim.className='sx-dim'; dim.setAttribute('aria-hidden','true'); s.appendChild(dim);
    });
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) e.target.classList.add('sx-in'); }); },{threshold:0.12});
      secs.forEach(function(s){ io.observe(s); });
    } else secs.forEach(function(s){ s.classList.add('sx-in'); });
    function mode(){ return root.classList.contains('sx-b')?'b':root.classList.contains('sx-c')?'c':root.classList.contains('sx-d')?'d':root.classList.contains('sx-a')?'a':''; }
    // Performance: the window and the sections are only measured in the modes that use them (b, c, d). Mode a, the one on
    // the site, needs no positions, and on a phone each reading made the browser lay the half-loaded page out on the spot.
    function stickTops(){ var m=mode(), vh=m==='b' ? window.innerHeight/(window.__uiZoom||1) : 0;   // layout px, like offsetHeight (page zoom on large monitors)
      secs.forEach(function(s){
      if(m!=='b'){ s.style.top=''; return; }
      var top=Math.min(0, vh - s.offsetHeight);
      // About's timeline must reach 03 before the section pins, so pin it a little later
      var list=s.querySelector('.ab-a-list');
      if(list){ var last=list.querySelector('.ab-a-row:last-child .ab-node'), sr=s.getBoundingClientRect(), nr=last.getBoundingClientRect();
        var nodeInSec=nr.top-sr.top+nr.height/2; top=Math.min(top, vh*0.55 - nodeInSec - 24); }
      s.style.top=top+'px'; }); }
    var ticking=false;
    function update(){ ticking=false; var m=mode(); if(reduce || !/^[bcd]$/.test(m)) return; var vh=window.innerHeight;
      secs.forEach(function(s,si){ var r=s.getBoundingClientRect();
        if(m==='c'){ var t=Math.max(0,Math.min(1,(vh - r.top)/(vh*0.65))); s.style.setProperty('--sxp', si===0?1:t.toFixed(3)); }
        if(m==='d'){ var q=(r.top + r.height/2 - vh/2)/vh; s.style.setProperty('--sxq', Math.max(-1.2,Math.min(1.2,q)).toFixed(3)); }
        if(m==='b'){ var nxt=secs[si+1], d=s.querySelector('.sx-dim'); if(d){ var cover=nxt? Math.max(0,Math.min(1,(vh - nxt.getBoundingClientRect().top)/vh)) : 0; d.style.setProperty('--sxdim',(cover*0.18).toFixed(3)); } }
      }); }
    window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } },{passive:true});
    window.addEventListener('resize',function(){ stickTops(); update(); });
    window.__sxApply=function(){ secs.forEach(function(s){ s.style.removeProperty('--sxp'); s.style.removeProperty('--sxq'); var d=s.querySelector('.sx-dim'); if(d) d.style.setProperty('--sxdim',0); }); stickTops(); update(); };
    stickTops(); update();
  })();
