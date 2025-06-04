document.addEventListener("DOMContentLoaded", () => {
    const statisticsButton = document.getElementById("statistics-button");

    if (statisticsButton) {
        statisticsButton.addEventListener("click", async (event) => {
            event.preventDefault();

            const email = localStorage.getItem("userEmail");

            if (!email) {
                alert("Usuário não autenticado.");
                return;
            }

            try {
                const response = await fetch(`http://localhost:8080/doadores/${email}/email`);

                if (!response.ok) {
                    throw new Error("Erro ao buscar dados do doador.");
                }

                const doador = await response.json();
                const doadorId = doador.id;

                window.location.href = `./estatisticas-doador.html?id=${doadorId}`;

            } catch (error) {
                console.error(error);
                alert("Erro ao carregar estatísticas do doador.");
            }
        });
    }
});