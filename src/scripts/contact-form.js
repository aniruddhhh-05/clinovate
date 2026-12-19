  // Inquiry form (#inquiry, src/components/sections/Contact.astro): validation, spam trap, sending to PUBLIC_FORM_ENDPOINT,
  // and loading / failure states. Once sent it lands on /thank-you (pages/thank-you.astro), leaving the sender's name, email
  // and interest in sessionStorage so that page can greet them. Pre-fills from links:
  //   /contact?request=<subject>#inquiry           → message pre-filled (Reports / Insights "Request this report")
  //   <a href="#contact" data-cf-interest="Aurion"> → that platform selected (Platforms section)
  //   <a href="#inquiry" data-cf-msg="…">          → message started (Contact page hero, "ways in")
  (function(){
    var f=document.getElementById('inquiry'); if(!f) return; // only on pages that have the form
    var err=document.getElementById('form-error'), sendErr=document.getElementById('form-send-error'), ok=document.getElementById('form-success'),
        btn=f.querySelector('button[type="submit"]'), label=btn.innerHTML,
        endpoint=f.getAttribute('data-endpoint'), demo=f.getAttribute('data-demo')==='true', busy=false;
    var fields=[].slice.call(f.querySelectorAll('input[required], textarea[required], select[required]'));

    function mark(el){ var bad=!el.checkValidity(); el.setAttribute('aria-invalid', bad?'true':'false'); (el.closest('.cx-f, .cx-consent')||el).classList.toggle('is-err',bad); return bad; }
    function setBusy(b){ busy=b; btn.disabled=b; if(b) btn.textContent='Sending…'; else btn.innerHTML=label; }   // label keeps the arrow icon
    function done(){ [].forEach.call(f.children,function(c){ if(c!==ok) c.hidden=true; }); ok.hidden=false; }   // in-place thank-you (spam trap only)
    function sent(){
      try{ sessionStorage.setItem('aripa:inquiry', JSON.stringify({ name:(f.elements['name']||{}).value||'', email:(f.elements['email']||{}).value||'', interest:(f.elements['interest']||{}).value||'' })); }catch(ex){}
      location.assign('/thank-you');
    }

    f.addEventListener('input',function(e){ if(e.target.getAttribute('aria-invalid')==='true') mark(e.target); });
    f.addEventListener('change',function(e){ if(e.target.getAttribute('aria-invalid')==='true') mark(e.target); });

    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(busy) return;
      sendErr.hidden=true;
      var bad=fields.filter(mark);
      if(bad.length){ err.hidden=false; bad[0].focus(); return; }
      err.hidden=true;

      var trap=f.elements['_gotcha'];
      if(trap && trap.value){ done(); return; } // a bot filled the hidden field: pretend it worked, send nothing

      if(!endpoint){
        if(demo){ console.warn('[contact-form] PUBLIC_FORM_ENDPOINT is not set; showing the success state without sending (dev only).'); setBusy(true); setTimeout(sent,700); }
        else { console.error('[contact-form] PUBLIC_FORM_ENDPOINT is not set; the inquiry was not sent.'); sendErr.hidden=false; }
        return;
      }

      setBusy(true);
      var ctrl=('AbortController' in window)?new AbortController():null, timer=setTimeout(function(){ if(ctrl) ctrl.abort(); },15000);
      fetch(endpoint,{ method:'POST', body:new FormData(f), headers:{ 'Accept':'application/json' }, signal:ctrl?ctrl.signal:undefined })
        .then(function(res){ if(!res.ok) throw new Error('HTTP '+res.status); sent(); })
        .catch(function(ex){ console.error('[contact-form] send failed:',ex); sendErr.hidden=false; setBusy(false); btn.focus(); })
        .then(function(){ clearTimeout(timer); });
    });

    // Back from /thank-you: the page may come from the cache with the button still on "Sending…"
    window.addEventListener('pageshow',function(e){ if(e.persisted && busy) setBusy(false); });

    // pre-fill from links. `started` is the message a link put in: another link may replace it, but never words the
    // visitor has typed.
    var req=new URLSearchParams(location.search).get('request'), msg=f.elements['message'], started='';
    if(req && msg && !msg.value) msg.value=started='I would like to request '+req.slice(0,200)+'.';
    document.addEventListener('click',function(e){
      var a=e.target.closest && e.target.closest('[data-cf-interest], [data-cf-msg]'); if(!a) return;
      if(a.hasAttribute('data-cf-interest')) f.elements['interest'].value=a.getAttribute('data-cf-interest');
      if(a.hasAttribute('data-cf-msg') && msg && (!msg.value || msg.value===started)) msg.value=started=a.getAttribute('data-cf-msg');
    });
  })();
