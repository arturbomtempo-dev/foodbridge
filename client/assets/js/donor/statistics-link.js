document.getElementById('statistics-link').addEventListener('click', async (event) => {
    event.preventDefault();

    const { email } = getSession();

    if (!email) {
        alert('Usuário não autenticado.');
        return;
    }

    try {
        const donor = await fetchDonorByEmail(email);
        window.location.href = `../donor/statistics.html?id=${donor.id}`;
    } catch (error) {
        console.error('Failed to load donor statistics:', error);
        alert('Erro ao carregar estatísticas do doador.');
    }
});
