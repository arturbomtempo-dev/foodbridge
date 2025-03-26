document.addEventListener('DOMContentLoaded', () => {
    let currentPosition = 0;
    let slidesPerPage = 0;
    let slidesCount = 0;
    let maxPosition = 0;
    let cardWidth = 0;

    const container = document.getElementById('containerSlides');
    const slider = document.getElementById('slider');
    const btnLeft = document.getElementById('btnEsquerda');
    const btnRight = document.getElementById('btnDireita');

    function slideLeft() {
        if (currentPosition > 0) {
            currentPosition--;
            updateSlider(() => toggleButtons());
        }
    }

    function slideRight() {
        if (currentPosition < maxPosition) {
            currentPosition++;
            updateSlider(() => toggleButtons());
        }
    }

    function updateSlider(callback) {
        slider.style.transition = 'transform 0.5s ease-in-out';
        slider.style.transform = `translateX(-${currentPosition * cardWidth}px)`;
        
        setTimeout(() => {
            if (callback) callback();
        }, 500);
    }

    function toggleButtons() {
        btnLeft.classList.toggle('inactive', currentPosition === 0);
        btnRight.classList.toggle('inactive', currentPosition >= maxPosition);
        
        btnLeft.disabled = currentPosition === 0;
        btnRight.disabled = currentPosition >= maxPosition;
    }

    function setParams(containerWidth) {
        const slides = slider.getElementsByClassName('slide');
        slidesCount = slides.length;
        
        if (containerWidth >= 1200) {
            slidesPerPage = 4;
        } else if (containerWidth >= 900) {
            slidesPerPage = 3;
        } else if (containerWidth >= 600) {
            slidesPerPage = 2;
        } else {
            slidesPerPage = 1;
        }

        cardWidth = containerWidth / slidesPerPage;
        
        Array.from(slides).forEach(slide => {
            slide.style.width = `${cardWidth}px`;
        });

        maxPosition = slidesCount - slidesPerPage;
        
        currentPosition = Math.min(currentPosition, maxPosition);
        currentPosition = Math.max(0, currentPosition);

        slider.style.width = `${cardWidth * slidesCount}px`;

        updateSlider(toggleButtons);
    }

    btnRight.addEventListener('click', slideRight);
    btnLeft.addEventListener('click', slideLeft);

    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) { 
            slideRight();
        } else if (touchEndX - touchStartX > 50) { 
            slideLeft();
        }
    });

    window.addEventListener('resize', () => {
        setParams(container.offsetWidth);
    });

    setParams(container.offsetWidth);
});