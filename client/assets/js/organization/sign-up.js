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

async function createOrganization(organization) {
    const formData = new FormData();

    appendOrganizationFields(formData, organization);

    try {
        await apiRequest('/organizations', { method: 'POST', body: formData });
        alert('Organização cadastrada com sucesso.');
    } catch (error) {
        console.error('Failed to create organization:', error);

        if (error.status === HTTP_CONFLICT) {
            displayMessage(
                'A organização já existe. Verifique se o e-mail ou o CNPJ são únicos.',
                'warning'
            );
            return;
        }

        displayMessage('Erro ao cadastrar organização. Tente novamente.', 'danger');
    }
}
