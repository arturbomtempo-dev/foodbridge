checkAccess('ROLE_ORGANIZATION');

document.addEventListener('DOMContentLoaded', async function () {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card) => {
        const statusText = card.querySelector('.status-text').textContent;
        const cardButtons = card.querySelector('.card-buttons');
        const verDetalhesButton = card.querySelector('.view-details');
        const cancelButton = card.querySelector('.btn-danger');

        if (statusText.includes('Aprovado')) {
            verDetalhesButton.style.display = 'none';
            cancelButton.style.display = 'none';

            const avaliarButton = document.createElement('button');
            avaliarButton.className = 'btn btn-primary';
            avaliarButton.textContent = 'Avaliar';
            cardButtons.appendChild(avaliarButton);

            avaliarButton.addEventListener('click', () => {
                window.location.href = '../doacao/avaliacao-doacao.html';
            });
        }

        if (verDetalhesButton) {
            verDetalhesButton.addEventListener('click', () => {
                window.location.href = '../doacao/visualizar-anuncio-doacao.html';
            });
        }
    });

    const cancelButtons = document.querySelectorAll('.btn-danger');
    cancelButtons.forEach((button) => {
        button.addEventListener('click', () => {
            Swal.fire({
                title: 'Confirmação de cancelamento',
                text: 'Você está prestes a cancelar sua solicitação. Tem certeza de que deseja continuar?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#b61559',
                cancelButtonColor: '#3fbaac',
                confirmButtonText: 'Sim, cancelar solicitação',
                cancelButtonText: 'Não',
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = './solicitacoes-doacao.html';
                }
            });
        });
    });

    let userEmail = localStorage.getItem('userEmail');
    const organizationId = await getOrganizationId(userEmail);
    await loadDonationRequests(organizationId);

});

async function getDonorDetails(donorId) {
    try {
        const response = await fetch(`http://localhost:8080/doadores/${donorId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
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
                'Content-Type': 'application/json'
            }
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
        const response = await fetch(`http://localhost:8080/solicitacoes/organizacao/${organizationId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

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
                    'Content-Type': 'application/json'
                }
            }).then(res => res.json());

            const donor = await getDonorDetails(donation.idDoador);

            const card = `
                <div class="card">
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
                        <p class="Quantidade">Quantidade: ${donation.quantidade || '0'} ${donation.unidadeMedida || 'unidades'}</p>
                        <div class="card-buttons">
                            <button class="btn btn-primary view-details" 
                                    onclick="window.location.href='../doacao/visualizar-anuncio-doacao.html?id=${donation.id}'">
                                Ver Detalhes
                            </button>
                                <button class="btn btn-danger">Cancelar</button>
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += card;
        } catch (error) {
            console.error('Erro ao renderizar card:', error);
        }
    }
}
