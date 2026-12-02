const gallery = document.querySelector('.gallery');
const slides = Array.from(gallery.querySelectorAll('.slide'));
const controls = gallery.querySelector('.gallery-tools');
const counter = controls.querySelector('.gallery-count');
let current = 0;
controls.hidden = false;

for (const button of controls.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => {
    slides[current].hidden = true;
    current = (current + Number(button.dataset.step) + slides.length) % slides.length;
    slides[current].hidden = false;
    counter.textContent = (current + 1) + ' / ' + slides.length;
  });
}
