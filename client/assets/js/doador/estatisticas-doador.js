checkAccess('ROLE_PUBLIC', true);

document.addEventListener('DOMContentLoaded', () => {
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