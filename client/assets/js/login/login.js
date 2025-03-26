let loginForm = document.querySelector('form');

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let email = document.querySelector('#email').value;
    let password = document.querySelector('#password').value;

    if (!loginForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    let donors = JSON.parse(localStorage.getItem('donors')) || [];

    let matchedDonor = donors.find((donor) => donor.email === email && donor.password === password);

    if (matchedDonor) {
        localStorage.setItem('email', email);

        window.location.href = '../doador/consultar-doador.html';
    } else {
        displayMessage('Login ou senha incorretos.', 'warning');
    }
});
