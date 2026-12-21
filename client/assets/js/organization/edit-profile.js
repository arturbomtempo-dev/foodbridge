requireRole(ROLE_ORGANIZATION);

const organizationUpdateForm = document.querySelector('form');
const submitButton = organizationUpdateForm.querySelector('button[type="submit"]');
let organizationId = null;

async function loadOrganization() {
    try {
        const organization = await fetchOrganizationByEmail(getSession().email);

        organizationId = organization.id;
        fillCompanyFields(organizationUpdateForm, organization);
        organizationUpdateForm.querySelector('#organization-name').value =
            organization.nomeOrganizacao || '';
        organizationUpdateForm.querySelector('#year-founded').value =
            organization.anoFundacao || '';

        organizationUpdateForm.querySelectorAll('input[name="cause"]').forEach((radio) => {
            radio.checked = radio.value === organization.causa;
        });
    } catch (error) {
        console.error('Failed to load organization:', error);
        displayMessage('Erro ao carregar seus dados. Tente novamente mais tarde.', 'danger');
    }
}

async function updateOrganization() {
    if (!organizationUpdateForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    const organization = readOrganizationFields(organizationUpdateForm);

    const validationError =
        validateCompanyFields(organization, {
            nameLabel: 'O nome da organização',
            requireImage: false,
            requirePassword: false,
        }) || (organization.cause ? '' : 'Selecione a causa da organização.');

    if (validationError) {
        displayMessage(validationError, 'warning');
        return;
    }

    if (!organizationId) {
        window.location.href = '../auth/login.html';
        return;
    }

    const formData = new FormData();

    appendOrganizationFields(formData, organization);

    if (organization.password) {
        formData.append('senha', organization.password);
    }

    try {
        await apiRequest(`/organizacoes/${organizationId}`, {
            method: 'PUT',
            headers: authHeaders(),
            body: formData,
        });

        alert('Dados atualizados com sucesso.');
        localStorage.setItem('userEmail', organization.email);
        localStorage.removeItem('authToken');
        window.location.href = '../auth/login.html';
    } catch (error) {
        console.error('Failed to update organization:', error);
        displayMessage('Erro ao atualizar dados. Tente novamente.', 'danger');
    }
}

organizationUpdateForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    submitButton.disabled = true;
    await updateOrganization();
    submitButton.disabled = false;
});

loadOrganization();
