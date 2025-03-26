document.addEventListener('DOMContentLoaded', () => {
    const email = localStorage.getItem('email');

    if (email) {
        const donorsList = JSON.parse(localStorage.getItem('donors')) || [];

        const donorData = donorsList.find((donor) => donor.email === email);

        if (donorData) {
            document.querySelector('#company-name').value = donorData.companyName || '';
            document.querySelector('#cnpj').value = donorData.cnpj || '';
            document.querySelector('#phone').value = donorData.phone || '';
            document.querySelector('#responsible-name').value = donorData.responsibleName || '';
            document.querySelector('#email').value = donorData.email || '';
            document.querySelector('#cep').value = donorData.cep || '';
            document.querySelector('#street').value = donorData.street || '';
            document.querySelector('#complement').value = donorData.complement || '';
            document.querySelector('#neighborhood').value = donorData.neighborhood || '';
            document.querySelector('#city').value = donorData.city || '';
        }
    }
});

let donorUpdateForm = document.querySelector('form');

donorUpdateForm.addEventListener('submit', (event) => {
    event.preventDefault();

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

    if (file) {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];

        if (!allowedTypes.includes(file.type)) {
            displayMessage('Selecione um arquivo de imagem válido (JPEG, PNG ou GIF).', 'warning');
            return;
        }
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
            fileName: file ? file.name : '',
            companyLogo: file ? fileBase64 : undefined,
            cep,
            street,
            complement,
            neighborhood,
            city,
            password,
        };

        let donorsList = JSON.parse(localStorage.getItem('donors')) || [];

        let donorIndex = donorsList.findIndex((donor) => donor.email === email);

        if (donorIndex !== -1) {
            donorsList[donorIndex] = donor;

            localStorage.setItem('donors', JSON.stringify(donorsList));

            displayMessage('Dados atualizados com sucesso!', 'success');
        } else {
            displayMessage('Doador não encontrado.', 'warning');
        }
    };

    if (file) {
        reader.readAsDataURL(file);
    } else {
        reader.onloadend();
    }
});
