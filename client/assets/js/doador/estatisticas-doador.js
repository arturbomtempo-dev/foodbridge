document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const donorId = urlParams.get('id');

    const titleEstatistic = document.getElementById('title-estatistic-donor');

    if (donorId) {

        fetch(`http://localhost:8080/doadores/${donorId}`)
            .then((response) => {
                if (!response.ok) throw new Error('Erro ao buscar informações do doador');
                return response.json();
            })
            .then((data) => {
                if (data.nomeEmpresa) {
                    titleEstatistic.textContent = `Estatísticas - ${data.nomeEmpresa}`;
                } else {
                    console.error('Nome da empresa não encontrado no JSON retornado.');
                }


            })
            .catch((error) => {
                console.error('Erro ao carregar informações do doador:', error);
                titleEstatistic.textContent = 'Estatísticas - Nome não encontrado';
            });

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


                const labels = [];
                const percentages = [];

                data.porcentagemDoacoesPorCausa.forEach((causaObj) => {
                    const [causa, porcentagem] = Object.entries(causaObj)[0];
                    labels.push(causa);
                    percentages.push(porcentagem.toFixed(2));
                });

                const ctx = document.getElementById('bar-chart').getContext('2d');
                new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: labels,
                        datasets: [
                            {
                                data: percentages,
                                backgroundColor: ['#b61558'],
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
                                    callback: (value) => value + '%',
                                },
                                title: {
                                    display: true,
                                    text: 'Porcentagem (%)',
                                },
                            },
                        },
                        plugins: {
                            legend: {
                                display: false,
                            },
                            title: {
                                display: false,
                                text: 'Distribuição de doações por causa beneficiada',
                            },
                        },
                    },
                });
            })
            .catch((error) => {
                console.error('Erro ao carregar métricas:', error);
                document.getElementById('average-satisfaction').textContent = '—';
                document.getElementById('benefited-organizations').textContent = '—';
            });

        fetch(`http://localhost:8080/avaliacoes`)
            .then((response) => {
                if (!response.ok) throw new Error('Erro ao buscar avaliações');
                return response.json();
            })
            .then(async (avaliacoes) => {
                const commentsContainer = document.getElementById('evaluation-container');
                commentsContainer.innerHTML = '';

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


});