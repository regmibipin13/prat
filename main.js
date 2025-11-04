document.addEventListener('DOMContentLoaded', () => {
  const floatingHeartsContainer = document.querySelector('.floating-hearts');

  function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '-50px';
    heart.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    heart.style.animation = `float-hearts ${Math.random() * 5 + 5}s linear`;
    heart.style.pointerEvents = 'none';

    floatingHeartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
  }

  setInterval(createFloatingHeart, 1000);

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeIn 1s ease-in forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reason-card, .gallery-item, .message-card, .quote-card').forEach(el => {
    observer.observe(el);
  });
});
