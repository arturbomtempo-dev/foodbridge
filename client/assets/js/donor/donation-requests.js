requireRole(ROLE_DONOR);

const VISIBLE_STATUSES = [REQUEST_STATUS.PENDING, REQUEST_STATUS.ACCEPTED];

const REQUEST_ACTIONS = {
    accept: { endpoint: 'accept', pastTense: 'aceita', infinitive: 'aceitar' },
    deny: { endpoint: 'reject', pastTense: 'negada', infinitive: 'negar' },
};

const requestsContainer = document.getElementById('requests-container');

async function handleRequest(requestId, actionName) {
    const action = REQUEST_ACTIONS[actionName];

    try {
        await apiRequest(`/donation-requests/${requestId}/${action.endpoint}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
        });

        alert(`Solicitação ${action.pastTense} com sucesso!`);
        window.location.reload();
    } catch (error) {
        console.error(`Failed to ${actionName} request:`, error);
        alert(`Erro ao ${action.infinitive} a solicitação.`);
    }
}

function createRequestCard(request, organization) {
    const column = document.createElement('div');
    const requestDate = new Date(request.requestedAt).toLocaleDateString('pt-BR');
    const phone = organization.phone ? formatPhone(organization.phone) : 'Telefone não disponível';

    column.className = 'col-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4';
    column.innerHTML = `
        <div class="card">
            <img src="${donationImageUrl(request.donationId)}" class="card-img-top" alt="Imagem da doação" />
            <div class="card-body">
                <h5 class="card-title">${escapeHtml(organization.organizationName)}</h5>
                <p>
                    Contato:<br />
                    <span>${escapeHtml(organization.street)}, ${escapeHtml(organization.city)}</span><br />
                    <span>${escapeHtml(phone)}</span>
                </p>
                <p>
                    Status: ${escapeHtml(formatRequestStatus(request.status))}<br />
                    Data: ${requestDate}
                </p>
            </div>
        </div>
    `;

    if (request.status === REQUEST_STATUS.PENDING) {
        const actions = document.createElement('div');

        actions.className = 'd-flex justify-content-between';
        actions.innerHTML = `
            <button class="btn btn-accept">Aceitar</button>
            <button class="btn btn-deny">Negar</button>
        `;
        actions
            .querySelector('.btn-accept')
            .addEventListener('click', () => handleRequest(request.id, 'accept'));
        actions
            .querySelector('.btn-deny')
            .addEventListener('click', () => handleRequest(request.id, 'deny'));

        column.querySelector('.card-body').appendChild(actions);
    }

    return column;
}

async function loadDonationRequests() {
    try {
        const donor = await fetchDonorByEmail(getSession().email);
        const requests = await fetchJson(`/donation-requests/donor/${donor.id}`);
        const visibleRequests = requests.filter(
            (request) =>
                VISIBLE_STATUSES.includes(request.status) &&
                request.donationId &&
                request.organizationId
        );

        if (visibleRequests.length === 0) {
            requestsContainer.innerHTML =
                '<p id="warning">Você ainda não recebeu solicitações.</p>';
            return;
        }

        requestsContainer.replaceChildren();

        for (const request of visibleRequests) {
            try {
                const organization = await fetchOrganization(request.organizationId);
                requestsContainer.appendChild(createRequestCard(request, organization));
            } catch (error) {
                console.error('Failed to render request card:', error);
            }
        }
    } catch (error) {
        console.error('Failed to load requests:', error);
        requestsContainer.innerHTML = '<p class="text-center">Erro ao carregar solicitações</p>';
    }
}

loadDonationRequests();
