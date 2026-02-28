document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    let currentSlide = 0;
    const totalSlides = slides.length;
    let isAnimating = false;

    // Initialize initial state
    updateSlides(currentSlide);

    // Wheel event handler for scrolling with throttle
    window.addEventListener("wheel", (e) => {
        if (isAnimating) return;

        if (e.deltaY > 0) {
            // Scroll down -> next slide
            goToSlide(currentSlide + 1);
        } else if (e.deltaY < 0) {
            // Scroll up -> previous slide
            goToSlide(currentSlide - 1);
        }
    });

    // Keyboard support
    window.addEventListener("keydown", (e) => {
        if (isAnimating) return;

        if (e.key === "ArrowDown" || e.key === "PageDown") {
            goToSlide(currentSlide + 1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
            goToSlide(currentSlide - 1);
        }
    });

    // Dot navigation click
    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            if (isAnimating) return;
            const index = parseInt(dot.getAttribute("data-index"));
            if (index !== currentSlide) {
                goToSlide(index);
            }
        });
    });

    // Touch support for mobile (Swipe)
    let touchStartY = 0;
    let touchEndY = 0;

    window.addEventListener("touchstart", (e) => {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    window.addEventListener("touchend", (e) => {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        if (isAnimating) return;

        const swipeThreshold = 50;

        if (touchStartY - touchEndY > swipeThreshold) {
            // Swipe up -> next slide
            goToSlide(currentSlide + 1);
        } else if (touchEndY - touchStartY > swipeThreshold) {
            // Swipe down -> previous slide
            goToSlide(currentSlide - 1);
        }
    }

    // Main function to switch slides
    function goToSlide(index) {
        // Validation boundary
        if (index < 0 || index >= totalSlides) return;

        isAnimating = true;

        // Clean classes for all slides based on direction setting
        slides.forEach((slide, i) => {
            slide.classList.remove("active", "prev");
            if (i < index) {
                // Slides before target move up
                slide.classList.add("prev");
            } else if (i > index) {
                // Slides after target are positioned below (done by CSS base state)
                slide.style.transform = `translateY(100%)`;
            }
        });

        // Current targeting slide
        slides[index].classList.remove("prev");
        slides[index].style.transform = ''; // reset to stylesheet active transform
        slides[index].classList.add("active");

        // Update dots
        dots.forEach(dot => dot.classList.remove("active"));
        dots[index].classList.add("active");

        currentSlide = index;

        // Lock animation for the duration of the transition (0.8s = 800ms)
        setTimeout(() => {
            isAnimating = false;
        }, 800);
    }

    function updateSlides(index) {
        // Purely visual setup for initial load
        slides.forEach((slide, i) => {
            slide.classList.remove("active", "prev");
            if (i < index) {
                slide.classList.add("prev");
            } else if (i === index) {
                slide.classList.add("active");
            }
        });
        dots.forEach((dot, i) => {
            if (i === index) dot.classList.add("active");
            else dot.classList.remove("active");
        });
    }
});
