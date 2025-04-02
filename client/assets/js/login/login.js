let loginForm = document.querySelector('form');

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let email = document.querySelector('#email').value;
    let password = document.querySelector('#password').value;

    if (!loginForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    let loginType = document.querySelector('input[name="tipo"]:checked');

    if (!loginType) {
        displayMessage('Selecione o tipo de login.', 'warning');
        return;
    }

    loginType = loginType.value;

    if (loginType == 'Doador') {
        window.location.replace('../doador/consultar-doador.html');
    } else if (loginType == 'ONG') {
        window.location.replace('../organizacao/consultar-organizacao.html');
    }
});
