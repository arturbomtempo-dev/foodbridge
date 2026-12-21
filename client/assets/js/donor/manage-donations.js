requireRole(ROLE_DONOR);

const cardsContainer = document.querySelector('.cards');

async function deleteDonation(donationId) {
    const result = await Swal.fire({
        title: 'Confirmação de exclusão',
        text: 'Você está prestes a excluir sua doação. Esta ação é irreversível. Tem certeza de que deseja continuar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#b61559',
        cancelButtonColor: '#3fbaac',
        confirmButtonText: 'Sim, excluir',
        cancelButtonText: 'Cancelar',
    });

    if (!result.isConfirmed) {
        return;
    }

    try {
        await apiRequest(`/doacoes/${donationId}`, { method: 'DELETE' });
        alert('A doação foi excluída com sucesso.');
        window.location.reload();
    } catch (error) {
        console.error('Failed to delete donation:', error);
        alert('Não foi possível excluir a doação.');
    }
}

function createManagedDonationCard(donation) {
    const card = document.createElement('div');

    card.className = 'card';
    card.innerHTML = `
        <img src="${donationImageUrl(donation.id)}" alt="Imagem da doação" class="card-img" />
        <div class="card-body">
            <h5 class="card-title">${escapeHtml(donation.tituloAnuncio)}</h5>
            <p class="quantity">Quantidade: ${escapeHtml(donation.quantidade)} unidade(s)</p>
            <div class="card-buttons">
                <button class="btn btn-primary details-button">Ver Detalhes</button>
                <button class="btn btn-secondary edit-button">Editar</button>
                <button class="btn btn-danger delete-button">Excluir</button>
            </div>
        </div>
    `;

    const image = card.querySelector('img');
    image.onerror = () => {
        image.onerror = null;
        image.src = '../../assets/images/donation-placeholder.png';
    };

    card.querySelector('.details-button').addEventListener('click', () => {
        window.location.href = `../donation/donation-details.html?id=${donation.id}`;
    });
    card.querySelector('.edit-button').addEventListener('click', () => {
        window.location.href = `../donation/edit-donation.html?id=${donation.id}`;
    });
    card.querySelector('.delete-button').addEventListener('click', () => {
        deleteDonation(donation.id);
    });

    return card;
}

async function loadManagedDonations() {
    try {
        const donor = await fetchDonorByEmail(getSession().email);
        const donations = await fetchJson(`/doacoes/doador/${donor.id}`);
        const activeDonations = donations.filter((donation) => donation.disponivel !== false);

        if (activeDonations.length === 0) {
            document.getElementById('warning').hidden = false;
            return;
        }

        cardsContainer.replaceChildren(...activeDonations.map(createManagedDonationCard));
    } catch (error) {
        console.error('Failed to load donations:', error);
        cardsContainer.innerHTML = '<p>Erro ao carregar doações. Tente novamente mais tarde.</p>';
    }
}

loadManagedDonations();
