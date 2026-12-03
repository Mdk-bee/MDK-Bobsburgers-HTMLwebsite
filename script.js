document.querySelectorAll(".slideshow-wrapper").forEach(function (wrapper) {
  let index = 0;
  const slides = wrapper.querySelectorAll(".mySlides");
  const dots = wrapper.querySelectorAll(".dot");

  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.style.display = i === index ? "block" : "none");
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
  }

  wrapper.querySelector(".prev").addEventListener("click", () => show(index - 1));
  wrapper.querySelector(".next").addEventListener("click", () => show(index + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));

  show(0);
})


