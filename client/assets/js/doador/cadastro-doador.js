let donorRegistrationForm = document.querySelector('form');

donorRegistrationForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let companyName = donorRegistrationForm.querySelector('#company-name').value;
    let cnpj = donorRegistrationForm.querySelector('#cnpj').value.replace(/[^\d]/g, '');
    let phone = donorRegistrationForm.querySelector('#phone').value.replace(/[^\d]/g, '');
    let responsibleName = donorRegistrationForm.querySelector('#responsible-name').value;
    let email = donorRegistrationForm.querySelector('#email').value;
    let fileInput = document.querySelector('#company-image');
    let cep = donorRegistrationForm.querySelector('#cep').value.replace(/[^\d]/g, '');
    let street = donorRegistrationForm.querySelector('#street').value;
    let complement = donorRegistrationForm.querySelector('#complement').value;
    let neighborhood = donorRegistrationForm.querySelector('#neighborhood').value;
    let city = donorRegistrationForm.querySelector('#city').value;
    let password = donorRegistrationForm.querySelector('#password').value;
    let confirmPassword = donorRegistrationForm.querySelector('#confirm-password').value;

    if (!donorRegistrationForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    if (companyName.trim().length < 3) {
        displayMessage('O nome da empresa deve ter pelo menos 2 caracteres.', 'warning');
        return;
    }

    if (cnpj.length != 14) {
        displayMessage('Insira um CNPJ válido (formato: xx.xxx.xxx/xxxx-xx).', 'warning');
        return;
    }

    if (phone.length !== 11) {
        displayMessage(
            'Insira um número de telefone válido com DDD (formato: (XX) XXXXX-XXXX).',
            'warning'
        );
        return;
    }

    if (responsibleName.trim().length < 5 || !/^[A-Za-zÀ-ÿ\s]+$/.test(responsibleName)) {
        displayMessage(
            'O nome do responsável deve ter pelo menos 5 caracteres e conter apenas letras e espaços.',
            'warning'
        );
        return;
    }

    let file = fileInput.files[0];

    if (!file) {
        displayMessage('Selecione uma imagem.', 'warning');
        return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];

    if (!allowedTypes.includes(file.type)) {
        displayMessage('Selecione um arquivo de imagem válido (JPEG, PNG ou GIF).', 'warning');
        return;
    }

    if (cep.length !== 8) {
        displayMessage('Insira um CEP válido (formato: XXXXX-XXX).', 'warning');
        return;
    }

    if (street.trim().length < 5) {
        displayMessage('O logradouro deve ter pelo menos 5 caracteres.', 'warning');
        return;
    }

    if (neighborhood.trim().length < 3) {
        displayMessage('O bairro deve ter pelo menos 3 caracteres.', 'warning');
        return;
    }

    if (city.trim().length < 3) {
        displayMessage('A cidade deve ter pelo menos 3 caracteres.', 'warning');
        return;
    }

    if (
        password.length < 8 ||
        !/[A-Za-z]/.test(password) ||
        !/\d/.test(password) ||
        !/[!@#$%^&*(),.?":{}|<>]/.test(password)
    ) {
        displayMessage(
            'A senha deve ter pelo menos 8 caracteres, incluindo letras, números e caracteres especiais.',
            'warning'
        );
        return;
    }

    if (password !== confirmPassword) {
        displayMessage('As senhas não se coincidem.', 'warning');
        return;
    }

    const reader = new FileReader();
    
    reader.onloadend = function () {
        const fileBase64 = reader.result;

        let donor = {
            companyName,
            cnpj,
            phone,
            responsibleName,
            email,
            fileName: file.name,
            companyLogo: fileBase64,
            cep,
            street,
            complement,
            neighborhood,
            city,
            password,
        };

        let donors = JSON.parse(localStorage.getItem('donors')) || [];

        donors.push(donor);

        localStorage.setItem('donors', JSON.stringify(donors));

        displayMessage('Doador cadastrado com sucesso.', 'success');
    };

    reader.readAsDataURL(file);
});
