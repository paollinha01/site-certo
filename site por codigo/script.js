(function(){
  const btn = document.getElementById('fujao');
  const pg = document.getElementById('playground');
  const msg = document.getElementById('message');
  const closeMsg = document.getElementById('closeMsg');
  const videoContainer = document.getElementById('videoContainer');

  function posicaoInicial() {
    const rect = pg.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const x = (rect.width - btnRect.width) / 2;
    const y = (rect.height - btnRect.height) / 2;
    btn.style.left = x + 'px';
    btn.style.top  = y + 'px';
  }

  window.addEventListener('load', posicaoInicial);
  window.addEventListener('resize', posicaoInicial);

  const distanciaMinima = 100;

  function moveRandom() {
    const rect = pg.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();

    let curX = parseFloat(btn.style.left) || rect.width / 2;
    let curY = parseFloat(btn.style.top) || rect.height / 2;

    let x = curX + (Math.random() * 300 - 150);
    let y = curY + (Math.random() * 300 - 150);

    const pad = 12;
    x = Math.min(Math.max(pad, x), rect.width - btnRect.width - pad);
    y = Math.min(Math.max(pad, y), rect.height - btnRect.height - pad);

    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
  }

  btn.addEventListener('mouseenter', () => moveRandom());

  pg.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const distX = Math.abs(e.clientX - (rect.left + rect.width / 2));
    const distY = Math.abs(e.clientY - (rect.top + rect.height / 2));
    const dist = Math.sqrt(distX*distX + distY*distY);

    if(dist < distanciaMinima) {
      moveRandom();
    }
  });

  btn.addEventListener('touchstart', e => {
    e.preventDefault();
    moveRandom();
  }, {passive:false});

  btn.addEventListener('click', e => {
    e.stopPropagation();
    const video = document.createElement('video');
    video.src = "perussi.mp4";
    video.autoplay = true;
    video.controls = true;
    video.playsInline = true;
    video.style.maxWidth = "100%";
    video.style.borderRadius = "14px";
    video.style.marginTop = "14px";
    video.style.boxShadow = "0 4px 18px rgba(0,0,0,0.3)";
    video.setAttribute('aria-label', 'Vídeo romântico');
    videoContainer.appendChild(video);

    msg.classList.add('show');
    msg.setAttribute('aria-hidden','false');
    btn.style.transition = 'opacity 300ms ease, transform 300ms ease';
    btn.style.opacity = '0';
    btn.style.transform = 'scale(0.85)';
    setTimeout(()=> btn.remove(), 360);
  });

  closeMsg.addEventListener('click', () => {
    msg.classList.remove('show');
    msg.setAttribute('aria-hidden','true');
    videoContainer.innerHTML = '';
  });

  msg.addEventListener('click', e => {
    if (e.target === msg) {
      msg.classList.remove('show');
      msg.setAttribute('aria-hidden','true');
      videoContainer.innerHTML = '';
    }
  });

  btn.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      btn.click();
    } else if (['ArrowUp','ArrowLeft','ArrowRight','ArrowDown'].includes(e.key)) {
      moveRandom();
    }
  });

  function criarCoracao() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.animationDuration = (6 + Math.random() * 4) + 's';
    heart.style.opacity = Math.random() * 0.8 + 0.3;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
  }
  setInterval(criarCoracao, 400);

})();
