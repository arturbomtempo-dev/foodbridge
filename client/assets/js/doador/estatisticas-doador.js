checkAccess('ROLE_PUBLIC', true);

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const donorId = urlParams.get('id');

    if (donorId) {
        // Buscar métricas
        fetch(`http://localhost:8080/doadores/${donorId}/metricas`)
            .then((response) => {
                if (!response.ok) throw new Error('Erro ao buscar métricas do doador');
                return response.json();
            })
            .then((data) => {
                const mediaElement = document.getElementById('average-satisfaction');
                const totalElement = document.getElementById('benefited-organizations');

                mediaElement.textContent = data.taxaSatisfacao.toFixed(1).replace('.', ',');
                totalElement.textContent = data.totalOrganizacoesBeneficiadas;
            })
            .catch((error) => {
                console.error('Erro ao carregar métricas:', error);
                document.getElementById('average-satisfaction').textContent = '—';
                document.getElementById('benefited-organizations').textContent = '—';
            });

        // Buscar e renderizar comentários reais
        // Buscar e renderizar comentários reais
        fetch(`http://localhost:8080/avaliacoes`)
            .then((response) => {
                if (!response.ok) throw new Error('Erro ao buscar avaliações');
                return response.json();
            })
            .then(async (avaliacoes) => {
                const commentsContainer = document.getElementById('evaluation-container');
                commentsContainer.innerHTML = ''; // Limpar comentários anteriores

                // Filtrar apenas avaliações do doador atual COM feedback válido
                const avaliacoesDoador = avaliacoes.filter(
                    a => a.idDoador === donorId && a.feedback && a.feedback.trim() !== ''
                );

                if (avaliacoesDoador.length === 0) {
                    const emptyMessage = document.createElement('p');
                    emptyMessage.classList.add('no-evaluations');
                    emptyMessage.textContent = 'Este doador ainda não recebeu nenhuma avaliação.';
                    commentsContainer.appendChild(emptyMessage);
                    return;
                }

                for (const avaliacao of avaliacoesDoador) {
                    try {
                        const orgResponse = await fetch(`http://localhost:8080/organizacoes/${avaliacao.idOrganizacao}`);
                        if (!orgResponse.ok) throw new Error('Erro ao buscar organização');
                        const orgData = await orgResponse.json();

                        const commentElement = document.createElement('div');
                        commentElement.classList.add('evaluation');
                        commentElement.innerHTML = `
                    <div class="ong-name">
                        <h3>${orgData.nomeOrganizacao}</h3>
                    </div>
                    <div class="divisor"></div>
                    <div class="message">
                        <p>${avaliacao.feedback}</p>
                    </div>
                `;
                        commentsContainer.appendChild(commentElement);
                    } catch (orgError) {
                        console.error('Erro ao buscar organização para avaliação:', orgError);
                    }
                }
            })
            .catch((error) => {
                console.error('Erro ao carregar avaliações:', error);
                const commentsContainer = document.getElementById('evaluation-container');
                commentsContainer.innerHTML = '';
                const errorMessage = document.createElement('p');
                errorMessage.classList.add('no-evaluations');
                errorMessage.textContent = 'Não foi possível carregar as avaliações no momento.';
                commentsContainer.appendChild(errorMessage);
            });
    } else {
        alert('ID do doador não encontrado na URL');
        window.location.href = '../../index.html';
    }

    // Renderizar gráfico
    const ctx = document.getElementById('bar-chart').getContext('2d');

    const labels = [
        'Saúde e Bem Estar',
        'Combate a Desigualdade',
        'Direitos Humanos',
        'Outra'
    ];

    const causePercentages = [40, 25, 20, 15];

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Distribuição percentual por causa',
                    data: causePercentages,
                    backgroundColor: ['#b61559cc'],
                    borderWidth: 1,
                    borderRadius: 5,
                },
            ],
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 10,
                        callback: (value) => value + '%'
                    },
                    title: {
                        display: true,
                        text: 'Porcentagem (%)'
                    }
                },
            },
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: 'Distribuição de doações por causa beneficiada',
                },
            },
        },
    });
});