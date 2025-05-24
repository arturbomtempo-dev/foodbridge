checkAccess('ROLE_ORGANIZATION');

document.addEventListener('DOMContentLoaded', async () => {
    const email = localStorage.getItem('userEmail');
    const token = localStorage.getItem('authToken');

    if (!email || !token) {
        setTimeout(() => (window.location.href = '../login/login.html'), 1000);
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/organizacoes/${email}/email`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) throw new Error('Falha ao carregar dados do organização.');

        const organizacoes = await response.json();

        document.querySelector('#organization-name').value = organizacoes.nomeOrganizacao || '';
        document.querySelector('#year-founded').value = organizacoes.anoFundacao || '';
        document.querySelector('#cnpj').value = formatCNPJ(organizacoes.cnpj) || '';
        document.querySelector('#responsible-name').value = organizacoes.nomeResponsavel || '';
        document.querySelector('#phone').value = formatPhone(organizacoes.telefone) || '';
        document.querySelector('#email').value = organizacoes.email || '';
        document.querySelector('#cep').value = formatCEP(organizacoes.cep) || '';
        document.querySelector('#street').value = organizacoes.logradouro || '';
        document.querySelector('#complement').value = organizacoes.complemento || '';
        document.querySelector('#neighborhood').value = organizacoes.bairro || '';
        document.querySelector('#city').value = organizacoes.cidade || '';

        const causa = organizacoes.causa;
        if (causa) {
            document.querySelectorAll('input[name="cause"]').forEach((radio) => {
                if (radio.value === causa) radio.checked = true;
            });
        }

        localStorage.setItem('organizationId', organizacoes.id);

        if (organizacoes.id) {
            try {
                const imageResponse = await fetch(
                    `http://localhost:8080/organizacoes/${organizacoes.id}/logo`,
                    {
                        method: 'GET',
                        headers: { Authorization: `Bearer ${token}` },
                    }
                );

                if (imageResponse.ok) {
                    const imageBlob = await imageResponse.blob();
                    const imageUrl = URL.createObjectURL(imageBlob);
                    const profilePic = document.querySelector('.profile-pic');
                    if (profilePic) profilePic.src = imageUrl;
                }
            } catch (error) {
                console.warn('Não foi possível carregar a imagem:', error);
            }
        }
    } catch (error) {
        console.error('Erro ao carregar dados da organização:', error);
        displayMessage('Erro ao carregar seus dados. Tente novamente mais tarde.', 'danger');
    }
});

const organizationUpdateForm = document.querySelector('form');

organizationUpdateForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = organizationUpdateForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;

    const organizationName = document.querySelector('#organization-name').value;
    const yearFounded = document.querySelector('#year-founded').value;
    const cnpj = document.querySelector('#cnpj').value.replace(/[^\d]/g, '');
    const phone = document.querySelector('#phone').value.replace(/[^\d]/g, '');
    const responsibleName = document.querySelector('#responsible-name').value;
    const email = document.querySelector('#email').value;
    const fileInput = document.querySelector('#company-image');
    const cep = document.querySelector('#cep').value.replace(/[^\d]/g, '');
    const street = document.querySelector('#street').value;
    const complement = document.querySelector('#complement').value;
    const neighborhood = document.querySelector('#neighborhood').value;
    const city = document.querySelector('#city').value;
    const password = document.querySelector('#password').value;
    const confirmPassword = document.querySelector('#confirm-password').value;
    const cause = document.querySelector('input[name="cause"]:checked')?.value || '';

    if (!organizationUpdateForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (organizationName.trim().length < 3) {
        displayMessage('O nome da empresa deve ter pelo menos 3 caracteres.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (cnpj.length != 14) {
        displayMessage('Insira um CNPJ válido.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (phone.length !== 11) {
        displayMessage('Insira um telefone válido com DDD.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (responsibleName.trim().length < 5 || !/^[A-Za-zÀ-ÿ\s]+$/.test(responsibleName)) {
        displayMessage('Nome do responsável inválido.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    const file = fileInput.files[0];
    if (file && !['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) {
        displayMessage('Selecione um arquivo de imagem válido (JPEG, PNG ou GIF).', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (cep.length !== 8) {
        displayMessage('Insira um CEP válido.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (street.trim().length < 5) {
        displayMessage('Logradouro deve ter pelo menos 5 caracteres.', 'warning');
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
            'A senha deve ter pelo menos 8 caracteres, incluindo letras, números e símbolos.',
            'warning'
        );
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (password && password !== confirmPassword) {
        displayMessage('As senhas não coincidem.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    const token = localStorage.getItem('authToken');
    const organizationId = localStorage.getItem('organizationId');

    if (!token || !organizationId) {
        setTimeout(() => (window.location.href = '../login/login.html'), 1000);
        if (submitButton) submitButton.disabled = false;
        return;
    }

    if (!cause) {
        displayMessage('Selecione a causa da organização.', 'warning');
        if (submitButton) submitButton.disabled = false;
        return;
    }

    try {
        const oldEmail = localStorage.getItem('userEmail');
        const isEmailChanged = email !== oldEmail;

        const formData = new FormData();
        formData.append('nomeOrganizacao', organizationName);
        formData.append('anoFundacao', yearFounded);
        formData.append('nomeResponsavel', responsibleName);
        formData.append('cnpj', cnpj);
        formData.append('telefone', phone);
        formData.append('email', email);
        formData.append('cep', cep);
        formData.append('logradouro', street);
        formData.append('complemento', complement);
        formData.append('bairro', neighborhood);
        formData.append('cidade', city);
        formData.append('causa', cause);
        if (password) {
            formData.append('senha', password);
        }
        if (file) {
            formData.append('logo', file);
        }

        const response = await fetch(`http://localhost:8080/organizacoes/${organizationId}`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Erro ao atualizar dados');
        }

        alert('Dados atualizados com sucesso.');

        if (isEmailChanged) {
            localStorage.setItem('userEmail', email);
        }

        localStorage.removeItem('authToken');
        window.location.href = '../login/login.html';
    } catch (error) {
        console.error('Erro ao atualizar dados:', error);
        displayMessage('Erro ao atualizar dados: ' + error.message, 'danger');
        if (submitButton) submitButton.disabled = false;
    }
});

function getBasePath() {
    const path = window.location.pathname;
    return path.includes('editar-dados-organizacoes.html') ? '.' : './organizacoes';
}

function formatCNPJ(cnpj) {
    if (!cnpj) return '';
    return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
}

function formatPhone(phone) {
    if (!phone) return '';
    return phone.length === 11
        ? phone.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
        : phone.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
}

function formatCEP(cep) {
    if (!cep) return '';
    return cep.replace(/^(\d{5})(\d{3})$/, '$1-$2');
}

function displayMessage(message, type) {
    if (typeof showAlert === 'function') {
        showAlert(message, type);
    } else if (typeof showMessage === 'function') {
        showMessage(message, type);
    } else {
        alert(message);
    }
}
