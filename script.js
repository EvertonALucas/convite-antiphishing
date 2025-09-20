const joinBtn = document.getElementById('joinBtn');
const hint = document.getElementById('hint');
const MEETING_LINK = '#LINK_DA_REUNIAO#'; // <-- substitua pelo link real

function tryFullscreen(){
  const el = document.documentElement;
  if (!document.fullscreenElement && el.requestFullscreen){
    el.requestFullscreen().catch(()=>{});
  }
}

// fullscreen no primeiro clique em qualquer lugar
let clickedOnce = false;
window.addEventListener('click', ()=>{
  if (!clickedOnce){
    tryFullscreen();
    hint.style.display='none';
    clickedOnce = true;
  }
},{once:true});

// botão "Quero participar"
joinBtn.addEventListener('click', (e)=>{
  e.preventDefault();
  tryFullscreen();
  setTimeout(()=>{
    if (MEETING_LINK && MEETING_LINK !== '#LINK_DA_REUNIAO#') {
      window.open(MEETING_LINK, '_blank');
    } else {
      alert('Substitua MEETING_LINK no JS pelo link real da reunião.');
    }
  },200);
});

// efeito Matrix Rain
(function matrix(){
  const c = document.getElementById('matrix');
  const ctx = c.getContext('2d');
  let w,h;
  function resize(){w=c.width=innerWidth;h=c.height=innerHeight;}
  addEventListener('resize', resize); resize();

  const cols = Math.floor(window.innerWidth/14);
  const ypos = Array(cols).fill(0);

  function draw(){
    ctx.fillStyle='rgba(0,0,0,0.08)';
    ctx.fillRect(0,0,w,h);
    ctx.fillStyle = 'rgba(0,255,102,0.08)';
    ctx.font = '13px monospace';
    for(let i=0;i<ypos.length;i++){
      const text = String.fromCharCode(33 + Math.random()*94);
      ctx.fillText(text, i*14, ypos[i]*14);
      if(ypos[i]*14 > h && Math.random() > 0.975) ypos[i]=0;
      ypos[i]++;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
