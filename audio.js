document.addEventListener('DOMContentLoaded', () => {
  const enterScreen = document.getElementById('enter');
  const mainScreen = document.getElementById('main');
  const audio = document.getElementById('audio');

  if (!audio) {
    return;
  }

  audio.preload = 'auto';
  audio.loop = true;
  audio.muted = false;
  audio.volume = 0.5;

  const playAudio = async () => {
    try {
      await audio.play();
    } catch (error) {
      // Browsers block sound before a user gesture. The entry interaction
      // below provides that gesture and retried interactions remain harmless.
      console.warn('Autoplay blocked until a user interaction:', error);
    }
  };

  const enterSite = () => {
    audio.muted = false;
    playAudio();

    if (enterScreen) {
      enterScreen.style.opacity = '0';
      enterScreen.style.pointerEvents = 'none';
      window.setTimeout(() => {
        enterScreen.remove();
      }, 500);
    }

    if (mainScreen) {
      mainScreen.style.display = 'block';
    }
  };

  if (enterScreen) {
    enterScreen.addEventListener('click', enterSite, { once: true });
    enterScreen.addEventListener('touchstart', enterSite, { once: true, passive: true });
  }

  document.addEventListener('keydown', enterSite, { once: true });
  document.addEventListener('pointerdown', playAudio, { once: true });
  document.addEventListener('touchstart', playAudio, { once: true, passive: true });

  playAudio();
});
