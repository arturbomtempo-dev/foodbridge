let passwordResetForm = document.querySelector('form');

passwordResetForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let email = passwordResetForm.querySelector('#email').value;

    if (!passwordResetForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    fetch('http://localhost:8080/auth/reset-password', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email }),
    })
        .then(async (response) => {
            if (response.ok) {
                displayMessage('E-mail de redefinição de senha enviado.', 'success');
            } else {
                displayMessage('E-mail não encontrado. Por favor, verifique e tente novamente.', 'warning');
            }
        })
        .catch((error) => {
            console.error('Erro ao fazer requisição:', error);
            displayMessage('Erro ao conectar com o servidor.', 'danger');
        });
});
