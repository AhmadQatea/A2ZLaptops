
/* =========================
   A2Z TECH - SLIDER SCRIPT
========================= */

document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {

  const slides = document.querySelectorAll(".service-slide");
  const dots = document.querySelectorAll(".slider-dots .dot");

  const nextButton = document.querySelector(".slider-arrow.next");
  const prevButton = document.querySelector(".slider-arrow.prev");

  const slider = document.querySelector(".slider");

  if (!slides.length || !dots.length || !slider) return;

  let currentIndex = 0;
  let autoPlay = null;

  const AUTO_DELAY = 4500;

  // Display selected slide
  function showSlide(index) {

    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
      slide.setAttribute(
        "aria-hidden",
        i === currentIndex ? "false" : "true"
      );
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
      dot.setAttribute(
        "aria-current",
        i === currentIndex ? "true" : "false"
      );
    });

  }

  // Next slide
  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  // Previous slide
  function previousSlide() {
    showSlide(currentIndex - 1);
  }

  // Automatic slider
  function startAutoPlay() {

    stopAutoPlay();

    autoPlay = setInterval(() => {
      nextSlide();
    }, AUTO_DELAY);

  }

  function stopAutoPlay() {

    if (autoPlay) {
      clearInterval(autoPlay);
      autoPlay = null;
    }

  }

  // Navigation buttons
  nextButton?.addEventListener("click", () => {
    nextSlide();
    startAutoPlay();
  });

  prevButton?.addEventListener("click", () => {
    previousSlide();
    startAutoPlay();
  });

  // Navigation dots
  dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
      showSlide(index);
      startAutoPlay();
    });

  });

  // Pause on hover
  slider.addEventListener("mouseenter", stopAutoPlay);
  slider.addEventListener("mouseleave", startAutoPlay);

  // Pause when keyboard focuses slider
  slider.addEventListener("focusin", stopAutoPlay);
  slider.addEventListener("focusout", startAutoPlay);

  // Touch swipe
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;
    stopAutoPlay();

  }, { passive: true });

  slider.addEventListener("touchend", (event) => {

    touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) > 45) {

      if (difference > 0) {
        nextSlide();
      } else {
        previousSlide();
      }

    }

    startAutoPlay();

  }, { passive: true });

  // Pause when browser tab is hidden
  document.addEventListener("visibilitychange", () => {

    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }

  });

  // Initialize
  showSlide(0);
  startAutoPlay();

});
