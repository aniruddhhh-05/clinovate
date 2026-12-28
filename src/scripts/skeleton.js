// Skeleton loading (every page). BaseLayout inlines this file right after </main>, so it runs as soon as the page's
// content has been parsed, well before the deferred page scripts. Styles: styles/skeleton.css.
//
// What the visitor sees: while the page is still getting ready (web fonts, the pictures on the first screen, the page
// scripts), the content is held back and a skeleton takes its place:
//   a bar for every line of text, a block for every picture or illustration, a pill for every button and field,
//   an outline for every card.
// The skeleton is drawn from the real layout of the screen the visitor is looking at, so it fits every page and every
// screen size without a hand-made copy per page, and nothing jumps when the content takes over.
//
// Timing: the skeleton is drawn in the browser's first frame, when it lays the page out anyway (drawing it earlier, while
// the page is still being read, cost a layout of its own: seconds on a phone). It stays invisible for a moment and then
// fades in (a CSS transition with a delay, so it appears on time even while the page's scripts keep the browser busy).
// A page that is ready before it has faded in (FADE_IN ms) never shows it: no flash on fast or cached loads. Once seen it
// stays at least MIN_SHOWN ms, and it never holds the page longer than CAP ms. A click or key press ends it at once.
// Review: add ?skeleton (6 s) or ?skeleton=20 (seconds) to any page address to hold it; scrolling redraws it for the
// part of the page on screen.
//
// The <head> script in BaseLayout sets html.sk-wait (hides <main>) and window.__sk, with its own 5 s safety release.
// A script that should start when the content appears uses window.__sk.then(fn) (motion.js: the entrance stagger).
// Opt-out: data-sk="off" on an element leaves it, and everything inside it, out of the skeleton.
(function(){
  var S=window.__sk, root=document.documentElement, main=document.querySelector('main');
  if(!S || S.done) return;

  var FADE_IN=200, MIN_SHOWN=350, CAP=3500;   // FADE_IN matches the delay + start of the fade in skeleton.css
  var q=/[?&]skeleton(?:=([\d.]+))?(?:&|$)/.exec(location.search), hold=q ? Math.min(60, parseFloat(q[1])||6)*1000 : 0;
  var t1=Date.now(), shownAt=0, layer=null, raf=0, capT=0;
  var ready={ dom:document.readyState!=='loading', fonts:false, img:false };

  var DROP={ SCRIPT:1, STYLE:1, TEMPLATE:1, NOSCRIPT:1, BR:1, WBR:1, SOURCE:1, TRACK:1, OPTION:1 };
  var MEDIA={ IMG:1, VIDEO:1, CANVAS:1, SVG:1, IFRAME:1, OBJECT:1, EMBED:1 };
  var CTL={ A:1, BUTTON:1, INPUT:1, SELECT:1, TEXTAREA:1, SUMMARY:1 };
  var SKIP='.sh-clip,.sx-dim,[data-sk="off"]';            // overlay layers of other scripts; explicit opt-outs
  var ENTER='[data-hero],[data-reveal],.sx-i';            // parts waiting for their entrance: invisible now, but part of the page

  // ---- hand-over ----------------------------------------------------------------------------------------------
  function finish(){
    if(S.done) return; S.done=true;
    clearTimeout(S.fs); clearTimeout(capT); if(raf) cancelAnimationFrame(raf);
    window.removeEventListener('scroll', redraw); window.removeEventListener('resize', redraw);
    window.removeEventListener('keydown', cutShort, true); window.removeEventListener('pointerdown', cutShort, true);
    if(main) main.removeAttribute('aria-busy');
    var l=layer, drop=function(){ root.classList.remove('sk-out'); if(l && l.parentNode) l.parentNode.removeChild(l); };
    if(shownAt && Date.now()-shownAt>=FADE_IN){ root.classList.add('sk-out'); setTimeout(drop, 460); }   // seen: cross-fade into the content
    else drop();                                                                                          // never seen: the content simply appears
    root.classList.remove('sk-wait');
    var list=S.q.splice(0); for(var i=0;i<list.length;i++){ try{ list[i](); }catch(e){} }
  }
  function check(){
    if(S.done) return;
    var now=Date.now();
    if(hold && now-t1<hold) return;
    if(!(ready.dom && ready.fonts && ready.img)) return;
    var since=now-shownAt;
    if(shownAt && since>=FADE_IN && since<FADE_IN+MIN_SHOWN){ setTimeout(check, FADE_IN+MIN_SHOWN-since+10); return; }
    finish();
  }
  function cutShort(){ if(!hold) finish(); }

  // ---- what "ready" waits for ----------------------------------------------------------------------------------
  // Fonts: the faces the first screen uses (styles/fonts.css; BaseLayout preloads their files).
  function watchFonts(){
    function done(){ ready.fonts=true; redraw(); check(); }
    if(!document.fonts || !document.fonts.load){ done(); return; }
    requestAnimationFrame(function(){
      var want=['600 1em Fraunces','400 1em "Plus Jakarta Sans"','700 1em "Plus Jakarta Sans"'];
      Promise.all(want.map(function(f){ return document.fonts.load(f,'Aa'); })).then(function(){ return document.fonts.ready; }).then(done, done);
    });
  }
  // Pictures: only those on the screen right now; the rest load as they are scrolled to. Which ones are on screen is
  // asked of an IntersectionObserver, which answers once the browser has laid the page out anyway: measuring them here
  // would make it lay out the half-loaded page on the spot.
  function watchImages(){
    var ims=[].filter.call(main.querySelectorAll('img'), function(im){ return !im.complete; });
    if(!ims.length || !('IntersectionObserver' in window)){ ready.img=true; return; }
    var io=new IntersectionObserver(function(es){
      io.disconnect();
      var left=0;
      es.forEach(function(e){
        var im=e.target; if(!e.isIntersecting || im.complete || !(e.boundingClientRect.width>0)) return;
        left++;
        function one(){ im.removeEventListener('load', one); im.removeEventListener('error', one); if(--left<=0){ ready.img=true; check(); } }
        im.addEventListener('load', one); im.addEventListener('error', one);
      });
      if(!left){ ready.img=true; check(); }
    });
    ims.forEach(function(im){ io.observe(im); });
  }

  // ---- drawing -------------------------------------------------------------------------------------------------
  function alpha(c){ var m=/rgba?\(([^)]+)\)/.exec(c); if(!m) return c==='transparent' ? 0 : 1; var p=m[1].split(/[,\s\/]+/); return p.length>3 ? parseFloat(p[3]) : 1; }
  // does the element draw a box of its own: a background, a border or a shadow
  function paints(cs){
    return cs.backgroundImage!=='none' || alpha(cs.backgroundColor)>0.08 || cs.boxShadow!=='none' ||
      (parseFloat(cs.borderTopWidth)>0 && cs.borderTopStyle!=='none' && alpha(cs.borderTopColor)>0.08);
  }
  // the part of rect r inside clip c, or null
  function cut(r, c){ var l=Math.max(r.left,c.l), t=Math.max(r.top,c.t), rr=Math.min(r.right,c.r), b=Math.min(r.bottom,c.b); return rr-l>1 && b-t>1 ? { l:l, t:t, r:rr, b:b } : null; }
  function f(n){ return Math.round(n*10)/10; }

  // All measuring is in screen px (getBoundingClientRect); z converts to layout px on large monitors, where the page is zoomed.
  function build(){
    var z=window.__uiZoom||1, vw=window.innerWidth, vh=window.innerHeight, range=document.createRange();
    // the layer covers the part of <main> that is on screen, and no more: the footer below it is real and stays untouched
    var mr=main.getBoundingClientRect(), top=Math.max(0, mr.top), foot=Math.max(top, Math.min(vh, mr.bottom));
    var out=[], bars=[], pics=[], count=0;

    // Is the element really what is on screen there (not off screen, not under the nav or another panel)? Asked at the
    // middle of its on-screen part; a large shape (wide=true) is also asked near its corners, so a small thing floating
    // over its middle (the chat button) does not hide it.
    function at(el, x, y){ var h=document.elementFromPoint(x, y); return !!h && (h===el || el.contains(h) || h.contains(el)); }
    function seen(el, b, wide){
      var l=Math.max(b.l,0), t=Math.max(b.t,0), r=Math.min(b.r,vw), bt=Math.min(b.b,vh), w=r-l, h=bt-t; if(w<=2 || h<=2) return false;
      if(at(el, l+w/2, t+h/2)) return true;
      return !!wide && (at(el, l+w*0.2, t+h*0.2) || at(el, l+w*0.8, t+h*0.2) || at(el, l+w*0.2, t+h*0.8) || at(el, l+w*0.8, t+h*0.8));
    }
    function radius(cs, r){ var v=cs.borderTopLeftRadius||'0', n=parseFloat(v)||0, m=Math.min(r.width, r.height); return Math.min(v.indexOf('%')>0 ? n/100*m : n*z, m/2); }
    function shape(b, rad, cls){ return '<i class="'+cls+'" style="left:'+f(b.l/z)+'px;top:'+f((b.t-top)/z)+'px;width:'+f((b.r-b.l)/z)+'px;height:'+f((b.b-b.t)/z)+'px;border-radius:'+f(rad/z)+'px"></i>'; }
    function put(b, rad, cls){ if(count++<700) out.push(shape(b, rad, cls)); }
    // a picture keeps its place in the drawing order, but is drawn last: it may still be trimmed (see below)
    function pic(b, rad){ if(count++<700){ pics.push({ at:out.length, b:b, rad:rad }); out.push(''); } }

    function text(node, el, cs, clip){
      range.selectNodeContents(node);
      var rs=range.getClientRects(), h=Math.max(5*z, (parseFloat(cs.fontSize)||16)*z*0.7);
      for(var i=0;i<rs.length;i++){
        var b=cut(rs[i], clip); if(!b || b.r-b.l<5*z || !seen(el, b)) continue;
        bars.push({ l:b.l, r:b.r, cy:(rs[i].top+rs[i].bottom)/2, h:h });
      }
    }
    function hidden(cs){ return cs.display==='none' || cs.visibility!=='visible' || (parseFloat(cs.opacity)<0.05 && cs.animationName==='none'); }
    function empty(el){ for(var c=el.firstElementChild; c; c=c.nextElementSibling){ if(!hidden(getComputedStyle(c))) return false; } return true; }
    function kids(el, cs, clip){
      for(var c=el.firstChild; c; c=c.nextSibling){
        if(c.nodeType===1) visit(c, clip);
        else if(c.nodeType===3 && /\S/.test(c.nodeValue)) text(c, el, cs, clip);
      }
    }
    function visit(el, clip){
      var tag=el.tagName.toUpperCase(); if(DROP[tag] || el.matches(SKIP)) return;
      var cs=getComputedStyle(el);
      if(hidden(cs) && !(cs.display!=='none' && cs.visibility==='visible' && el.matches(ENTER))) return;   // a hidden panel, not an entrance
      if(cs.display==='contents'){ kids(el, cs, clip); return; }
      var r=el.getBoundingClientRect(), w=r.width, h=r.height, sized=w>0 && h>0;
      if(sized && (r.top>vh+60 || r.bottom<-60)) return;                                             // below or above the screen
      var box=sized ? cut(r, clip) : null;

      // pictures and illustrations: one block, nothing inside is drawn
      var media=MEDIA[tag]===1 || el.getAttribute('role')==='img', deco=el.getAttribute('aria-hidden')==='true';
      if(media || (deco && el.firstElementChild)){
        if(!box || Math.min(w,h)<20*z) return;
        if(deco && w*h>vw*vh*0.5) return;                                                             // a backdrop behind the content
        if(!media && empty(el)) return;                                                               // nothing showing inside (a tooltip waiting for hover)
        if(seen(el, box, true)){
          var mr=radius(cs, r);
          if(!mr) mr=clip.rad && Math.abs(r.left-clip.l)<3 && Math.abs(r.top-clip.t)<3 && Math.abs(r.right-clip.r)<3 && Math.abs(r.bottom-clip.b)<3 ? clip.rad : Math.min(Math.min(w,h)*0.18, 14*z);
          pic(box, mr);
        }
        return;
      }
      if(deco && !/\S/.test(el.textContent)) return;                                                  // an empty decorative layer (a glow, a dot field)

      // buttons, links drawn as buttons, form fields: one pill
      if(CTL[tag]===1 || /^(button|tab|switch|checkbox|radio)$/.test(el.getAttribute('role')||'')){
        if(tag==='INPUT' && el.type==='hidden') return;
        var field=tag==='INPUT' || tag==='SELECT' || tag==='TEXTAREA';
        if(field || (paints(cs) && h<=76*z)){
          if(box && w>=12*z && seen(el, box)) put(box, radius(cs, r) || Math.min(h/2, 8*z), 'sk-c');
          return;
        }
      }

      var painted=!!box && paints(cs);
      // a small drawn box with no words in it (an icon chip, an avatar disc): one block
      if(painted && w>=20*z && h>=20*z && w<=200*z && h<=200*z && !/\S/.test(el.textContent)){ if(seen(el, box)) put(box, radius(cs, r), 'sk-m'); return; }
      // a card: an outline, then its content
      if(painted && w>=120*z && h>=56*z && w*h<=vw*vh*0.72 && parseFloat(cs.borderTopLeftRadius)>=6 && seen(el, box, true)) put(box, radius(cs, r), 'sk-s');

      var inner=clip;
      if(cs.overflowX!=='visible' || cs.overflowY!=='visible'){ if(!box) return; inner={ l:box.l, t:box.t, r:box.r, b:box.b, rad:radius(cs, r) }; }
      kids(el, cs, inner);
    }

    var open={ l:-1e7, t:-1e7, r:1e7, b:1e7, rad:0 };
    for(var c=main.firstElementChild; c; c=c.nextElementSibling) visit(c, open);

    // words on one line come as several pieces (links, bold, coloured spans): join them into one bar per line
    var lines=[];
    bars.sort(function(a,b){ return a.l-b.l; });
    bars.forEach(function(b){
      for(var i=lines.length-1;i>=0;i--){ var g=lines[i];
        if(Math.abs(g.cy-b.cy)<=Math.max(3*z, g.h*0.25) && b.l>=g.l-1 && b.l-g.r<=Math.max(g.h,b.h)*0.9 && Math.max(g.h,b.h)/Math.min(g.h,b.h)<1.5){ g.r=Math.max(g.r,b.r); g.h=Math.max(g.h,b.h); return; }
      }
      lines.push({ l:b.l, r:b.r, cy:b.cy, h:b.h });
    });
    // An illustration can run on under the text beside it (it fades out there on the real page). Its block stops short
    // of that text instead, unless that would cost it more than half its width.
    pics.forEach(function(p){
      var b=p.b, l=b.l, r=b.r, gap=24*z;
      lines.forEach(function(g){
        if(g.cy<b.t || g.cy>b.b || g.r<=b.l || g.l>=b.r) return;          // not across this picture
        if(g.l<b.l && g.r<b.r) l=Math.max(l, g.r+gap);                     // text coming in from the left
        else if(g.r>b.r && g.l>b.l) r=Math.min(r, g.l-gap);                // text coming in from the right
      });
      if(r-l>=(b.r-b.l)*0.5){ b.l=l; b.r=r; }
      out[p.at]=shape(b, Math.min(p.rad, (b.r-b.l)/2, (b.b-b.t)/2), 'sk-m');
    });
    lines.forEach(function(g){ put({ l:g.l, t:g.cy-g.h/2, r:g.r, b:g.cy+g.h/2 }, Math.min(g.h/2, 7*z), 'sk-t'); });

    layer.style.top=f((window.scrollY+top)/z)+'px'; layer.style.height=f((foot-top)/z)+'px';
    layer.innerHTML=out.join('');
  }
  function redraw(){ if(!shownAt || S.done || raf) return; raf=requestAnimationFrame(function(){ raf=0; if(!S.done){ try{ build(); }catch(e){ finish(); } } }); }
  function show(){
    if(S.done || shownAt) return;
    layer=document.createElement('div'); layer.className='sk'; layer.setAttribute('aria-hidden','true');
    document.body.appendChild(layer);
    build();
    getComputedStyle(layer).opacity; layer.classList.add('is-on'); shownAt=Date.now();   // style the layer unseen first, so the fade runs
    window.addEventListener('scroll', redraw, { passive:true }); window.addEventListener('resize', redraw);
  }

  try{
    if(!main){ finish(); return; }
    main.setAttribute('aria-busy','true');
    watchFonts(); watchImages();
    if(!ready.dom) document.addEventListener('DOMContentLoaded', function(){ ready.dom=true; redraw(); check(); });
    window.addEventListener('load', function(){ ready.dom=true; ready.img=true; redraw(); check(); });
    window.addEventListener('keydown', cutShort, true); window.addEventListener('pointerdown', cutShort, true);
    // Visitors get the page itself straight away; the drawing is kept for ?skeleton only (it cost a layout, and hid the text).
    if(hold) root.classList.add('sk-hold');
    if(hold) raf=requestAnimationFrame(function(){ raf=0; try{ show(); }catch(e){ finish(); } });   // the first frame (finish() cancels it on a page that is ready sooner)
    capT=setTimeout(finish, CAP+hold);
    clearTimeout(S.fs);          // this script has taken over: its own limit (CAP) replaces the <head> safety release
    if(hold) setTimeout(check, hold+20);
    check();
  }catch(e){ finish(); }
})();
