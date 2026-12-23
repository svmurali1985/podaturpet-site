(() => {
  const panel = document.querySelector('.finder');
  const input = panel.querySelector('input');
  const results = panel.querySelector('[role="region"]');
  const ta = document.documentElement.lang === 'ta';
  const keywords = {
    'useful-information':'hospital medical clinic doctor school health மருத்துவமனை பள்ளி சுகாதாரம்',
    'government-offices':'panchayat office அரசு அலுவலகம் ஊராட்சி',
    'travel-pin':'bus route pincode பேருந்து பயணம் அஞ்சல்',
    'tourist-places':'temple hills திருத்தணி கோவில் கோயில்',
    'local-business':'shop store கடைகள் கடை வணிகம்',
    'local-updates':'news job jobs updates வேலை செய்திகள்',
    'invoice':'bill gst ரசீது விலைப்பட்டியல்',
    'collection':'lungi lungis லுங்கி',
    'advertise':'ads விளம்பரம்'
  };
  const links = new Map();
  for (const a of document.querySelectorAll('#site-main-nav .nav-panel a, .portal-tile, .portal-chips a, .news-button, .news-topics a')) {
    const url = a.getAttribute('href');
    if (!url || links.has(url) || !/^[/#]/.test(url)) continue;
    const label = (a.querySelector('strong') || a).textContent.replace('↗','').trim();
    const extra = Object.entries(keywords).filter(([k])=>url.includes(k)).map(([,v])=>v);
    links.set(url,{label,terms:[url,a.textContent,...extra].join(' ').normalize().toLowerCase()});
  }
  function update() {
    const q = input.value.trim().normalize().toLowerCase();
    results.replaceChildren();
    results.hidden = !q;
    if (!q) return;
    for (const [url,item] of links) {
      if (!q.split(/\s+/).every(word=>item.terms.includes(word))) continue;
      const a = document.createElement('a');
      a.href = url;
      a.textContent = item.label+' ↗';
      results.append(a);
    }
    if (!results.childElementCount) results.textContent = ta ? 'முடிவுகள் இல்லை. வேறு சொல்லை முயற்சிக்கவும்.' : 'No matching pages. Try another word.';
  }
  input.addEventListener('input',update);
  input.addEventListener('keydown',e=>{
    if (e.key==='Escape') { input.value=''; update(); }
    if (e.key==='Enter') results.querySelector('a')?.click();
  });
  results.addEventListener('click',()=>{ input.value=''; update(); });
  panel.hidden=false;
  update();
})();
