const passwordResetForm = document.querySelector('form');

passwordResetForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!passwordResetForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    const email = document.getElementById('email').value;

    try {
        const response = await fetch(apiUrl('/auth/reset-password'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
        });

        if (response.ok) {
            displayMessage('E-mail de redefinição de senha enviado.', 'success');
        } else {
            displayMessage(
                'E-mail não encontrado. Por favor, verifique e tente novamente.',
                'warning'
            );
        }
    } catch (error) {
        console.error('Password reset request failed:', error);
        displayMessage('Erro ao conectar com o servidor.', 'danger');
    }
});
