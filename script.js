/* =========================
   РЖАКА_СМЕЯКА — СКРИПТЫ
========================= */

document.addEventListener('DOMContentLoaded', () => {
  initCounter();
  initWinamp();
  initEasterEgg();
});

/* === СЧЁТЧИК ПОСЕТИТЕЛЕЙ === */
function initCounter() {
  const counter = document.getElementById('counter');
  if (!counter) return;

  const KEY = 'rzhaka_visits';
  let visits = parseInt(localStorage.getItem(KEY) || '1488322', 10);
  visits += 1;
  localStorage.setItem(KEY, visits);
  counter.textContent = visits.toLocaleString('ru-RU');
}

/* === WINAMP === */
function initWinamp() {
  const playBtn = document.getElementById('play');
  const stopBtn = document.getElementById('stop');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const timeEl  = document.getElementById('winamp-time');

  if (!playBtn || !timeEl) return;

  const playlist = [
    { title: 'Sum 41 - Fat Lip',                          duration: 178 },
    { title: 'My Chemical Romance - Helena',              duration: 210 },
    { title: 'Linkin Park - In The End',                  duration: 216 },
    { title: 'Blink-182 - All The Small Things',          duration: 168 },
    { title: 'Green Day - American Idiot',                duration: 174 },
    { title: 'Three Days Grace - I Hate Everything...',   duration: 232 },
    { title: 'Tokio Hotel - Durch Den Monsun',            duration: 221 },
    { title: 'Психея - Герой',                            duration: 198 },
    { title: 'Ляпис Трубецкой - Капитал',                 duration: 205 },
    { title: 'Amatory - Сдерживай Боль',                  duration: 227 },
    { title: 'Jane Air - Иллюзия',                        duration: 195 },
  ];

  let current = 0;
  let playing = false;
  let elapsed = 0;
  let timer = null;

  const titleEl = document.querySelector('.track-name');
  const eqBars  = document.querySelectorAll('.eq-bar');

  function updateTrack() {
    const t = playlist[current];
    if (titleEl) titleEl.textContent = t.title;
    elapsed = 0;
    renderTime();
  }

  function renderTime() {
    const m = Math.floor(elapsed / 60);
    const s = elapsed % 60;
    timeEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }

  function startTimer() {
    stopTimer();
    timer = setInterval(() => {
      elapsed++;
      if (elapsed >= playlist[current].duration) {
        current = (current + 1) % playlist.length;
        updateTrack();
      }
      renderTime();
    }, 1000);
  }

  function stopTimer() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function setEq(active) {
    eqBars.forEach(bar => {
      bar.style.animationPlayState = active ? 'running' : 'paused';
    });
  }

  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? '❚❚' : '▶';
    if (playing) startTimer(); else stopTimer();
    setEq(playing);
  });

  stopBtn.addEventListener('click', () => {
    playing = false;
    elapsed = 0;
    playBtn.textContent = '▶';
    stopTimer();
    setEq(false);
    renderTime();
  });

  prevBtn.addEventListener('click', () => {
    current = (current - 1 + playlist.length) % playlist.length;
    updateTrack();
  });

  nextBtn.addEventListener('click', () => {
    current = (current + 1) % playlist.length;
    updateTrack();
  });

  setEq(false);
}

/* === ПАСХАЛКА: KONAMI CODE === */
function initEasterEgg() {
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let pos = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konami[pos]) {
      pos++;
      if (pos === konami.length) {
        activateRaveMode();
        pos = 0;
      }
    } else {
      pos = 0;
    }
  });
}

function activateRaveMode() {
  document.body.classList.toggle('rave-mode');

  let style = document.getElementById('rave-style');
  if (!style) {
    style = document.createElement('style');
    style.id = 'rave-style';
    style.textContent = `
      .rave-mode { animation: rave-bg 1s infinite !important; }
      @keyframes rave-bg {
        0%   { filter: hue-rotate(0deg)   invert(0); }
        25%  { filter: hue-rotate(90deg)  invert(0.1); }
        50%  { filter: hue-rotate(180deg) invert(0); }
        75%  { filter: hue-rotate(270deg) invert(0.1); }
        100% { filter: hue-rotate(360deg) invert(0); }
      }
    `;
    document.head.appendChild(style);
  }

  const popup = document.createElement('div');
  popup.style.cssText = `
    position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
    background:#ffff00; color:#000; padding:20px 30px;
    font-family:"Impact",sans-serif; font-size:16px;
    border:3px solid #000; z-index:9999;
    box-shadow:10px 10px 0 #ff0066;
    text-align:center;
  `;
  popup.innerHTML = '🎉 ТЫ НАШЁЛ СЕКРЕТ!!!<br><br>PEACE &amp; LOVE<br><br><button onclick="this.parentElement.remove()" style="font-family:inherit;padding:4px 10px;background:#000;color:#ff0;border:2px solid #000;cursor:pointer">OK</button>';
  document.body.appendChild(popup);

  setTimeout(() => document.body.classList.remove('rave-mode'), 10000);
}

/* === ПРИВЕТСТВИЕ В КОНСОЛИ === */
console.log(
  '%c★ РЖАКА_СМЕЯКА ★\n%cДобро пожаловать!!!\nКод Konami: ↑↑↓↓←→←→BA\nTelegram: https://t.me/rzhaka_smeyaka',
  'color:#ffff00;font-size:24px;font-weight:bold;font-family:Impact;text-shadow:2px 2px 0 #000',
  'color:#00ff00;font-size:14px'
);