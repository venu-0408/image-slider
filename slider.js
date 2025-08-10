document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const dotsContainer = document.querySelector('.dots');
    const autoPlayBtn = document.querySelector('.auto-play');
    let currentSlide = 0;
    let autoPlayInterval;
    let isPlaying = false;
    slides.forEach((slide, index) => {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    function updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    function goToSlide(index) {
        slides[currentSlide].classList.remove('current');
        currentSlide = index;
        slides[currentSlide].classList.add('current');
        updateDots();
    }
    function nextSlide() {
        slides[currentSlide].classList.remove('current');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('current');
        updateDots();
    }
    function prevSlide() {
        slides[currentSlide].classList.remove('current');
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        slides[currentSlide].classList.add('current');
        updateDots();
    }
    function toggleAutoPlay() {
        isPlaying = !isPlaying;
        if (isPlaying) {
            autoPlayInterval = setInterval(nextSlide, 3000);
            autoPlayBtn.querySelector('i').classList.remove('fa-play');
            autoPlayBtn.querySelector('i').classList.add('fa-pause');
        } else {
            clearInterval(autoPlayInterval);
            autoPlayBtn.querySelector('i').classList.remove('fa-pause');
            autoPlayBtn.querySelector('i').classList.add('fa-play');
        }
    }
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    autoPlayBtn.addEventListener('click', toggleAutoPlay);
    updateDots();
});
