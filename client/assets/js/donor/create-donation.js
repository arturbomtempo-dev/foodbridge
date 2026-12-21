requireRole(ROLE_DONOR);

const createDonationForm = document.querySelector('form');

createDonationForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!createDonationForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    const donation = readDonationFields(createDonationForm);
    const validationError = validateDonationFields(donation, { requireImage: true });

    if (validationError) {
        displayMessage(validationError, 'warning');
        return;
    }

    const { email } = getSession();

    if (!email) {
        displayMessage('Usuário não autenticado.', 'danger');
        return;
    }

    try {
        const donor = await fetchDonorByEmail(email);

        await apiRequest('/donations', {
            method: 'POST',
            body: buildDonationFormData(donation, donor.id),
        });

        alert('Doação cadastrada com sucesso.');
        createDonationForm.reset();
    } catch (error) {
        console.error('Failed to create donation:', error);
        displayMessage('Erro ao cadastrar a doação.', 'danger');
    }
});
