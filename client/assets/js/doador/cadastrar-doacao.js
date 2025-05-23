checkAccess('ROLE_DONOR');

let adRegistrationForm = document.querySelector('form');

adRegistrationForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    let adTitle = adRegistrationForm.querySelector('#ad-title').value;
    let manufacturingDate = adRegistrationForm
        .querySelector('#manufacturing-date')
        .value.replace(/[^\d]/g, '');
    let expirationDate = adRegistrationForm
        .querySelector('#expiration-date')
        .value.replace(/[^\d]/g, '');
    let itensQuantity = adRegistrationForm.querySelector('#itens-quantity').value;
    let adImage = document.querySelector('#ad-image');

    if (!adRegistrationForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    if (adTitle.trim().length < 3) {
        displayMessage('O título do anúncio deve ter pelo menos 3 caracteres.', 'warning');
        return;
    }

    const manuDay = parseInt(manufacturingDate.substring(0, 2));
    const manuMonth = parseInt(manufacturingDate.substring(2, 4));
    const manuYear = parseInt(manufacturingDate.substring(4));

    if (!isValidDate(manuDay, manuMonth, manuYear) || manuYear < 2010) {
        displayMessage('Data de fabricação inválida. O ano deve ser 2010 ou posterior.', 'warning');
        return;
    }

    const expDay = parseInt(expirationDate.substring(0, 2));
    const expMonth = parseInt(expirationDate.substring(2, 4));
    const expYear = parseInt(expirationDate.substring(4));

    if (!isValidDate(expDay, expMonth, expYear) || expYear < new Date().getFullYear()) {
        displayMessage('Data de validade inválida.', 'warning');
        return;
    }

    const manuDateObj = new Date(manuYear, manuMonth - 1, manuDay);
    const expDateObj = new Date(expYear, expMonth - 1, expDay);

    if (expDateObj <= manuDateObj) {
        displayMessage('A data de validade deve ser posterior à data de fabricação.', 'warning');
        return;
    }

    if (parseInt(itensQuantity) < 1) {
        displayMessage('A quantidade de itens deve ser maior ou igual a 1.', 'warning');
        return;
    }

    let file = adImage.files[0];

    if (!file) {
        displayMessage('Selecione uma imagem para a doação.', 'warning');
        return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];

    if (!allowedTypes.includes(file.type)) {
        displayMessage('Selecione um arquivo de imagem válido (JPEG, PNG ou GIF).', 'warning');
        return;
    }

    const donorEmail = localStorage.getItem('userEmail');
    if (!donorEmail) {
        displayMessage('Usuário não autenticado.', 'danger');
        return;
    }

    try {
        const donorResponse = await fetch(
            `http://localhost:8080/doadores/${encodeURIComponent(donorEmail)}/email`
        );
        if (!donorResponse.ok) {
            throw new Error('Doador não encontrado.');
        }

        const donorData = await donorResponse.json();
        const idDoador = donorData.id;

        const formData = new FormData();
        formData.append('tituloAnuncio', adTitle);
        formData.append('dataFabricacao', manuDateObj.toISOString().split('T')[0]);
        formData.append('dataValidade', expDateObj.toISOString().split('T')[0]);
        formData.append('quantidade', itensQuantity);
        formData.append('imagem', file);
        formData.append('idDoador', idDoador);

        const response = await fetch('http://localhost:8080/doacoes', {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Erro ao cadastrar a doação.');
        }

        alert('Doação cadastrada com sucesso.');
        label.textContent = 'Selecione uma imagem da doação';
    } catch (error) {
        console.error(error);
        displayMessage(`Erro: ${error.message}`, 'danger');
    }
});

const fileInput = document.querySelector('#ad-image');
const label = document.querySelector('#custom-file-label');

fileInput.addEventListener('change', function () {
    if (fileInput.files.length > 0) {
        label.textContent = fileInput.files[0].name;
    } else {
        label.textContent = 'Selecione uma imagem da doação';
    }
});
