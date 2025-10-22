(function(){
  const settings = window.CODEVOID_SETTINGS || {};
  const headline = document.getElementById('headline');
  const sub = document.getElementById('sub');
  const cta = document.getElementById('cta');
  const countdown = document.getElementById('countdown');
  let revealDate = settings.revealIso ? new Date(settings.revealIso) : null;
  if (settings.revealUrl) cta.href = settings.revealUrl;
  function update(){
    if(!revealDate){ countdown.classList.add('hidden'); return; }
    const now = new Date();
    const diff = revealDate - now;
    if(diff <= 0){
      headline.innerHTML = 'ACCESS: <span>GRANTED</span>';
      sub.textContent = 'THE GATE IS OPEN';
      if (settings.revealUrl) cta.href = settings.revealUrl;
      countdown.classList.add('hidden');
      return;
    }
    const s = Math.floor(diff / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    countdown.classList.remove('hidden');
    countdown.textContent = `T- ${d}d ${h}h ${m}m ${sec}s`;
    setTimeout(update, 1000);
  }
  update();
})();