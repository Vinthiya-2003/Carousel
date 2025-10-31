const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');
let index = 0;
let interval;

function startCarousel() {
  interval = setInterval(() => {
    index++;
    if (index >= images.length) {
      index = 0;
    }
    updateSlide();
  }, 3000);
}

function updateSlide() {
  slides.style.transform = `translateX(-${index * 800}px)`;
}

function pauseCarousel() {
  clearInterval(interval);
}

// Start autoplay
startCarousel();

// Pause on hover
slides.addEventListener('mouseenter', pauseCarousel);
slides.addEventListener('mouseleave', startCarousel);
