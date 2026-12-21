const donorId = new URLSearchParams(window.location.search).get('id');
const evaluationContainer = document.getElementById('evaluation-container');

function showEvaluationNotice(message) {
    const notice = document.createElement('p');

    notice.classList.add('no-evaluations');
    notice.textContent = message;
    evaluationContainer.replaceChildren(notice);
}

function renderCauseChart(percentagesByCause) {
    const labels = [];
    const percentages = [];

    percentagesByCause.forEach((causeEntry) => {
        const [cause, percentage] = Object.entries(causeEntry)[0];
        labels.push(cause);
        percentages.push(percentage.toFixed(2));
    });

    new Chart(document.getElementById('bar-chart'), {
        type: 'bar',
        data: {
            labels,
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
                        callback: (value) => `${value}%`,
                    },
                    title: {
                        display: true,
                        text: 'Porcentagem (%)',
                    },
                },
            },
            plugins: {
                legend: { display: false },
            },
        },
    });
}

async function loadDonorName() {
    const title = document.getElementById('statistics-title');

    try {
        const donor = await fetchDonor(donorId);
        title.textContent = `Estatísticas: ${donor.nomeEmpresa}`;
    } catch (error) {
        console.error('Failed to load donor:', error);
        title.textContent = 'Estatísticas: nome não encontrado';
    }
}

async function loadMetrics() {
    const averageElement = document.getElementById('average-satisfaction');
    const totalElement = document.getElementById('benefited-organizations');

    try {
        const metrics = await fetchJson(`/doadores/${donorId}/metricas`);

        averageElement.textContent = metrics.taxaSatisfacao.toFixed(1).replace('.', ',');
        totalElement.textContent = metrics.totalOrganizacoesBeneficiadas;
        renderCauseChart(metrics.porcentagemDoacoesPorCausa);
    } catch (error) {
        console.error('Failed to load metrics:', error);
        averageElement.textContent = '-';
        totalElement.textContent = '-';
    }
}

function createEvaluationElement(organizationName, feedback) {
    const element = document.createElement('div');

    element.classList.add('evaluation');
    element.innerHTML = `
        <div class="organization-name">
            <h3>${escapeHtml(organizationName)}</h3>
        </div>
        <div class="divider"></div>
        <div class="message">
            <p>${escapeHtml(feedback)}</p>
        </div>
    `;

    return element;
}

async function loadEvaluations() {
    try {
        const evaluations = await fetchJson('/avaliacoes');
        const donorEvaluations = evaluations.filter(
            (evaluation) =>
                evaluation.idDoador === donorId && evaluation.feedback && evaluation.feedback.trim()
        );

        if (donorEvaluations.length === 0) {
            showEvaluationNotice('Este doador ainda não recebeu nenhuma avaliação.');
            return;
        }

        evaluationContainer.replaceChildren();

        for (const evaluation of donorEvaluations) {
            try {
                const organization = await fetchOrganization(evaluation.idOrganizacao);
                evaluationContainer.appendChild(
                    createEvaluationElement(organization.nomeOrganizacao, evaluation.feedback)
                );
            } catch (error) {
                console.error('Failed to load evaluation organization:', error);
            }
        }
    } catch (error) {
        console.error('Failed to load evaluations:', error);
        showEvaluationNotice('Não foi possível carregar as avaliações no momento.');
    }
}

if (donorId) {
    loadDonorName();
    loadMetrics();
    loadEvaluations();
} else {
    alert('ID do doador não encontrado na URL');
    window.location.href = '../../index.html';
}
