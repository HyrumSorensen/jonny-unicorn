import './style.css'

const magicMessages = [
  '✨ Sparkles everywhere! ✨',
  '🌈 You just created a rainbow! 🌈',
  '💫 Magic is in the air! 💫',
  '⭐ You are absolutely magical! ⭐',
  '🦄 Unicorn power activated! 🦄',
  '🎨 The world is more colorful now! 🎨',
  '💖 Spreading love and joy! 💖',
  '🌟 You make the world brighter! 🌟'
];

const magicButton = document.getElementById('magicButton');
const magicMessage = document.getElementById('magicMessage');

let messageIndex = 0;

magicButton.addEventListener('click', () => {
  const randomMessage = magicMessages[messageIndex];
  magicMessage.textContent = randomMessage;
  magicMessage.style.background = 'linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #9400d3)';
  magicMessage.style.webkitBackgroundClip = 'text';
  magicMessage.style.backgroundClip = 'text';
  magicMessage.style.webkitTextFillColor = 'transparent';

  messageIndex = (messageIndex + 1) % magicMessages.length;

  createFloatingEmojis();
});

function createFloatingEmojis() {
  const emojis = ['✨', '🌈', '⭐', '💫', '🦄', '💖'];
  const container = document.body;

  for (let i = 0; i < 15; i++) {
    const emoji = document.createElement('div');
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.position = 'fixed';
    emoji.style.left = Math.random() * window.innerWidth + 'px';
    emoji.style.top = window.innerHeight + 'px';
    emoji.style.fontSize = (Math.random() * 30 + 20) + 'px';
    emoji.style.zIndex = '1000';
    emoji.style.pointerEvents = 'none';
    emoji.style.transition = 'all 3s ease-out';

    container.appendChild(emoji);

    setTimeout(() => {
      emoji.style.top = '-100px';
      emoji.style.left = (parseFloat(emoji.style.left) + (Math.random() - 0.5) * 200) + 'px';
      emoji.style.opacity = '0';
      emoji.style.transform = 'rotate(' + (Math.random() * 360) + 'deg) scale(1.5)';
    }, 10);

    setTimeout(() => {
      container.removeChild(emoji);
    }, 3000);
  }
}
