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

async function createDonor(donor) {
    const formData = new FormData();

    appendCompanyFields(formData, donor);
    formData.append('companyName', donor.name);

    try {
        await apiRequest('/donors', { method: 'POST', body: formData });
        alert('Doador cadastrado com sucesso.');
    } catch (error) {
        console.error('Failed to create donor:', error);

        if (error.status === HTTP_CONFLICT) {
            displayMessage(
                'O doador já existe. Verifique se o e-mail ou o CNPJ são únicos.',
                'warning'
            );
            return;
        }

        displayMessage('Erro ao cadastrar doador. Tente novamente.', 'danger');
    }
}
