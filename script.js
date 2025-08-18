
document.addEventListener('DOMContentLoaded', function () {

    const navbar = document.querySelector('.navbar');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroIndicators = document.querySelectorAll('.hero-indicator');

    let currentHeroSlide = 0;


    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }


    function showHeroSlide(index) {
        if (index === currentHeroSlide) return;


        heroSlides[currentHeroSlide].classList.remove('active');
        heroIndicators[currentHeroSlide].classList.remove('active');


        currentHeroSlide = index;
        heroSlides[currentHeroSlide].classList.add('active');
        heroIndicators[currentHeroSlide].classList.add('active');
    }


    function autoPlay() {
        const nextIndex = (currentHeroSlide + 1) % heroSlides.length;
        showHeroSlide(nextIndex);
    }


    let autoPlayInterval = setInterval(autoPlay, 5000);


    function pauseAutoPlay() {
        clearInterval(autoPlayInterval);

        setTimeout(() => {
            autoPlayInterval = setInterval(autoPlay, 5000);
        }, 3000);
    }


    heroIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showHeroSlide(index);
            pauseAutoPlay();
        });
    });


    const heroArrows = document.querySelectorAll('.hero-arrow');
    heroArrows.forEach(arrow => {
        arrow.addEventListener('click', () => {
            const direction = arrow.getAttribute('data-direction');
            if (direction === 'prev') {
                const prevIndex = currentHeroSlide === 0 ? heroSlides.length - 1 : currentHeroSlide - 1;
                showHeroSlide(prevIndex);
            } else if (direction === 'next') {
                const nextIndex = currentHeroSlide === heroSlides.length - 1 ? 0 : currentHeroSlide + 1;
                showHeroSlide(nextIndex);
            }
            pauseAutoPlay();
        });
    });



    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();

        });
    });






    window.addEventListener('scroll', () => {
        handleScroll();
    });


    handleScroll();




    const vehicleCarousel = document.querySelector('.vehicle-carousel');
    const vehicleIndicators = document.querySelectorAll('.vehicle-indicator');
    let currentVehicle = 0;


    const energyCarousel = document.querySelector('.energy-carousel');
    const energyIndicators = document.querySelectorAll('.energy-indicator');
    let currentEnergyIndex = 0;






    function showVehicle(index) {
        if (index === currentVehicle) return;


        vehicleIndicators[currentVehicle].classList.remove('active');
        vehicleIndicators[index].classList.add('active');


        let translateX;
        if (index === 0) {
            translateX = 0;
        } else if (index === 1) {
            translateX = -30;
        } else if (index === 2) {
            translateX = -85;
        } else if (index === 3) {
            translateX = -122;
        }


        vehicleCarousel.style.transform = `translateX(${translateX}vw)`;


        currentVehicle = index;
    }


    vehicleIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showVehicle(index);
        });
    });


    function showEnergy(index) {
        if (index === currentEnergyIndex) return;


        energyIndicators[currentEnergyIndex].classList.remove('active');
        energyIndicators[index].classList.add('active');


        let translateX;
        if (index === 0) {
            translateX = 0;
        } else if (index === 1) {
            translateX = -13;
        }


        energyCarousel.style.transform = `translateX(${translateX}vw)`;


        currentEnergyIndex = index;
    }


    energyIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showEnergy(index);
        });
    });
}); 