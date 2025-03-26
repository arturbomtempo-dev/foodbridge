let passwordResetForm = document.querySelector('form');

passwordResetForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let email = passwordResetForm.querySelector('#email').value;

    if (!passwordResetForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    displayMessage('E-mail de redefinição de senha enviado.', 'success');
});
