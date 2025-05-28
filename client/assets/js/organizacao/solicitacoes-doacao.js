checkAccess('ROLE_ORGANIZATION');

document.addEventListener('DOMContentLoaded', async function () {
    let userEmail = localStorage.getItem('userEmail');
    const organizationId = await getOrganizationId(userEmail);
    await loadDonationRequests(organizationId);
});

async function getDonorDetails(donorId) {
    try {
        const response = await fetch(`http://localhost:8080/doadores/${donorId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Erro ao buscar dados do doador');
        }

        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar doador:', error);
        return null;
    }
}

async function getOrganizationId(userEmail) {
    try {
        const response = await fetch(`http://localhost:8080/organizacoes/${userEmail}/email`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Organização não encontrada');
        }

        const organization = await response.json();
        return organization.id;
    } catch (error) {
        console.error('Erro ao buscar organização:', error);
        throw error;
    }
}

async function loadDonationRequests(organizationId) {
    try {
        const response = await fetch(
            `http://localhost:8080/solicitacoes/organizacao/${organizationId}`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );

        if (!response.ok) {
            throw new Error('Erro ao carregar solicitações');
        }

        const requests = await response.json();
        await renderDonationRequests(requests);
    } catch (error) {
        console.error('Erro:', error);
        const container = document.querySelector('.cards');
        container.innerHTML = '<p class="text-center">Erro ao carregar solicitações</p>';
    }
}

async function renderDonationRequests(requests) {
    const container = document.querySelector('.cards');
    const warning = document.querySelector('#warning');
    container.innerHTML = '';

    if (requests.length === 0) {
        warning.style.display = 'block';
        return;
    }

    for (const request of requests) {
        try {
            const donation = await fetch(`http://localhost:8080/doacoes/${request.idDoacao}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            }).then((res) => res.json());

            const donor = await getDonorDetails(donation.idDoador);

            const cardElement = document.createElement('div');
            cardElement.className = 'card';
            cardElement.innerHTML = `
                <img src="http://localhost:8080/doacoes/${request.idDoacao}/imagem" 
                     alt="Imagem do produto" 
                     class="card-img"
                     onerror="this.src='https://picsum.photos/300'" />
                <div class="card-body">
                    <h5 class="card-title">${donation.tituloAnuncio}</h5>
                    <p class="Empresa">${donor.nomeEmpresa}</p>
                    <p class="status">
                        Status: <span class="status-text">${request.status}</span>
                    </p>
                    <p class="Quantidade">Quantidade: ${donation.quantidade || '0'} ${donation.unidadeMedida || 'unidades'
                }</p>
                    <div class="card-buttons"></div>
                </div>
            `;

            container.appendChild(cardElement);

            const statusText = cardElement.querySelector('.status-text');
            if (request.status === 'Em análise') {
                statusText.style.color = '#f99727';
            } else if (request.status === 'Aceita') {
                statusText.style.color = '#3fbaac';
            }

            const cardButtons = cardElement.querySelector('.card-buttons');

            if (request.status === 'Em análise') {
                const verDetalhesButton = document.createElement('button');
                verDetalhesButton.className = 'btn btn-primary';
                verDetalhesButton.textContent = 'Ver Detalhes';
                verDetalhesButton.addEventListener('click', () => {
                    window.location.href = `../doacao/visualizar-anuncio-doacao.html?id=${donation.id}`;
                });

                const cancelButton = document.createElement('button');
                cancelButton.className = 'btn btn-danger';
                cancelButton.textContent = 'Cancelar';
                cancelButton.addEventListener('click', () => {
                    Swal.fire({
                        title: 'Confirmação de cancelamento',
                        text: 'Você está prestes a cancelar sua solicitação. Tem certeza de que deseja continuar?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#b61559',
                        cancelButtonColor: '#3fbaac',
                        confirmButtonText: 'Sim, cancelar solicitação',
                        cancelButtonText: 'Não',
                    }).then(async (result) => {
                        if (result.isConfirmed) {
                            try {
                                const patchResponse = await fetch(
                                    `http://localhost:8080/solicitacoes/${request.id}/cancelar`,
                                    {
                                        method: 'PATCH',
                                        headers: {
                                            'Content-Type': 'application/json',
                                        },
                                    }
                                );

                                if (!patchResponse.ok) {
                                    throw new Error('Erro ao cancelar solicitação');
                                }

                                alert('Solicitação cancelada com sucesso.');
                                window.location.reload();
                            } catch (error) {
                                console.error('Erro ao cancelar solicitação:', error);
                                alert('Erro ao cancelar solicitação.');
                            }
                        }
                    });
                });

                cardButtons.appendChild(verDetalhesButton);
                cardButtons.appendChild(cancelButton);
            } else if (request.status === 'Aceita') {
                const avaliarButton = document.createElement('button');
                avaliarButton.className = 'btn btn-primary';
                avaliarButton.textContent = 'Avaliar';
                avaliarButton.addEventListener('click', () => {
                    window.location.href = `../doacao/avaliacao-doacao.html?id=${donation.id}`;
                });

                cardButtons.appendChild(avaliarButton);
            }
        } catch (error) {
            console.error('Erro ao renderizar card:', error);
        }
    }
}