checkAccess('ROLE_PUBLIC', true);

document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card) => {
        const statusText = card.querySelector('.status-text').textContent;
        const cardButtons = card.querySelector('.card-buttons');
        const verDetalhesButton = card.querySelector('.view-details');
        const cancelButton = card.querySelector('.btn-danger');

        if (statusText.includes('Aprovado')) {
            verDetalhesButton.style.display = 'none';
            cancelButton.style.display = 'none';

            const avaliarButton = document.createElement('button');
            avaliarButton.className = 'btn btn-primary';
            avaliarButton.textContent = 'Avaliar';
            cardButtons.appendChild(avaliarButton);

            avaliarButton.addEventListener('click', () => {
                window.location.href = '../doacao/avaliacao-doacao.html';
            });
        }
        
        if (verDetalhesButton) {
            verDetalhesButton.addEventListener('click', () => {
                window.location.href = '../doacao/visualizar-anuncio-doacao.html';
            });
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
                    window.location.href = './solicitacoes-doacao.html';
                }
            });
        });
    });
});
