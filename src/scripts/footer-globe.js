// Footer globe (Footer.astro): a dotted globe turning slowly on a canvas, with dashed arcs between the three
// offices. Whichever office faces the front is highlighted (pulse, pin and city label) and its address card shown;
// the US / UK / IN chips spin the globe to that office. Only animates while the footer is on screen.
// Reduced motion: no spin; the chips switch offices instantly.
// Performance: nothing starts with the page. The globe and its land data (data/globe-land.js, loaded on demand) are only
// fetched and set up when the footer comes within about a screen of view; the first office's card is already on in the
// markup, so the footer reads correctly before that.
(function(){
  var cv=document.getElementById('ft2-globe'); if(!cv || !cv.getContext) return;
  var started=false;
  function boot(){ if(started) return; started=true; import('../data/globe-land.js').then(function(m){ globe(cv, m.LAND); }); }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ if(es[0].isIntersecting){ io.disconnect(); boot(); } },{rootMargin:'900px 0px'});
    io.observe(cv);
  } else boot();
})();

function globe(cv, LAND){
  // Order must match `offices` in Footer.astro
  var OFFICES=[{lat:29.62,lon:-95.63,city:'Sugar Land, TX'},{lat:51.58,lon:-0.34,city:'Harrow, London'},{lat:17.44,lon:78.39,city:'Hyderabad'}];
  var ctx=cv.getContext('2d'), root=cv.closest('footer'),
      cards=[].slice.call(root.querySelectorAll('.ft2-card')), btns=[].slice.call(root.querySelectorAll('.ft2-dot')),
      reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches, R=Math.PI/180, S=0, dpr=1,
      rot={lam:0, phi:24}, cur=-1, SPEED=360/24000, last=0, boostTo=null, raf=0, visible=false;

  // dpr includes the page zoom on large monitors, so the canvas stays sharp
  function size(){ dpr=Math.min(3,(window.devicePixelRatio||1)*(window.__uiZoom||1)); S=cv.clientWidth; cv.width=S*dpr; cv.height=S*dpr; }
  // orthographic projection, globe rotated by rot.lam (longitude) and tilted by rot.phi
  function proj(lon,lat){
    var l=(lon+rot.lam)*R, p=lat*R, p0=rot.phi*R, cp=Math.cos(p);
    return [cp*Math.sin(l), -(Math.cos(p0)*Math.sin(p)-Math.sin(p0)*cp*Math.cos(l)), Math.sin(p0)*Math.sin(p)+Math.cos(p0)*cp*Math.cos(l)];
  }
  function toV(o){ var la=o.lat*R, lo=o.lon*R; return [Math.cos(la)*Math.cos(lo), Math.cos(la)*Math.sin(lo), Math.sin(la)]; }
  // great-circle arc between two offices, lifted off the surface in the middle
  function arc(a,b,n){
    var A=toV(a), B=toV(b), d=Math.acos(Math.max(-1,Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2]))), out=[];
    for(var i=0;i<=n;i++){ var t=i/n, s1=Math.sin((1-t)*d)/Math.sin(d), s2=Math.sin(t*d)/Math.sin(d), v=[A[0]*s1+B[0]*s2,A[1]*s1+B[1]*s2,A[2]*s1+B[2]*s2];
      out.push([Math.atan2(v[1],v[0])/R, Math.asin(v[2])/R, 1+.18*Math.sin(Math.PI*t)]); }
    return out;
  }
  var ARCS=[arc(OFFICES[0],OFFICES[1],60), arc(OFFICES[1],OFFICES[2],60), arc(OFFICES[0],OFFICES[2],80)];

  function roundRect(x,y,w,h,rr){ ctx.beginPath(); ctx.moveTo(x+rr,y); ctx.arcTo(x+w,y,x+w,y+h,rr); ctx.arcTo(x+w,y+h,x,y+h,rr); ctx.arcTo(x,y+h,x,y,rr); ctx.arcTo(x,y,x+w,y,rr); ctx.closePath(); }
  function line(pts){ ctx.beginPath(); var on=false; pts.forEach(function(q){ if(q){ on?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]); on=true; } else on=false; }); ctx.stroke(); }

  function draw(now){
    if(!S) return;
    var c=S/2, r=S*.44, i;
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,S,S);
    // sphere
    var g=ctx.createRadialGradient(c-r*.35,c-r*.4,r*.1,c,c,r); g.addColorStop(0,'#635247'); g.addColorStop(.7,'#433932'); g.addColorStop(1,'#362D27');
    ctx.beginPath(); ctx.arc(c,c,r,0,Math.PI*2); ctx.fillStyle=g; ctx.fill(); ctx.lineWidth=1.2; ctx.strokeStyle='rgba(212,148,62,.45)'; ctx.stroke();
    // graticule
    ctx.strokeStyle='rgba(233,184,114,.07)'; ctx.lineWidth=1;
    function vis(lon,lat){ var q=proj(lon,lat); return q[2]>0 ? [c+q[0]*r, c+q[1]*r] : null; }
    for(var lo=-180; lo<180; lo+=30){ var m=[]; for(var la=-90; la<=90; la+=4) m.push(vis(lo,la)); line(m); }
    for(var la2=-60; la2<=60; la2+=30){ var p2=[]; for(var lo2=-180; lo2<=180; lo2+=4) p2.push(vis(lo2,la2)); line(p2); }
    // land
    ctx.fillStyle='#E9B872';
    for(i=0;i<LAND.length;i++){ var p=proj(LAND[i][0],LAND[i][1]); if(p[2]<=0.02) continue;
      ctx.globalAlpha=.25+.75*p[2]; ctx.beginPath(); ctx.arc(c+p[0]*r, c+p[1]*r, Math.max(.6,1.35*p[2]*S/400), 0, Math.PI*2); ctx.fill(); }
    ctx.globalAlpha=1;
    // arcs between offices
    ctx.setLineDash([3,5]); ctx.lineDashOffset=reduce?0:-(now/60)%8; ctx.strokeStyle='rgba(233,184,114,.55)'; ctx.lineWidth=1.2;
    ARCS.forEach(function(a){ line(a.map(function(s){ var q=proj(s[0],s[1]); return q[2]>-.05 ? [c+q[0]*r*s[2], c+q[1]*r*s[2]] : null; })); });
    ctx.setLineDash([]);
    // office markers; the active one gets a pulse, a pin and its city label
    OFFICES.forEach(function(o,k){
      var q=proj(o.lon,o.lat); if(q[2]<=0) return;
      var X=c+q[0]*r, Y=c+q[1]*r, on=k===cur; ctx.globalAlpha=.4+.6*q[2];
      if(on){
        var ph=reduce?0.4:(now%1800)/1800; ctx.beginPath(); ctx.arc(X,Y,6+ph*22,0,Math.PI*2); ctx.strokeStyle='rgba(233,184,114,'+(.7*(1-ph))+')'; ctx.lineWidth=2; ctx.stroke();
        var top=Y-Math.max(30,Math.min(46,S*.12)), lg=ctx.createLinearGradient(X,top,X,Y); lg.addColorStop(0,'rgba(233,184,114,0)'); lg.addColorStop(1,'#E9B872');
        ctx.strokeStyle=lg; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(X,Y); ctx.lineTo(X,top+8); ctx.stroke();
        ctx.font='700 12px "Plus Jakarta Sans", system-ui, sans-serif'; var tw=ctx.measureText(o.city).width+20;
        var LX=Math.max(tw/2+2,Math.min(S-tw/2-2,X));   // keep the label inside the canvas when the office is near the rim
        ctx.fillStyle='#FAF8F5'; roundRect(LX-tw/2,top-18,tw,24,12); ctx.fill();
        ctx.fillStyle='#A9552F'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(o.city,LX,top-6);
      }
      ctx.beginPath(); ctx.arc(X,Y,on?5.5:3.5,0,Math.PI*2); ctx.fillStyle=on?'#BC643D':'#E9B872'; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle='#FAF8F5'; ctx.stroke();
      ctx.globalAlpha=1;
    });
    // rim light
    var rg=ctx.createRadialGradient(c,c,r*.82,c,c,r*1.02); rg.addColorStop(0,'rgba(212,148,62,0)'); rg.addColorStop(1,'rgba(212,148,62,.28)');
    ctx.beginPath(); ctx.arc(c,c,r,0,Math.PI*2); ctx.fillStyle=rg; ctx.fill();
  }

  function show(i){
    if(i===cur) return; cur=i;
    cards.forEach(function(el,k){ el.classList.toggle('is-on',k===i); el.setAttribute('aria-hidden',k!==i); });
    btns.forEach(function(b,k){ b.classList.toggle('is-on',k===i); b.setAttribute('aria-pressed',k===i); });
  }
  function facing(){ var best=0, bz=-2; OFFICES.forEach(function(o,k){ var z=proj(o.lon,o.lat)[2]; if(z>bz){ bz=z; best=k; } }); return best; }
  function frame(now){
    var dt=last?Math.min(64,now-last):16; last=now;
    if(boostTo!==null){   // spin forward quickly to the chosen office, then carry on at normal speed
      var d=((-OFFICES[boostTo].lon-rot.lam)%360+360)%360;
      if(d<.6||d>359.4){ rot.lam=-OFFICES[boostTo].lon; boostTo=null; } else rot.lam+=Math.min(Math.max(SPEED*dt,d*.08),d);
    } else rot.lam+=SPEED*dt;
    rot.lam=((rot.lam+180)%360+360)%360-180;
    show(facing()); draw(now);
    raf=visible?requestAnimationFrame(frame):0;
  }
  function start(){ if(!raf && !reduce){ last=0; raf=requestAnimationFrame(frame); } }

  btns.forEach(function(b,k){ b.addEventListener('click',function(){
    if(reduce){ rot.lam=-OFFICES[k].lon; show(k); draw(0); } else { boostTo=k; start(); }
  }); });
  window.addEventListener('resize',function(){ size(); draw(performance.now()); });
  if(document.fonts) document.fonts.addEventListener('loadingdone',function(){ draw(performance.now()); });   // not .ready: reading it forces a page restyle (platforms.js)

  size();
  if(reduce){ rot.lam=-OFFICES[0].lon; show(0); draw(0); return; }
  rot.lam=-OFFICES[0].lon+40; show(0); draw(0);
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ visible=es[0].isIntersecting; if(visible) start(); },{rootMargin:'100px'}).observe(cv);
  } else { visible=true; start(); }
}
