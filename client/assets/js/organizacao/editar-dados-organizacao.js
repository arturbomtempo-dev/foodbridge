document.addEventListener('DOMContentLoaded', () => {
    const ong = {
        responsibleName: 'Artur Bomtempo',
        cnpj: '51234567000189',
        phone: '31987654321',
        cep: '30130010',
        city: 'Belo Horizonte',
        email: 'artur@cachorrosfeliz.br',
        neighborhood: 'Centro',
        street: 'Rua São Paulo',
        complement: '7B',
        companyName: 'ONG Cachorros Felizes',
        yearFounded: 2024,
        cause: 'Saúde e Bem Estar',
        companyLogo:
            'https://blog-static.petlove.com.br/wp-content/uploads/2020/09/Cachorro-feliz-Petlove.jpg',
    };

    document.querySelector('#organization-name').value = ong.companyName || '';
    document.querySelector('#year-founded').value = ong.yearFounded || '';
    document.querySelector('#cnpj').value = ong.cnpj || '';
    document.querySelector('#phone').value = ong.phone || '';
    document.querySelector('#responsible-name').value = ong.responsibleName || '';
    document.querySelector('#email').value = ong.email || '';
    document.querySelector('#cep').value = ong.cep || '';
    document.querySelector('#street').value = ong.street || '';
    document.querySelector('#complement').value = ong.complement || '';
    document.querySelector('#neighborhood').value = ong.neighborhood || '';
    document.querySelector('#city').value = ong.city || '';

    const causeRadio = document.querySelector(`input[name="cause"][value="${ong.cause}"]`);

    if (causeRadio) {
        causeRadio.checked = true;
    }
});

let organizationUpdateForm = document.querySelector('form');

organizationUpdateForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let organizationName = organizationUpdateForm.querySelector('#organization-name').value;
    let yearFounded = organizationUpdateForm.querySelector('#year-founded').value;
    let cnpj = organizationUpdateForm.querySelector('#cnpj').value.replace(/[^\d]/g, '');
    let phone = organizationUpdateForm.querySelector('#phone').value.replace(/[^\d]/g, '');
    let responsibleName = organizationUpdateForm.querySelector('#responsible-name').value;
    let email = organizationUpdateForm.querySelector('#email').value;
    let fileInput = document.querySelector('#company-image');
    let cep = organizationUpdateForm.querySelector('#cep').value.replace(/[^\d]/g, '');
    let street = organizationUpdateForm.querySelector('#street').value;
    let complement = organizationUpdateForm.querySelector('#complement').value;
    let neighborhood = organizationUpdateForm.querySelector('#neighborhood').value;
    let city = organizationUpdateForm.querySelector('#city').value;
    let password = organizationUpdateForm.querySelector('#password').value;
    let confirmPassword = organizationUpdateForm.querySelector('#confirm-password').value;
    let cause = document.querySelector('input[name="cause"]:checked');

    if (!organizationUpdateForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    if (organizationName.trim().length < 3) {
        displayMessage('O nome da empresa deve ter pelo menos 2 caracteres.', 'warning');
        return;
    }

    if (!/^\d{4}$/.test(yearFounded) || parseInt(yearFounded) < 1800) {
        displayMessage('O ano de fundação deve ter 4 dígitos e ser no mínimo 1800.', 'warning');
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

    if (!cause) {
        displayMessage('Selecione a causa principal da organização.', 'warning');
        return;
    }

    cause = cause.value;

    const reader = new FileReader();

    reader.onloadend = function () {
        const fileBase64 = reader.result;

        let org = {
            organizationName,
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
            cause,
        };

        displayMessage('Doador atualizados com sucesso.', 'success');
        console.log(org);
    };

    reader.readAsDataURL(file);
});
