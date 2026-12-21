requireRole(ROLE_DONOR);

const profileForm = document.getElementById('company-form');

async function loadProfileImage(donorId) {
    try {
        const response = await apiRequest(`/doadores/${donorId}/logo`, { headers: authHeaders() });
        const imageBlob = await response.blob();

        document.querySelector('.profile-pic').src = URL.createObjectURL(imageBlob);
    } catch (error) {
        console.warn('Donor image not found:', error);
    }
}

async function deleteAccount(donorId) {
    const result = await Swal.fire({
        title: 'Confirmação de exclusão',
        text: 'Você está prestes a excluir sua conta. Esta ação é irreversível. Tem certeza de que deseja continuar?',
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
        await apiRequest(`/doadores/${donorId}`, { method: 'DELETE' });
        alert('Sua conta foi excluída com sucesso.');
        localStorage.clear();
        setTimeout(() => window.location.replace('../../index.html'), 1500);
    } catch (error) {
        console.error('Failed to delete account:', error);
        alert('Erro ao excluir conta. Tente novamente.');
    }
}

async function loadProfile() {
    try {
        const donor = await fetchDonorByEmail(getSession().email);

        fillCompanyFields(profileForm, donor);
        document.getElementById('profile-name').textContent = donor.nomeEmpresa;
        document
            .getElementById('delete-account')
            .addEventListener('click', () => deleteAccount(donor.id));

        await loadProfileImage(donor.id);
    } catch (error) {
        console.error('Failed to load donor profile:', error);
        alert('Erro ao carregar dados. Tente novamente.');
    }
}

loadProfile();
