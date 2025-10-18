
let slideIndex = 0;
function showSlide(index) {
  const slides = document.querySelector('.slides');
  const total = document.querySelectorAll('.slide').length;
  if (index >= total) slideIndex = 0;
  else if (index < 0) slideIndex = total - 1;
  else slideIndex = index;
  slides.style.transform = `translateX(${-slideIndex * 100}%)`;
}
function moveSlide(step) { showSlide(slideIndex + step); }
setInterval(() => moveSlide(1), 4000);
