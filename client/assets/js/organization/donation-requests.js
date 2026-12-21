requireRole(ROLE_ORGANIZATION);

const VISIBLE_STATUSES = [REQUEST_STATUS.PENDING, REQUEST_STATUS.ACCEPTED];

const STATUS_COLORS = {
    [REQUEST_STATUS.PENDING]: '#f99727',
    [REQUEST_STATUS.ACCEPTED]: '#3fbaac',
};

const cardsContainer = document.querySelector('.cards');

function createButton(label, className, onClick) {
    const button = document.createElement('button');

    button.className = `btn ${className}`;
    button.textContent = label;
    button.addEventListener('click', onClick);

    return button;
}

async function cancelRequest(requestId) {
    const result = await Swal.fire({
        title: 'Confirmação de cancelamento',
        text: 'Você está prestes a cancelar sua solicitação. Tem certeza de que deseja continuar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#b61559',
        cancelButtonColor: '#3fbaac',
        confirmButtonText: 'Sim, cancelar solicitação',
        cancelButtonText: 'Não',
    });

    if (!result.isConfirmed) {
        return;
    }

    try {
        await apiRequest(`/donation-requests/${requestId}/cancel`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
        });

        alert('Solicitação cancelada com sucesso.');
        window.location.reload();
    } catch (error) {
        console.error('Failed to cancel request:', error);
        alert('Erro ao cancelar solicitação.');
    }
}

function createRequestButtons(request, donation) {
    if (request.status === REQUEST_STATUS.PENDING) {
        return [
            createButton('Ver Detalhes', 'btn-primary', () => {
                window.location.href = `../donation/donation-details.html?id=${donation.id}`;
            }),
            createButton('Cancelar', 'btn-danger', () => cancelRequest(request.id)),
        ];
    }

    if (request.status === REQUEST_STATUS.ACCEPTED) {
        return [
            createButton('Avaliar', 'btn-primary', () => {
                window.location.href = `./evaluate-donation.html?id=${donation.id}`;
            }),
        ];
    }

    return [];
}

function createRequestCard(request, donation, donor) {
    const card = document.createElement('div');

    card.className = 'card';
    card.innerHTML = `
        <img src="${donationImageUrl(request.donationId)}" alt="Imagem do produto" class="card-img" />
        <div class="card-body">
            <h5 class="card-title">${escapeHtml(donation.title)}</h5>
            <p class="company">${escapeHtml(donor?.companyName)}</p>
            <p class="status">
                Status: <span class="status-text">${escapeHtml(formatRequestStatus(request.status))}</span>
            </p>
            <p class="quantity">Quantidade: ${escapeHtml(donation.quantity || '0')} unidades</p>
            <div class="card-buttons"></div>
        </div>
    `;

    const image = card.querySelector('img');
    image.onerror = () => {
        image.onerror = null;
        image.src = '../../assets/images/donation-placeholder.png';
    };

    const statusColor = STATUS_COLORS[request.status];

    if (statusColor) {
        card.querySelector('.status-text').style.color = statusColor;
    }

    card.querySelector('.card-buttons').append(...createRequestButtons(request, donation));

    return card;
}

async function loadDonationRequests() {
    try {
        const organization = await fetchOrganizationByEmail(getSession().email);
        const requests = (
            await fetchJson(`/donation-requests/organization/${organization.id}`)
        ).filter((request) => VISIBLE_STATUSES.includes(request.status) && request.donationId);

        if (requests.length === 0) {
            document.getElementById('warning').hidden = false;
            return;
        }

        for (const request of requests) {
            try {
                const donation = await fetchDonation(request.donationId);
                const donor = await fetchDonor(donation.donorId).catch(() => null);

                cardsContainer.appendChild(createRequestCard(request, donation, donor));
            } catch (error) {
                console.error('Failed to render request card:', error);
            }
        }
    } catch (error) {
        console.error('Failed to load requests:', error);
        cardsContainer.innerHTML = '<p class="text-center">Erro ao carregar solicitações</p>';
    }
}

loadDonationRequests();
