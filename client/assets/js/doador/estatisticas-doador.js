checkAccess('ROLE_DONOR');

document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('bar-chart').getContext('2d');

    const allMonths = [
        'Jan',
        'Fev',
        'Mar',
        'Abr',
        'Mai',
        'Jun',
        'Jul',
        'Ago',
        'Set',
        'Out',
        'Nov',
        'Dez',
    ];

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const labels = [];
    const donationCounts = [];

    for (let i = 11; i >= 0; i--) {
        const date = new Date(currentYear, currentMonth - i, 1);
        const month = allMonths[date.getMonth()];
        const year = date.getFullYear();
        labels.push(`${month}/${year}`);

        donationCounts.push(Math.floor(Math.random() * 6) + 1);
    }

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Doações por mês',
                    data: donationCounts,
                    backgroundColor: '#b61559cc',
                    borderColor: '#b61559',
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
                    ticks: {
                        stepSize: 1,
                    },
                },
            },
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: `Doações mensais - Últimos 12 meses (${labels[0]} a ${labels[11]})`,
                },
            },
        },
    });
});
