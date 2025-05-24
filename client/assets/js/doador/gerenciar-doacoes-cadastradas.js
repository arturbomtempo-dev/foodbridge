checkAccess('ROLE_DONOR');

document.querySelectorAll('.detail-btn').forEach((button) => {
    button.addEventListener('click', () => {
        window.location.href = '../doacao/visualizar-anuncio-doacao.html';
    });
});

document.querySelectorAll('.edit-btn').forEach((button) => {
    button.addEventListener('click', () => {
        window.location.href = '../doacao/editar-anuncio-doacao.html';
    });
});

document.querySelectorAll('.delete-btn').forEach((button) => {
    button.addEventListener('click', () => {
        Swal.fire({
            title: 'Confirmação de exclusão',
            text: 'Você está prestes a excluir sua doação. Esta ação é irreversível. Tem certeza de que deseja continuar?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#b61559',
            cancelButtonColor: '#3fbaac',
            confirmButtonText: 'Sim, excluir doação',
            cancelButtonText: 'Não',
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.replace('./gerenciar-doacoes-cadastradas.html');
            }
        });
    });
});
