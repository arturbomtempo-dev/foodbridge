requireRole(ROLE_DONOR);

const donorUpdateForm = document.querySelector('form');
const submitButton = donorUpdateForm.querySelector('button[type="submit"]');
let donorId = null;

async function loadDonor() {
    try {
        const donor = await fetchDonorByEmail(getSession().email);

        donorId = donor.id;
        fillCompanyFields(donorUpdateForm, donor);
        donorUpdateForm.querySelector('#company-name').value = donor.nomeEmpresa || '';
    } catch (error) {
        console.error('Failed to load donor:', error);
        displayMessage('Erro ao carregar seus dados. Tente novamente mais tarde.', 'danger');
    }
}

async function updateDonor() {
    if (!donorUpdateForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    const donor = {
        ...readCompanyFields(donorUpdateForm),
        name: donorUpdateForm.querySelector('#company-name').value,
    };

    const validationError = validateCompanyFields(donor, {
        nameLabel: 'O nome da empresa',
        requireImage: false,
        requirePassword: false,
    });

    if (validationError) {
        displayMessage(validationError, 'warning');
        return;
    }

    if (!donorId) {
        window.location.href = '../auth/login.html';
        return;
    }

    const formData = new FormData();

    appendCompanyFields(formData, donor);
    formData.append('nomeEmpresa', donor.name);
    formData.append('senha', donor.password || '');

    try {
        await apiRequest(`/doadores/${donorId}`, {
            method: 'PUT',
            headers: authHeaders(),
            body: formData,
        });

        alert('Dados atualizados com sucesso.');
        localStorage.setItem('userEmail', donor.email);
        localStorage.removeItem('authToken');
        window.location.href = '../auth/login.html';
    } catch (error) {
        console.error('Failed to update donor:', error);
        displayMessage('Erro ao atualizar dados. Tente novamente.', 'danger');
    }
}

donorUpdateForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    submitButton.disabled = true;
    await updateDonor();
    submitButton.disabled = false;
});

loadDonor();
