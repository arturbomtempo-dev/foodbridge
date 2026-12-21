redirectAuthenticatedUser();

const loginForm = document.querySelector('form');

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!loginForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    const selectedType = document.querySelector('input[name="login-type"]:checked');

    if (!selectedType) {
        displayMessage('Selecione o tipo de login.', 'warning');
        return;
    }

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    await login(email, password, selectedType.value);
});

async function login(email, password, type) {
    try {
        const response = await fetch(apiUrl('/auth/login'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, type }),
        });

        if (!response.ok) {
            handleLoginError(response);
            return;
        }

        const data = await response.json();

        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userEmail', email);

        displayMessage('Login realizado com sucesso.', 'success');

        const profilePage =
            type === 'DONOR' ? '../donor/profile.html' : '../organization/profile.html';

        setTimeout(() => window.location.replace(profilePage), 1000);
    } catch (error) {
        console.error('Login request failed:', error);
        displayMessage('Erro ao fazer login. Tente novamente.', 'danger');
    }
}

function handleLoginError(response) {
    if (response.status === HTTP_UNAUTHORIZED) {
        displayMessage('E-mail ou senha incorretos.', 'warning');
        return;
    }

    displayMessage('Erro ao fazer login. Tente novamente.', 'danger');
}
