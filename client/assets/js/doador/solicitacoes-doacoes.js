checkAccess('ROLE_DONOR');

document.addEventListener('DOMContentLoaded', async () => {
    let userEmail = localStorage.getItem('userEmail');
    const donorId = await getDonorId(userEmail);
    await loadDonationRequests(donorId);
});

async function getDonationDetails(donationId) {
    try {
        const response = await fetch(`http://localhost:8080/doacoes/${donationId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Erro ao buscar detalhes da doação');
        }

        const donation = await response.json();
        return donation;
    } catch (error) {
        console.error('Erro:', error);
        return null;
    }
}

async function getDonorId(userEmail) {
    try {
        const response = await fetch(`http://localhost:8080/doadores/${userEmail}/email`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Doador não encontrado');
        }

        const donor = await response.json();
        return donor.id;
    } catch (error) {
        console.error('Erro ao buscar doador:', error);
        throw error;
    }
}

async function loadDonationRequests(donorId) {
    try {
        const response = await fetch(`http://localhost:8080/solicitacoes/doador/${donorId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Erro ao carregar solicitações');
        }

        const requests = await response.json();
        renderDonationRequests(requests);
    } catch (error) {
        console.error('Erro:', error);
        containerCards.innerHTML = '<p class="text-center">Erro ao carregar solicitações</p>';
    }
}

async function renderDonationRequests(requests) {
    const containerCards = document.querySelector('.row.justify-content-center.mb-5');
    containerCards.innerHTML = '';

    if (requests.length === 0) {
        containerCards.innerHTML =
            '<p class="text-center">Você ainda não recebeu solicitações.</p>';
        return;
    }

    for (const request of requests) {
        try {
            const donation = await getDonationDetails(request.idDoacao);

            if (!donation || !donation.idOrganizacao) {
                continue;
            }

            const organization = await fetch(
                `http://localhost:8080/organizacoes/${donation.idOrganizacao}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            ).then((res) => res.json());

            const formatPhone = (phone) => {
                if (!phone) return 'Telefone não disponível';
                return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            };

            const card = `
                <div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4">
                    <div class="card" style="width: 18rem" data-id="${request.idDoacao}">
                        <img src="http://localhost:8080/doacoes/${request.idDoacao
                }/imagem" class="card-img-top" alt="Imagem da doação" />
                        <div class="card-body">
                            <h5 class="card-title">${organization.nomeOrganizacao}</h5>
                            <p>
                                Contato:<br />
                                <span class="endereco">${organization.logradouro}, ${organization.cidade
                }</span>
                                <br />
                                <span class="telefone">${formatPhone(organization.telefone)}</span>
                            </p>
                            <p>
                                Status: ${request.status}<br />
                                Data: ${new Date(request.dataHoraSolicitacao).toLocaleDateString(
                    'pt-BR'
                )}
                            </p>
                            <div class="d-flex botoes justify-content-between">
                                <button onclick="handleRequest('${request.id
                }', 'ACEITAR')" class="btn btn-pink aceitar">Aceitar</button>
                                <button onclick="handleRequest('${request.id
                }', 'NEGAR')" class="btn btn-cancelar">Negar</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            containerCards.innerHTML += card;
        } catch (error) {
            console.error('Erro ao renderizar card:', error);
        }
    }
}

async function handleRequest(solicitacaoId, acao) {
    if (acao === 'ACEITAR') {
        try {
            const response = await fetch(`http://localhost:8080/solicitacoes/${solicitacaoId}/aceitar`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                alert('Solicitação aceita com sucesso!');
                location.reload();
            } else {
                alert('Erro ao aceitar a solicitação.');
            }
        } catch (error) {
            console.error('Erro ao aceitar solicitação:', error);
            alert('Erro ao aceitar a solicitação.');
        }
    } else if (acao === 'NEGAR') {
                try {
            const response = await fetch(`http://localhost:8080/solicitacoes/${solicitacaoId}/negar`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                alert('Solicitação negada com sucesso!');
                location.reload();
            } else {
                alert('Erro ao negar a solicitação.');
            }
        } catch (error) {
            console.error('Erro ao negar solicitação:', error);
            alert('Erro ao negar a solicitação.');
        }
    }
};
