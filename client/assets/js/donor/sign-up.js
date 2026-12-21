redirectAuthenticatedUser();

const donorSignUpForm = document.querySelector('form');

donorSignUpForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!donorSignUpForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    const donor = {
        ...readCompanyFields(donorSignUpForm),
        name: donorSignUpForm.querySelector('#company-name').value,
    };

    const validationError = validateCompanyFields(donor, {
        nameLabel: 'O nome da empresa',
        requireImage: true,
        requirePassword: true,
    });

    if (validationError) {
        displayMessage(validationError, 'warning');
        return;
    }

    await createDonor(donor);
});

async function isDonorRegistered(donor) {
    try {
        const donors = await fetchJson('/doadores');

        return donors.some(
            (existing) =>
                existing.cnpj === donor.cnpj ||
                existing.email.toLowerCase() === donor.email.toLowerCase()
        );
    } catch (error) {
        console.error('Failed to load donors:', error);
        return false;
    }
}

async function createDonor(donor) {
    if (await isDonorRegistered(donor)) {
        displayMessage(
            'O doador já existe. Verifique se o e-mail ou o CNPJ são únicos.',
            'warning'
        );
        return;
    }

    const formData = new FormData();

    appendCompanyFields(formData, donor);
    formData.append('nomeEmpresa', donor.name);
    formData.append('senha', donor.password);

    try {
        await apiRequest('/doadores', { method: 'POST', body: formData });
        alert('Doador cadastrado com sucesso.');
    } catch (error) {
        console.error('Failed to create donor:', error);
        displayMessage('Erro ao cadastrar doador. Tente novamente.', 'danger');
    }
}
