requireRole(ROLE_ORGANIZATION);

const profileForm = document.getElementById('company-form');

async function loadProfileImage(organizationId) {
    try {
        const response = await apiRequest(`/organizations/${organizationId}/logo`, {
            headers: authHeaders(),
        });
        const imageBlob = await response.blob();

        document.querySelector('.profile-pic').src = URL.createObjectURL(imageBlob);
    } catch (error) {
        console.warn('Organization image not found:', error);
    }
}

async function deleteAccount(organizationId) {
    const result = await Swal.fire({
        title: 'Confirmação de exclusão',
        text: 'Você está prestes a excluir sua conta. Esta ação é irreversível. Deseja continuar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#b61559',
        cancelButtonColor: '#3fbaac',
        confirmButtonText: 'Sim, excluir conta',
        cancelButtonText: 'Cancelar',
    });

    if (!result.isConfirmed) {
        return;
    }

    try {
        await apiRequest(`/organizations/${organizationId}`, {
            method: 'DELETE',
            headers: authHeaders(),
        });
        Swal.fire('Conta excluída com sucesso!', '', 'success');
        localStorage.clear();
        setTimeout(() => window.location.replace('../../index.html'), 1500);
    } catch (error) {
        console.error('Failed to delete organization:', error);
        alert('Erro ao excluir conta. Tente novamente.');
    }
}

async function loadProfile() {
    try {
        const organization = await fetchOrganizationByEmail(getSession().email);

        fillCompanyFields(profileForm, organization);
        profileForm.querySelector('#year-founded').value = organization.foundingYear;
        profileForm.querySelector('#cause').value = formatCause(organization.cause);
        document.getElementById('profile-name').textContent = organization.organizationName;
        document
            .getElementById('delete-account')
            .addEventListener('click', () => deleteAccount(organization.id));

        await loadProfileImage(organization.id);
    } catch (error) {
        console.error('Failed to load organization profile:', error);
        alert('Erro ao carregar dados. Tente novamente.');
    }
}

loadProfile();
