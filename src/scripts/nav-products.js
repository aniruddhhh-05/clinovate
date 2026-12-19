  // Nav: the "Products" list (Nav.astro). Its button opens and closes it; it also closes on Escape (focus goes back to
  // the button if it was inside), on a click anywhere else, when focus moves out of it, and once a product is picked.
  (function(){
    var box=document.querySelector('[data-nav-products]'); if(!box) return;
    var btn=box.querySelector('button'), menu=box.querySelector('.pnav-menu'); if(!btn || !menu) return;
    function isOpen(){ return box.classList.contains('is-open'); }
    function set(open){ box.classList.toggle('is-open',open); btn.setAttribute('aria-expanded',open); }
    btn.addEventListener('click',function(){ set(!isOpen()); });
    document.addEventListener('click',function(e){ if(isOpen() && !box.contains(e.target)) set(false); });
    document.addEventListener('keydown',function(e){ if(e.key!=='Escape' || !isOpen()) return; var inside=box.contains(document.activeElement); set(false); if(inside) btn.focus(); });
    box.addEventListener('focusout',function(e){ if(isOpen() && e.relatedTarget && !box.contains(e.relatedTarget)) set(false); });
    menu.addEventListener('click',function(e){ if(e.target.closest('a')) set(false); });
  })();
