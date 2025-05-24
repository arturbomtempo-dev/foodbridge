checkAccess('ROLE_DONOR');

document.addEventListener('DOMContentLoaded', async () => {
    const email = localStorage.getItem('userEmail');
    const token = localStorage.getItem('authToken');

    if (!email || !token) {
        setTimeout(() => (window.location.href = '../login/login.html'), 1000);
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/doadores/${email}/email`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Falha ao carregar dados do doador');
        }

        const doador = await response.json();

        document.querySelector('#company-name').value = doador.nomeEmpresa || '';
        document.querySelector('#cnpj').value = formatCNPJ(doador.cnpj) || '';
        document.querySelector('#phone').value = formatPhone(doador.telefone) || '';
        document.querySelector('#responsible-name').value = doador.nomeResponsavel || '';
        document.querySelector('#email').value = doador.email || '';
        document.querySelector('#cep').value = formatCEP(doador.cep) || '';
        document.querySelector('#street').value = doador.logradouro || '';
        document.querySelector('#complement').value = doador.complemento || '';
        document.querySelector('#neighborhood').value = doador.bairro || '';
        document.querySelector('#city').value = doador.cidade || '';

        localStorage.setItem('donorId', doador.id);

        if (doador.id) {
            try {
                const imageResponse = await fetch(
                    `http://localhost:8080/doadores/${doador.id}/logo`,
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (imageResponse.ok) {
                    const imageBlob = await imageResponse.blob();
                    const imageUrl = URL.createObjectURL(imageBlob);

                    if (document.querySelector('.profile-pic')) {
                        document.querySelector('.profile-pic').src = imageUrl;
                    }
                }
            } catch (error) {
                console.warn('Não foi possível carregar a imagem do doador:', error);
            }
        }
    } catch (error) {
        console.error('Erro ao carregar dados do doador:', error);
        displayMessage('Erro ao carregar seus dados. Tente novamente mais tarde.', 'danger');
    }
});

let donorUpdateForm = document.querySelector('form');

donorUpdateForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = donorUpdateForm.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.disabled = true;
    }

    let companyName = donorUpdateForm.querySelector('#company-name').value;
    let cnpj = donorUpdateForm.querySelector('#cnpj').value.replace(/[^\d]/g, '');
    let phone = donorUpdateForm.querySelector('#phone').value.replace(/[^\d]/g, '');
    let responsibleName = donorUpdateForm.querySelector('#responsible-name').value;
    let email = donorUpdateForm.querySelector('#email').value;
    let fileInput = document.querySelector('#company-image');
    let cep = donorUpdateForm.querySelector('#cep').value.replace(/[^\d]/g, '');
    let street = donorUpdateForm.querySelector('#street').value;
    let complement = donorUpdateForm.querySelector('#complement').value;
    let neighborhood = donorUpdateForm.querySelector('#neighborhood').value;
    let city = donorUpdateForm.querySelector('#city').value;
    let password = donorUpdateForm.querySelector('#password').value;
    let confirmPassword = donorUpdateForm.querySelector('#confirm-password').value;

    if (!donorUpdateForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (companyName.trim().length < 3) {
        displayMessage('O nome da empresa deve ter pelo menos 2 caracteres.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (cnpj.length != 14) {
        displayMessage('Insira um CNPJ válido (formato: xx.xxx.xxx/xxxx-xx).', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (phone.length !== 11) {
        displayMessage(
            'Insira um número de telefone válido com DDD (formato: (XX) XXXXX-XXXX).',
            'warning'
        );
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (responsibleName.trim().length < 5 || !/^[A-Za-zÀ-ÿ\s]+$/.test(responsibleName)) {
        displayMessage(
            'O nome do responsável deve ter pelo menos 5 caracteres e conter apenas letras e espaços.',
            'warning'
        );
        if (submitButton) submitButton.disabled = false;
        return;
    }

    let file = fileInput.files[0];

    if (file) {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];

        if (!allowedTypes.includes(file.type)) {
            displayMessage('Selecione um arquivo de imagem válido (JPEG, PNG ou GIF).', 'warning');
            if (submitButton) submitButton.disabled = false;
            return;
        }
    }

    if (cep.length !== 8) {
        displayMessage('Insira um CEP válido (formato: XXXXX-XXX).', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (street.trim().length < 5) {
        displayMessage('O logradouro deve ter pelo menos 5 caracteres.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (neighborhood.trim().length < 3) {
        displayMessage('O bairro deve ter pelo menos 3 caracteres.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (city.trim().length < 3) {
        displayMessage('A cidade deve ter pelo menos 3 caracteres.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (
        password &&
        (password.length < 8 ||
            !/[A-Za-z]/.test(password) ||
            !/\d/.test(password) ||
            !/[!@#$%^&*(),.?":{}|<>]/.test(password))
    ) {
        displayMessage(
            'A senha deve ter pelo menos 8 caracteres, incluindo letras, números e caracteres especiais.',
            'warning'
        );
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (password && password !== confirmPassword) {
        displayMessage('As senhas não se coincidem.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    const token = localStorage.getItem('authToken');
    const donorId = localStorage.getItem('donorId');

    if (!token || !donorId) {
        setTimeout(() => (window.location.href = '../login/login.html'), 1000);
        if (submitButton) submitButton.disabled = false;
        return;
    }

    try {
        const oldEmail = localStorage.getItem('userEmail');
        const isEmailChanged = email !== oldEmail;

        const formData = new FormData();
        formData.append('nomeEmpresa', companyName);
        formData.append('nomeResponsavel', responsibleName);
        formData.append('cnpj', cnpj);
        formData.append('telefone', phone);
        formData.append('email', email);
        formData.append('cep', cep);
        formData.append('logradouro', street);
        formData.append('complemento', complement);
        formData.append('bairro', neighborhood);
        formData.append('cidade', city);
        formData.append('senha', password || '');

        if (fileInput.files.length > 0) {
            formData.append('logo', fileInput.files[0]);
        }

        console.log('Enviando request para:', `http://localhost:8080/doadores/${donorId}`);

        const response = await fetch(`http://localhost:8080/doadores/${donorId}`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Resposta de erro do servidor:', errorText);
            throw new Error(errorText || 'Erro ao atualizar dados');
        }

        alert('Dados atualizados com sucesso.');

        if (isEmailChanged) {
            localStorage.setItem('userEmail', email);
        }

        localStorage.removeItem('authToken');

        try {
            window.location.href = '../login/login.html';
        } catch (e) {
            console.error('Erro no redirecionamento:', e);
            document.location.href = '../login/login.html';
        }
    } catch (error) {
        console.error('Erro ao atualizar dados:', error);
        displayMessage('Erro ao atualizar dados: ' + error.message, 'danger');
        if (submitButton) submitButton.disabled = false;
    }
});

function getBasePath() {
    const currentPath = window.location.pathname;
    console.log('Path atual:', currentPath);

    if (currentPath.includes('editar-dados-doador.html')) {
        return '.';
    }
    else if (currentPath.includes('/doador/')) {
        return '.';
    } else {
        return './doador';
    }
}

function formatCNPJ(cnpj) {
    if (!cnpj) return '';
    return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
}

function formatPhone(phone) {
    if (!phone) return '';
    if (phone.length === 11) {
        return phone.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (phone.length === 10) {
        return phone.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
    }
    return phone;
}

function formatCEP(cep) {
    if (!cep) return '';
    return cep.replace(/^(\d{5})(\d{3})$/, '$1-$2');
}

function displayMessage(message, type) {
    console.log(`${type}: ${message}`);

    if (typeof showAlert === 'function') {
        showAlert(message, type);
    } else if (typeof showMessage === 'function') {
        showMessage(message, type);
    } else {
        alert(message);
    }
}
