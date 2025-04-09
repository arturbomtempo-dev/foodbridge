document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('modal');
    const cancelarAcao = document.getElementById('cancelarAcao');
    const confirmarCancelamento = document.getElementById('confirmarCancelamento');
    let cardToCancel = null;

    const cards = document.querySelectorAll('.card');
    cards.forEach((card) => {
        const status = card.querySelector('.status').textContent;
        const cardButtons = card.querySelector('.card-buttons');

        if (status.includes('Aprovado')) {
            cardButtons.innerHTML = `
                <button class="btn btn-primary" style="width: 100%">Avaliar</button>
            `;
        }
    });

    const cancelButtons = document.querySelectorAll('.btn-danger');
    cancelButtons.forEach((button) => {
        button.addEventListener('click', () => {
            Swal.fire({
                title: 'Confirmação de cancelamento',
                text: 'Você está prestes a cancelar sua solicitação. Tem certeza de que deseja continuar?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#b61559',
                cancelButtonColor: '#3fbaac',
                confirmButtonText: 'Sim, cancelar solicitação',
                cancelButtonText: 'Não',
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.replace('./solicitacoes-doacao.html');
                }
            });
        });
    });
});
