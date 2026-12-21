redirectAuthenticatedUser();

const organizationSignUpForm = document.querySelector('form');

organizationSignUpForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!organizationSignUpForm.checkValidity()) {
        displayMessage('Preencha o formulário corretamente.', 'warning');
        return;
    }

    const organization = readOrganizationFields(organizationSignUpForm);

    const validationError =
        validateCompanyFields(organization, {
            nameLabel: 'O nome da organização',
            requireImage: true,
            requirePassword: true,
        }) || (organization.cause ? '' : 'Selecione a causa principal da organização.');

    if (validationError) {
        displayMessage(validationError, 'warning');
        return;
    }

    await createOrganization(organization);
});

async function isOrganizationRegistered(organization) {
    try {
        const organizations = await fetchJson('/organizacoes');

        return organizations.some(
            (existing) =>
                existing.cnpj === organization.cnpj ||
                existing.email.toLowerCase() === organization.email.toLowerCase()
        );
    } catch (error) {
        console.error('Failed to load organizations:', error);
        return false;
    }
}

async function createOrganization(organization) {
    if (await isOrganizationRegistered(organization)) {
        displayMessage(
            'A organização já existe. Verifique se o e-mail ou o CNPJ são únicos.',
            'warning'
        );
        return;
    }

    const formData = new FormData();

    appendOrganizationFields(formData, organization);
    formData.append('senha', organization.password);

    try {
        await apiRequest('/organizacoes', { method: 'POST', body: formData });
        alert('Organização cadastrada com sucesso.');
    } catch (error) {
        console.error('Failed to create organization:', error);
        displayMessage('Erro ao cadastrar organização. Tente novamente.', 'danger');
    }
}
