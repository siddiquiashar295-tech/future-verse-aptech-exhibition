const pageType = document.body.dataset.page || 'home';
const navLinks = document.querySelectorAll('.nav-link');
const heroScene = document.querySelector('.hero-scene');
const sceneElements = document.querySelectorAll('.scene-ui');
const enterBtn = document.getElementById('enterBtn');
const roomsSection = document.getElementById('rooms');

navLinks.forEach((link) => {
  link.classList.toggle('active', link.dataset.page === pageType);
});

if (enterBtn && roomsSection) {
  enterBtn.addEventListener('click', () => {
    roomsSection.scrollIntoView({ behavior: 'smooth' });
  });
}

if (heroScene) {
  document.addEventListener('mousemove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 12;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    heroScene.style.transform = `translateZ(0) rotateX(${y}deg) rotateY(${x}deg)`;
    sceneElements.forEach((item, index) => {
      const offsetX = x * (index + 1) * 0.35;
      const offsetY = y * (index + 1) * 0.25;
      item.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
    });
  });
}
