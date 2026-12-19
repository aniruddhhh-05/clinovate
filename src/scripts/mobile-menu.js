  // Mobile menu
  (function(){
    var btn=document.getElementById('menu-btn'), menu=document.getElementById('mobile-menu'), icon=document.getElementById('menu-icon');
    if(!btn || !menu || !icon) return;
    function set(open){ menu.classList.toggle('hidden',!open); btn.setAttribute('aria-expanded',open); btn.setAttribute('aria-label',open?'Close menu':'Open menu'); icon.setAttribute('d',open?'M6 6l12 12M18 6 6 18':'M4 7h16M4 12h16M4 17h16'); }
    btn.addEventListener('click',function(){ set(menu.classList.contains('hidden')); });
    menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ set(false); }); });
  })();
