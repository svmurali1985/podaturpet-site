(()=>{
 const hero=document.querySelector('.showcase'),deck=hero.querySelector('.deck');
 const stories=[...hero.querySelectorAll('.story')],tabs=[...deck.querySelectorAll('[aria-pressed]')];
 const play=deck.querySelector('.play'),ta=document.documentElement.lang==='ta';
 let index=0,timer,x,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 function show(n){
   index=(n+stories.length)%stories.length;
   stories.forEach((s,i)=>{s.hidden=i!==index;tabs[i].setAttribute('aria-pressed',String(i===index))});
 }
 function schedule(){
   clearInterval(timer);
   play.textContent=playing?'Ⅱ':'▶';
   play.setAttribute('aria-label',playing?(ta?'நிறுத்து':'Pause slides'):(ta?'தொடங்கு':'Play slides'));
   if(playing&&!document.hidden)timer=setInterval(()=>show(index+1),8000);
 }
 function select(n){playing=false;schedule();show(n)}
 tabs.forEach((b,i)=>b.onclick=()=>select(i));
 play.onclick=()=>{playing=!playing;schedule()};
 hero.addEventListener('focusin',e=>{if(e.target!==play){playing=false;schedule()}});
 hero.addEventListener('mouseenter',()=>clearInterval(timer));
 hero.addEventListener('mouseleave',schedule);
 hero.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
 hero.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>65)select(index-Math.sign(dx))});
 document.addEventListener('visibilitychange',schedule);
 deck.hidden=false;schedule();
})();
