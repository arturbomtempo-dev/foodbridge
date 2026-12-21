function createAvailableDonationCard(donation) {
    const column = document.createElement('div');

    column.className = 'available-donation-card';
    column.innerHTML = `
        <div class="card">
            <img src="${donationImageUrl(donation.id)}" class="card-img-top" alt="Imagem da doação" />
            <div class="card-body">
                <h5 class="card-title">${escapeHtml(donation.tituloAnuncio)}</h5>
                <span class="badge mb-2">Carregando...</span>
                <p>Quantidade: <span>${escapeHtml(donation.quantidade)}</span></p>
            </div>
        </div>
    `;

    column.addEventListener('click', () => {
        window.location.href = `./donation-details.html?id=${donation.id}`;
    });

    const donorBadge = column.querySelector('.badge');

    fetchDonor(donation.idDoador)
        .then((donor) => {
            donorBadge.textContent = donor.nomeEmpresa;
        })
        .catch((error) => {
            console.error('Failed to load donor:', error);
            donorBadge.textContent = 'Doador desconhecido';
        });

    return column;
}

async function loadAvailableDonations() {
    const container = document.getElementById('donations-container');

    try {
        const donations = await fetchJson('/doacoes');
        const availableDonations = donations.filter((donation) => donation.disponivel);

        if (availableDonations.length === 0) {
            document.getElementById('donations-warning').hidden = false;
            return;
        }

        container.replaceChildren(...availableDonations.map(createAvailableDonationCard));
    } catch (error) {
        console.error('Failed to load donations:', error);
        container.innerHTML = '<p>Erro ao carregar as doações.</p>';
    }
}

loadAvailableDonations();
