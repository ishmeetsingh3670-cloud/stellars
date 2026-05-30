// ── STAR FIELD ──
const starField = document.getElementById('starField');
if (starField) {
  const count = 120;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    const size = Math.random() * 2 + 0.5;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = Math.random() * 4;
    const duration = 2 + Math.random() * 3;
    const isGold = Math.random() > 0.7;
    star.style.cssText = `
      position: absolute;
      left: ${x}%; top: ${y}%;
      width: ${size}px; height: ${size}px;
      border-radius: 50%;
      background: ${isGold ? '#c9a84c' : '#ffffff'};
      opacity: ${0.2 + Math.random() * 0.6};
      animation: twinkle ${duration}s ease-in-out ${delay}s infinite;
    `;
    starField.appendChild(star);
  }
}

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.origin-story, .crew-grid, .teaser-grid, .vault-grid');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(32px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});
