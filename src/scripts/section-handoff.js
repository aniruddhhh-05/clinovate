  // Section hand-off (desktop, every page): the hero's exit, applied to every other section.
  // While a section scrolls away, three things happen (CSS: "section hand-off" block in global.css):
  //   - its content dissolves into the section's own colour as it passes under the nav (.sh-veil),
  //   - a soft shadow gathers along its lower edge, where the next section slides over it (.sh-seam),
  //   - once less than about half of it is left on screen, its content falls back a little (smaller, fainter).
  // This script adds the two overlays to each section and writes two values on it while it is leaving:
  //   --sp  0 → 1, how far the hand-off has run     --sy  px from the section's top down to the nav's lower edge
  // --sp is the smaller of "how far the section's top is above the nav" and "how far its lower edge is above the
  // bottom of the screen" (both in screens), so nothing shows at the top of a page, or half-way through a long section.
  // Opt-outs on the <section>: data-handoff="own" (has its own exit: the home hero), data-handoff="plain" (no dissolve
  // under the nav: sections with something pinned there). Sections taller than 1.6 screens skip the fall-back.
  // Sections holding a dark card skip the dissolve and the fall-back (found by the script: see "Dark cards" below).
  // Positions are measured once (load / resize / page-height change); the scroll handler only compares numbers.
  // Off on phones and tablets and for prefers-reduced-motion: there the overlays are not even added, and nothing is
  // measured. The first measuring waits until the page has been painted (window.__sk.idle, BaseLayout).
  (function(){
    var mq=window.matchMedia('(min-width:1024px) and (prefers-reduced-motion: no-preference)');
    var NAV=62;   // lower edge of the floating nav, layout px
    var secs=[].slice.call(document.querySelectorAll('main > section')).filter(function(s){ return !s.hidden && s.getAttribute('data-handoff')!=='own'; });
    if(!secs.length) return;

    // a solid background colour as [r,g,b], 'img' for a gradient / picture, or null when the element paints none
    function paint(el){
      var cs=getComputedStyle(el); if(cs.backgroundImage!=='none') return 'img';
      var m=cs.backgroundColor.match(/^rgba?\(([^)]+)\)$/); if(!m) return null;
      var p=m[1].split(/[,\s\/]+/).map(parseFloat), a=p.length>3 ? p[3] : 1;
      return a<=0 ? null : a<0.98 ? 'img' : p.slice(0,3);
    }
    // the colour the veil dissolves into: the first thing painted behind the section's content, if it is a flat colour
    function veilColour(sec, body){
      var chain=body && body.offsetWidth>=sec.offsetWidth-2 ? [body] : [];
      for(var n=sec; n; n=n.parentElement) chain.push(n);
      for(var i=0;i<chain.length;i++){ var c=paint(chain[i]); if(c==='img') return null; if(c) return c; }
      return null;
    }

    // Dark cards: a cream dissolve over a dark surface reads as fog, and fading one washes it out, so a section that
    // holds a card-sized dark surface (.sh-dark) gets neither: it keeps only the shadow along its lower edge.
    var DARK=0.1, CARD_W=200, CARD_H=90;   // relative luminance below which a surface counts as dark; smallest "card", layout px
    function lum(c){ function f(v){ v/=255; return v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); } return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]); }
    function colours(str){ var out=[], re=/rgba?\(([^)]+)\)/g, m; while((m=re.exec(str))){ var p=m[1].split(/[,\s\/]+/).map(parseFloat); out.push([p[0],p[1],p[2], p.length>3 ? p[3] : 1]); } return out; }
    function layers(str){ var out=[], d=0, cur=''; for(var i=0;i<str.length;i++){ var ch=str.charAt(i); if(ch==='(') d++; else if(ch===')') d--; if(ch===',' && d===0){ out.push(cur); cur=''; } else cur+=ch; } if(cur) out.push(cur); return out; }
    function opaque(k){ return k[3]>=0.9; }
    function dk(k){ return opaque(k) && lum(k)<DARK; }
    // true when the element paints a dark background. Gradient layers are read from the top one down:
    //   - one that starts dark and stays dark for a stretch (its first two stops) is a dark surface, even if it fades out later;
    //   - one that is opaque throughout decides: dark if it reaches a dark colour anywhere, otherwise light;
    //   - pictures, see-through overlays and small tiled layers (rules, dot patterns) are skipped.
    // If no layer decides, the background colour does.
    function paintsDark(el){
      var cs=getComputedStyle(el), bi=cs.backgroundImage;
      if(bi && bi!=='none'){
        var ls=layers(bi), sz=layers(cs.backgroundSize);
        for(var i=0;i<ls.length;i++){
          if(ls[i].indexOf('gradient(')<0) continue;
          var size=(sz[i%sz.length]||'').trim().split(/\s+/);
          if(size.some(function(t){ return /px$/.test(t) && parseFloat(t)<60; })) continue;
          var c=colours(ls[i]); if(c.length<2) continue;
          if(dk(c[0]) && dk(c[1])) return true;
          if(c.every(opaque)) return c.some(dk);
        }
      }
      var b=colours(cs.backgroundColor)[0];
      return !!b && dk(b);
    }
    function hasDarkCard(sec){
      var all=sec.getElementsByTagName('*');
      for(var i=0;i<all.length;i++){ var el=all[i]; if(el.offsetWidth>=CARD_W && el.offsetHeight>=CARD_H && paintsDark(el)) return true; }
      return false;
    }

    // Performance: every section is read first and written after. Writing to one section between reads of the next
    // made the browser restyle the whole page once per section while the page was loading.
    var items=null;
    function setup(){
      var found=secs.map(function(s){
        var kids=[].filter.call(s.children, function(c){ return !/^(SCRIPT|STYLE)$/.test(c.tagName) && !c.classList.contains('sx-dim'); });
        var body=kids.length===1 ? kids[0] : null;
        return { s:s, body:body, rgb:s.getAttribute('data-handoff')==='plain' ? null : veilColour(s, body) };
      });
      items=found.map(function(f){
        var s=f.s, body=f.body, rgb=f.rgb;
        var clip=document.createElement('div'); clip.className='sh-clip'; clip.setAttribute('aria-hidden','true');
        if(rgb){
          s.style.setProperty('--sh-bg','rgb('+rgb.join(',')+')');
          var veil=document.createElement('div'); veil.className='sh-veil'; clip.appendChild(veil);
        }
        var seam=document.createElement('div'); seam.className='sh-seam'; clip.appendChild(seam);
        s.appendChild(clip);
        // the fall-back moves the section's one content wrapper; left alone if that wrapper has its own entrance motion
        if(body && !body.hasAttribute('data-reveal') && !body.hasAttribute('data-hero') && !body.classList.contains('sx-i')) body.classList.add('sh-body'); else body=null;
        return { el:s, body:body, top:0, bottom:0, p:-1, on:false, dark:false };
      });
    }

    var vh=0, ticking=false;
    function measure(){
      var on=mq.matches;
      if(!on) return;   // phones, tablets, reduced motion: update() keeps every section at rest, no positions needed
      if(!items) setup();
      var y=window.scrollY; vh=window.innerHeight;
      // all reads first (one layout), then all writes; .sh-dark / .sh-recede / --sh-h change no section's size
      var read=items.map(function(it){
        // looked for again on each measure until found: some cards are only put on the page after it has loaded
        return { r:it.el.getBoundingClientRect(), dark:!it.dark && on && hasDarkCard(it.el), h:it.body ? it.body.offsetHeight : 0 };
      });
      items.forEach(function(it, i){ var m=read[i], r=m.r; it.top=r.top+y; it.bottom=r.bottom+y;
        if(m.dark){ it.dark=true; it.el.classList.add('sh-dark'); }
        var rec=!!it.body && !it.dark && r.height<=vh*1.6; it.el.classList.toggle('sh-recede', rec);
        if(rec) it.el.style.setProperty('--sh-h', m.h+'px'); });
    }
    function update(){
      ticking=false;
      if(!items) return;
      var on=mq.matches, y=on ? window.scrollY : 0, z=window.__uiZoom||1, nav=NAV*z, V=Math.max(1, vh-nav);
      items.forEach(function(it){
        var over=nav-(it.top-y), left=it.bottom-y;                       // px the top is above the nav; px of the section still below the top of the screen
        var p=on && left>0 ? Math.max(0, Math.min(1, over/V, (vh-left)/V)) : 0;
        var lv=p>0;
        if(lv!==it.on){ it.on=lv; it.el.classList.toggle('is-leaving', lv); }   // off again once it has gone, so no layer is kept for it
        if(p===it.p) return; it.p=p;
        it.el.style.setProperty('--sp', p.toFixed(4));
        it.el.style.setProperty('--sy', (over/z).toFixed(1)+'px');
      });
    }
    // not while the page is still loading (each reading would lay the half-loaded page out on the spot): the first
    // measuring is queued for once the content has been painted, at the end of this script
    function remeasure(){ if(window.__sk && !window.__sk.done) return; measure(); update(); }
    window.addEventListener('scroll', function(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } }, {passive:true});
    var rz=0; function later(){ clearTimeout(rz); rz=setTimeout(remeasure,150); }
    window.addEventListener('resize', later); window.addEventListener('load', remeasure);
    if(mq.addEventListener) mq.addEventListener('change', remeasure);
    if('ResizeObserver' in window) new ResizeObserver(later).observe(document.body);
    (window.__sk && window.__sk.idle || setTimeout)(remeasure);
  })();
