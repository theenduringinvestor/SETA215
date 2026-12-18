document.addEventListener("DOMContentLoaded", function () {
  const show = document.querySelector(".poster-show");
  if (!show) return;

  const slides = Array.from(show.querySelectorAll(".poster-slide"));
  const prev = show.querySelector(".poster-btn--prev");
  const next = show.querySelector(".poster-btn--next");
  const mobileViewport = window.matchMedia("(max-width: 600px)");
  const posterVisibility = new Map();
  let current = 0;

  function updateWatchVisibility(slide) {
    const poster = slide.querySelector(".poster-artwork img");
    const watch = slide.querySelector(".poster-watch");
    if (!poster || !watch) return;

    watch.classList.toggle(
      "is-visible",
      mobileViewport.matches &&
        !slide.hidden &&
        posterVisibility.get(poster) === true,
    );
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.hidden = i !== current;
      const poster = slide.querySelector(".poster-artwork img");
      if (poster) posterVisibility.set(poster, false);
      updateWatchVisibility(slide);
    });
  }

  if ("IntersectionObserver" in window) {
    const posterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          const poster = entry.target;
          const slide = poster.closest(".poster-slide");
          if (!slide) return;

          posterVisibility.set(
            poster,
            entry.isIntersecting && entry.intersectionRatio >= 0.5,
          );
          updateWatchVisibility(slide);
        });
      },
      { threshold: 0.5 },
    );

    slides.forEach(function (slide) {
      const poster = slide.querySelector(".poster-artwork img");
      if (poster) posterObserver.observe(poster);
    });

    const updateForViewport = function () {
      slides.forEach(updateWatchVisibility);
    };

    if (typeof mobileViewport.addEventListener === "function") {
      mobileViewport.addEventListener("change", updateForViewport);
    } else {
      mobileViewport.addListener(updateForViewport);
    }
  }

  prev.addEventListener("click", function () {
    goTo(current - 1);
  });

  next.addEventListener("click", function () {
    goTo(current + 1);
  });

  show.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  goTo(0);
});
