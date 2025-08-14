// Set current year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const reveal = (el) => {
  const obs = new IntersectionObserver((entries, observer) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.animate([
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 500, easing: 'cubic-bezier(.2,.6,.2,1)', fill: 'both' });
        observer.unobserve(e.target);
      }
    }
  }, { threshold: 0.15 });
  obs.observe(el);
};
document.querySelectorAll('section').forEach(reveal);

// Optional: Replace placeholder avatar by dropping an image file on the page
const avatar = document.querySelector('.avatar');
window.addEventListener('dragover', e => e.preventDefault());
window.addEventListener('drop', e => {
  e.preventDefault();
  const file = e.dataTransfer.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => { avatar.src = ev.target.result; };
  reader.readAsDataURL(file);
});