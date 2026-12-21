const HOME_DONATIONS_LIMIT = 6;
const DONATION_DETAILS_PAGE = './pages/donation/donation-details.html';

function createHomeDonationCard(donation) {
    const detailsUrl = `${DONATION_DETAILS_PAGE}?id=${donation.id}`;
    const column = document.createElement('div');

    column.className = 'col-md-4';
    column.innerHTML = `
        <div class="card donation-card">
            <img src="${donationImageUrl(donation.id)}" class="card-img-top" alt="Imagem do produto" />
            <div class="card-body">
                <h5 class="card-title donation-title">${escapeHtml(donation.tituloAnuncio)}</h5>
                <p class="donor-badge">Carregando...</p>
                <p class="card-text donation-quantity">Quantidade: ${escapeHtml(donation.quantidade)}</p>
                <a href="${detailsUrl}" class="btn btn-primary">Solicitar</a>
            </div>
        </div>
    `;

    column.addEventListener('click', (event) => {
        if (!event.target.classList.contains('btn')) {
            window.location.href = detailsUrl;
        }
    });

    const donorBadge = column.querySelector('.donor-badge');

    fetchDonor(donation.idDoador)
        .then((donor) => {
            donorBadge.textContent = donor.nomeEmpresa;
        })
        .catch(() => {
            donorBadge.textContent = 'Doador desconhecido';
        });

    return column;
}

async function loadHomeDonations() {
    const container = document.getElementById('donations-container');
    const warning = document.getElementById('donations-warning');
    const viewMore = document.getElementById('view-more');

    try {
        const donations = await fetchJson('/doacoes');
        const availableDonations = donations.filter((donation) => donation.disponivel);

        if (availableDonations.length === 0) {
            warning.hidden = false;
            return;
        }

        container.replaceChildren(
            ...availableDonations.slice(0, HOME_DONATIONS_LIMIT).map(createHomeDonationCard)
        );
        viewMore.hidden = availableDonations.length <= HOME_DONATIONS_LIMIT;
    } catch (error) {
        console.error('Failed to load donations:', error);
        warning.textContent = 'Erro ao carregar as doações.';
        warning.hidden = false;
    }
}

loadHomeDonations();
