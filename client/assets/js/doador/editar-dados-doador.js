document.addEventListener('DOMContentLoaded', () => {
    const doador = {
        responsibleName: 'Vovó Marta',
        cnpj: '51234567000189',
        phone: '31987654321',
        cep: '30130010',
        city: 'Belo Horizonte',
        email: 'vovo@gmail.com',
        neighborhood: 'Centro',
        street: 'Rua Rio de Janeiro',
        complement: '678',
        companyName: 'Restaurante da Vovó',
        companyLogo:
            'https://static.ifood-static.com.br/image/upload/t_high/logosgde/6728c4de-4793-4d16-a4d8-209ba208b90b/202303052335_bR3p_i.jpg',
    };

    document.querySelector('#company-name').value = doador.companyName || '';
    document.querySelector('#cnpj').value = doador.cnpj || '';
    document.querySelector('#phone').value = doador.phone || '';
    document.querySelector('#responsible-name').value = doador.responsibleName || '';
    document.querySelector('#email').value = doador.email || '';
    document.querySelector('#cep').value = doador.cep || '';
    document.querySelector('#street').value = doador.street || '';
    document.querySelector('#complement').value = doador.complement || '';
    document.querySelector('#neighborhood').value = doador.neighborhood || '';
    document.querySelector('#city').value = doador.city || '';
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

        console.log(donor);
        displayMessage('Dados atualizados com sucesso!', 'success');
    };
});
