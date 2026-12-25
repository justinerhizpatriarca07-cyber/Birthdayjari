const floaties = document.getElementById('floaties');
const button = document.getElementById('wishBtn');
const flame = document.getElementById('flame');
const message = document.getElementById('message');
const hint = document.getElementById('hint');

const icons = ['🎈', '💜', '✨', '🌸', '🦋'];

function addFloaty(icon, duration, delay) {
  const el = document.createElement('span');
  el.className = 'floaty';
  el.textContent = icon;
  el.style.left = Math.random() * 95 + 'vw';
  el.style.fontSize = 18 + Math.random() * 24 + 'px';
  el.style.animationDuration = duration + 's';
  el.style.animationDelay = delay + 's';
  floaties.appendChild(el);
  return el;
}

// Floating balloons and hearts
for (let i = 0; i < 22; i++) {
  addFloaty(icons[i % icons.length], 7 + Math.random() * 7, Math.random() * 8);
}

// Confetti burst
function celebrate() {
  const confetti = ['🎉', '🎊', '💜', '⭐'];
  for (let i = 0; i < 40; i++) {
    const el = addFloaty(confetti[i % confetti.length], 2 + Math.random() * 2, Math.random());
    el.style.animationIterationCount = 1;
    el.addEventListener('animationend', () => el.remove());
  }
}

// Birthday song, played by the browser (no mp3 needed)
const G4 = 392, A4 = 440, B4 = 494, C5 = 523, D5 = 587, E5 = 659, F5 = 698, G5 = 784;
// [note, beats]
const song = [
  [G4, .75], [G4, .25], [A4, 1], [G4, 1], [C5, 1], [B4, 2],
  [G4, .75], [G4, .25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
  [G4, .75], [G4, .25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 2],
  [F5, .75], [F5, .25], [E5, 1], [C5, 1], [D5, 1], [C5, 3]
];

let audio;
let songEndsAt = 0;

function playSong() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  audio = audio || new AudioCtx();
  audio.resume();
  if (audio.currentTime < songEndsAt) return; // already playing

  const beat = 0.5; // seconds
  let time = audio.currentTime + 0.1;

  song.forEach(([freq, beats]) => {
    const length = beats * beat;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.3, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(time);
    osc.stop(time + length);
    time += length;
  });

  songEndsAt = time;
}

button.addEventListener('click', () => {
  playSong();
  flame.classList.add('out');
  message.hidden = false;
  hint.textContent = 'Yay! Sana matupad ang wish mo 💫';
  button.textContent = 'More confetti! 🎉';
  celebrate();
});
