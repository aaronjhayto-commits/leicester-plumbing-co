
(function(){
  const toggle = document.getElementById('chat-toggle');
  const panel = document.getElementById('chat-panel');
  const closeBtn = document.getElementById('chat-close');
  const body = document.getElementById('chat-body');
  const input = document.getElementById('chat-input');
  const send = document.getElementById('chat-send');

  if(!toggle) return;

  const faqs = [
    {q:/emergency|urgent|leak|burst/i, a:"We handle emergency leaks and bursts. For a live business, put the real emergency number here or direct to the contact form."},
    {q:/service|boiler|annual|gas|check/i, a:"We offer boiler diagnostics and annual servicing as a demo. Replace with the real offering and pricing."},
    {q:/price|cost|quote/i, a:"Tell me what you need and your postcode. We'll provide a clear estimate. Use the Quick Quote form for faster replies."},
    {q:/area|cover|leicester|oadby|wigston|braunstone/i, a:"Demo coverage: Leicester and nearby (LE1–LE5, Oadby, Wigston, Braunstone). Adjust as needed."},
    {q:/bathroom|installation|fit/i, a:"Bathrooms, showers, taps, and sealant — as a demo. Replace with the real services list."},
    {q:/when|hours|open|availability|today|tomorrow/i, a:"Typical hours: Mon–Sat, 8am–6pm (demo). Update to real hours."},
    {q:/phone|whatsapp|contact/i, a:"Use the Contact page form for this demo, or swap in a real WhatsApp number on go-live."}
  ];

  function addMsg(text, klass){
    const el = document.createElement('div');
    el.className = 'msg ' + (klass||'bot');
    el.textContent = text;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }

  function openPanel(){ panel.style.display = 'flex'; input && input.focus(); }
  function closePanel(){ panel.style.display = 'none'; }

  if(toggle) toggle.addEventListener('click', openPanel);
  if(closeBtn) closeBtn.addEventListener('click', closePanel);

  function reply(user){
    let answered = false;
    for(const f of faqs){
      if(f.q.test(user)){
        addMsg(f.a, 'bot');
        answered = true;
        break;
      }
    }
    if(!answered){
      addMsg("Thanks! For this demo, please use the form on the Contact page and we'll get back to you.", 'bot');
    }
  }

  function handleSend(){
    const v = (input.value||'').trim();
    if(!v) return;
    addMsg(v, 'user');
    input.value='';
    setTimeout(()=>reply(v), 300);
  }

  if(send) send.addEventListener('click', handleSend);
  if(input) input.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){ e.preventDefault(); handleSend(); }
  });
})();
