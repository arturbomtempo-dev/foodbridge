requireRole(ROLE_DONOR);

const STATUS_PENDING = 'Em análise';
const STATUS_DENIED = 'Negada';

const REQUEST_ACTIONS = {
    accept: { endpoint: 'aceitar', pastTense: 'aceita', infinitive: 'aceitar' },
    deny: { endpoint: 'negar', pastTense: 'negada', infinitive: 'negar' },
};

const requestsContainer = document.getElementById('requests-container');

async function handleRequest(requestId, actionName) {
    const action = REQUEST_ACTIONS[actionName];

    try {
        await apiRequest(`/solicitacoes/${requestId}/${action.endpoint}`, {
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
    const requestDate = new Date(request.dataHoraSolicitacao).toLocaleDateString('pt-BR');
    const phone = organization.telefone
        ? formatPhone(organization.telefone)
        : 'Telefone não disponível';

    column.className = 'col-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4';
    column.innerHTML = `
        <div class="card">
            <img src="${donationImageUrl(request.idDoacao)}" class="card-img-top" alt="Imagem da doação" />
            <div class="card-body">
                <h5 class="card-title">${escapeHtml(organization.nomeOrganizacao)}</h5>
                <p>
                    Contato:<br />
                    <span>${escapeHtml(organization.logradouro)}, ${escapeHtml(organization.cidade)}</span><br />
                    <span>${escapeHtml(phone)}</span>
                </p>
                <p>
                    Status: ${escapeHtml(request.status)}<br />
                    Data: ${requestDate}
                </p>
            </div>
        </div>
    `;

    if (request.status === STATUS_PENDING) {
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
        const requests = await fetchJson(`/solicitacoes/doador/${donor.id}`);
        const visibleRequests = requests.filter((request) => request.status !== STATUS_DENIED);

        if (visibleRequests.length === 0) {
            requestsContainer.innerHTML =
                '<p id="warning">Você ainda não recebeu solicitações.</p>';
            return;
        }

        requestsContainer.replaceChildren();

        for (const request of visibleRequests) {
            try {
                const donation = await fetchDonation(request.idDoacao);

                if (!donation.idOrganizacao) {
                    continue;
                }

                const organization = await fetchOrganization(donation.idOrganizacao);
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
