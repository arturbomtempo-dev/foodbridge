checkAccess('ROLE_PUBLIC', true);

let loginForm = document.querySelector('form');

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    let email = document.querySelector('#email').value;
    let password = document.querySelector('#password').value;

    if (!loginForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    let loginTypeInput = document.querySelector('input[name="tipo"]:checked');

    if (!loginTypeInput) {
        displayMessage('Selecione o tipo de login.', 'warning');
        return;
    }

    let loginType = loginTypeInput.value;
    let type = loginType === 'Doador' ? 'DONOR' : 'ORGANIZATION';

    await loggedUser(email, password, type);
});

async function loggedUser(email, password, type) {
    try {
        const response = await fetch('http://localhost:8080/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password, type }),
        });

        if (response.ok) {
            const data = await response.json();

            localStorage.setItem('authToken', data.token);
            localStorage.setItem('userEmail', email);

            displayMessage('Login realizado com sucesso.', 'success');

            setTimeout(() => {
                if (type === 'DONOR') {
                    window.location.replace('../doador/consultar-doador.html');
                } else {
                    window.location.replace('../organizacao/consultar-organizacao.html');
                }
            }, 1000);
        } else {
            const errorData = await response.json();

            if (response.status === 500 && errorData.message === 'Doador não encontrado.') {
                displayMessage(
                    'Usuário não encontrado. Por favor, verifique suas informações de cadastro.',
                    'danger'
                );
            } else if (
                response.status === 500 &&
                errorData.message === 'Organização não encontrada.'
            ) {
                displayMessage(
                    'Organização não encontrada. Por favor, verifique suas informações de cadastro.',
                    'danger'
                );
            } else if (response.status === 401) {
                displayMessage('E-mail ou senha incorretos.', 'warning');
            } else {
                displayMessage('Erro ao fazer login. Tente novamente.', 'danger');
            }
        }
    } catch (error) {
        console.error('Erro ao fazer login:', error);
        displayMessage('Erro ao fazer login. Tente novamente.', 'danger');
    }
}
