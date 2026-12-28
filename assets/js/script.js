const slides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

slides[currentSlide].classList.add("active");

setInterval(() => {

    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");

}, 3000);