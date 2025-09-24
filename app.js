// Carousel logic
let currentSlide = 0;
let slides, totalSlides, carouselInterval;

function showSlide(index) {
	slides.forEach((slide, i) => {
		slide.classList.toggle('active', i === index);
	});
	currentSlide = index;
}

function nextSlide() {
	let next = (currentSlide + 1) % totalSlides;
	showSlide(next);
}

function startCarousel() {
	if (carouselInterval) clearInterval(carouselInterval);
	carouselInterval = setInterval(nextSlide, 4000);
}

document.addEventListener('DOMContentLoaded', () => {
	slides = document.querySelectorAll('.carousel-slide');
	totalSlides = slides.length;
	showSlide(0);
	startCarousel();
	// Pause on hover
	const container = document.querySelector('.carousel-container');
	if (container) {
		container.addEventListener('mouseenter', () => clearInterval(carouselInterval));
		container.addEventListener('mouseleave', startCarousel);
	}
});
