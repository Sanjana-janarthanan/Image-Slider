const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pauseBtn = document.getElementById("pauseBtn");

let currentIndex = 0;
let interval = setInterval(nextSlide, 3000);
let isPaused = false;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}

nextBtn.addEventListener("click", () => {
  nextSlide();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
});

pauseBtn.addEventListener("click", () => {
  if (isPaused) {
    interval = setInterval(nextSlide, 3000);
    pauseBtn.innerHTML = "&#10074;&#10074;"; // Pause icon
    isPaused = false;
  } else {
    clearInterval(interval);
    pauseBtn.innerHTML = "&#9658;"; // Play icon
    isPaused = true;
  }
});
