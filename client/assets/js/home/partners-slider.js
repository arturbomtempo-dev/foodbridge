const SLIDE_TRANSITION_MS = 500;
const SWIPE_THRESHOLD_PX = 50;

const slidesContainer = document.getElementById('slides-container');
const slider = document.getElementById('slider');
const slideLeftButton = document.getElementById('slide-left');
const slideRightButton = document.getElementById('slide-right');

let currentPosition = 0;
let maxPosition = 0;
let cardWidth = 0;

function getSlidesPerPage(containerWidth) {
    if (containerWidth >= 1200) return 4;
    if (containerWidth >= 900) return 3;
    if (containerWidth >= 600) return 2;
    return 1;
}

function renderStars(rating) {
    if (!rating || rating <= 0) {
        return '<span>Sem avaliações ainda</span>';
    }

    let starsHtml = '';

    for (let star = 1; star <= 5; star++) {
        if (rating >= star) {
            starsHtml += '<i class="fa-solid fa-star"></i>';
        } else if (rating >= star - 0.5) {
            starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star"></i>';
        }
    }

    return starsHtml;
}

function createPartnerCard(donor) {
    const card = document.createElement('div');

    card.classList.add('card', 'slide');
    card.innerHTML = `
        <div class="card-content">
            <div class="image">
                <img src="${donorLogoUrl(donor.id)}" alt="Logo do doador ${escapeHtml(donor.nomeEmpresa)}" />
            </div>
            <div class="partner-name">
                <span class="name">${escapeHtml(donor.nomeEmpresa)}</span>
            </div>
            <div class="rating">Sem avaliação</div>
            <div class="button">
                <a href="./pages/donor/statistics.html?id=${donor.id}">Ver mais</a>
            </div>
        </div>
    `;

    return card;
}

async function loadPartnerRating(donor, card) {
    try {
        const metrics = await fetchJson(`/doadores/${donor.id}/metricas`);
        const rating = parseFloat(metrics.taxaSatisfacao || 0);

        card.querySelector('.rating').innerHTML = renderStars(rating);
    } catch (error) {
        console.warn(`Failed to load metrics for donor ${donor.id}:`, error);
    }
}

function updateSlider() {
    slider.style.transition = `transform ${SLIDE_TRANSITION_MS}ms ease-in-out`;
    slider.style.transform = `translateX(-${currentPosition * cardWidth}px)`;

    setTimeout(updateButtons, SLIDE_TRANSITION_MS);
}

function updateButtons() {
    const isAtStart = currentPosition === 0;
    const isAtEnd = currentPosition >= maxPosition;

    slideLeftButton.classList.toggle('inactive', isAtStart);
    slideRightButton.classList.toggle('inactive', isAtEnd);
}

function slideLeft() {
    if (currentPosition > 0) {
        currentPosition--;
        updateSlider();
    }
}

function slideRight() {
    if (currentPosition < maxPosition) {
        currentPosition++;
        updateSlider();
    }
}

function resizeSlides() {
    const containerWidth = slidesContainer.offsetWidth;
    const slides = slider.getElementsByClassName('slide');
    const slidesPerPage = getSlidesPerPage(containerWidth);

    cardWidth = containerWidth / slidesPerPage;

    Array.from(slides).forEach((slide) => {
        slide.style.width = `${cardWidth}px`;
    });

    maxPosition = Math.max(0, slides.length - slidesPerPage);
    currentPosition = Math.min(currentPosition, maxPosition);
    slider.style.width = `${cardWidth * slides.length}px`;

    updateSlider();
}

function showEmptyPartners() {
    slider.innerHTML = `
        <div class="no-partners-message">
            <p>Não há doadores disponíveis no momento.</p>
        </div>
    `;
    slider.style.width = '100%';
    maxPosition = 0;
    currentPosition = 0;
    updateButtons();
}

async function loadPartners() {
    try {
        const donors = await fetchJson('/doadores');

        slider.innerHTML = '';

        if (donors.length === 0) {
            showEmptyPartners();
            return;
        }

        donors.forEach((donor) => {
            const card = createPartnerCard(donor);
            slider.appendChild(card);
            loadPartnerRating(donor, card);
        });

        resizeSlides();
    } catch (error) {
        console.error('Failed to load partners:', error);
    }
}

function setupSwipe() {
    let touchStartX = 0;

    slider.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', (event) => {
        const swipeDistance = touchStartX - event.changedTouches[0].screenX;

        if (swipeDistance > SWIPE_THRESHOLD_PX) {
            slideRight();
        } else if (swipeDistance < -SWIPE_THRESHOLD_PX) {
            slideLeft();
        }
    });
}

slideRightButton.addEventListener('click', slideRight);
slideLeftButton.addEventListener('click', slideLeft);
window.addEventListener('resize', resizeSlides);
setupSwipe();
loadPartners();
