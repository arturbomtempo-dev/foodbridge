document.querySelectorAll('.card-disponivel').forEach((card) => {
    card.addEventListener('click', () => {
        window.location.href = './visualizar-anuncio-doacao.html';
    });
});
