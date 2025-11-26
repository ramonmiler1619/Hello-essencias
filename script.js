// Menu Hambúrguer - Alternar Sidebar
const hamburger = document.getElementById('hamburger');
const sidebarMenu = document.getElementById('sidebarMenu');
const overlay = document.getElementById('overlay');
const closeMenu = document.getElementById('closeMenu');
const menuLinks = document.querySelectorAll('.sidebar-menu a');

// Abrir menu
hamburger.addEventListener('click', () => {
    sidebarMenu.classList.add('active');
    overlay.classList.add('active');
});

// Fechar menu
function closeMenuFunc() {
    sidebarMenu.classList.remove('active');
    overlay.classList.remove('active');
}

closeMenu.addEventListener('click', closeMenuFunc);
overlay.addEventListener('click', closeMenuFunc);
menuLinks.forEach(link => {
    link.addEventListener('click', closeMenuFunc);
});

// Funcionalidade do Carrossel
const carousel = document.querySelector('.carousel-inner');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let carouselAutoPlayTimer;
let touchStartX = 0;
let touchEndX = 0;

function updateCarousel() {
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
    restartAutoPlay();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % 2;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + 2) % 2;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function restartAutoPlay() {
    clearInterval(carouselAutoPlayTimer);
    carouselAutoPlayTimer = setInterval(nextSlide, 8000);
}

// Eventos de clique nas bolinhas
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        goToSlide(index);
    });
});

// Eventos de toque para deslizar no mobile
const carouselWrapper = document.querySelector('.carousel-wrapper');

carouselWrapper.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

carouselWrapper.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const threshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// Avanço automático de slides a cada 8 segundos
carouselAutoPlayTimer = setInterval(nextSlide, 8000);
