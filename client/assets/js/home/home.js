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

    async function carregarDoadores() {
        try {
            const response = await fetch('http://localhost:8080/doadores');
            const doadores = await response.json();

            slider.innerHTML = ''; // limpa o conteúdo

            if (doadores.length === 0) {
                // Exibe mensagem de vazio
                slider.innerHTML = `
        <div class="no-doadores-message" style="padding: 50px; text-align: center; width: 100%; color: white;">
          <p>Não há doadores disponíveis no momento.</p>
        </div>
      `;
                // Ajusta parâmetros para evitar erros no slider
                slidesCount = 0;
                maxPosition = 0;
                currentPosition = 0;
                slider.style.width = '100%';
                toggleButtons();
                return; // sai da função para não continuar o restante
            }

            doadores.forEach(doador => {
                const logoUrl = `http://localhost:8080/doadores/${doador.id}/logo`;

                const card = document.createElement('div');
                card.classList.add('card', 'slide');
                card.innerHTML = `
        <div class="card-content">
          <div class="image">
            <img src="${logoUrl}" alt="Logo do doador ${doador.nomeEmpresa}">
          </div>
          <div class="name-enterprise">
            <span class="name">${doador.nomeEmpresa}</span>
          </div>
          <div class="rating">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </div>
          <div class="button">
            <button class="seeMore">Ver mais</button>
          </div>
        </div>
      `;

                slider.appendChild(card);
            });

            setParams(container.offsetWidth);

        } catch (error) {
            console.error('Erro ao carregar doadores:', error);
        }
    }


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

        Array.from(slides).forEach((slide) => {
            slide.style.width = `${cardWidth}px`;
        });

        maxPosition = slidesCount - slidesPerPage;
        if (maxPosition < 0) maxPosition = 0;

        currentPosition = Math.min(currentPosition, maxPosition);
        currentPosition = Math.max(0, currentPosition);

        slider.style.width = `${cardWidth * slidesCount}px`;

        updateSlider(toggleButtons);
    }

    btnRight.addEventListener('click', slideRight);
    btnLeft.addEventListener('click', slideLeft);

    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', (e) => {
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

    carregarDoadores();
});
