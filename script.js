const intro = document.getElementById('intro');
const reveal = document.getElementById('reveal');
const openButton = document.getElementById('openButton');
const replayButton = document.getElementById('replayButton');
const soldier = document.getElementById('soldier');

function revealSurprise() {
  intro.classList.add('hidden');
  reveal.classList.remove('hidden');
  soldier.style.animation = 'none';
  void soldier.offsetWidth;
  soldier.style.animation = 'turn 5s ease-in-out infinite';
}
openButton.addEventListener('click', revealSurprise);
replayButton.addEventListener('click', () => {
  soldier.style.animation = 'none';
  void soldier.offsetWidth;
  soldier.style.animation = 'turn 5s ease-in-out infinite';
});
