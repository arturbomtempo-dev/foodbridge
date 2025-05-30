checkAccess('ROLE_DONOR');

document.addEventListener("DOMContentLoaded", async () => {
    const cardsContainer = document.querySelector(".cards");
    cardsContainer.innerHTML = "";

    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
        console.error("E-mail do usuário não encontrado no localStorage.");
        return;
    }

    try {
        const warning = document.querySelector('#warning');
        const doadorResponse = await fetch(`http://localhost:8080/doadores/${userEmail}/email`);
        if (!doadorResponse.ok) throw new Error("Erro ao buscar doador");
        const doador = await doadorResponse.json();
        const idDoador = doador.id;

        const doacoesResponse = await fetch(`http://localhost:8080/doacoes/doador/${idDoador}`);
        if (!doacoesResponse.ok) throw new Error("Erro ao buscar doações");
        const doacoes = await doacoesResponse.json();

        const doacoesDisponiveis = doacoes.filter(doacao => doacao.disponivel !== false);

        if (doacoesDisponiveis.length === 0) {
            warning.style.display = "block";
            return;
        }
        doacoesDisponiveis.forEach((doacao) => {
            const card = document.createElement("div");
            card.classList.add("card");
            card.setAttribute("data-id", doacao.id);

            card.innerHTML = `
                <img src="http://localhost:8080/doacoes/${doacao.id}/imagem" alt="Imagem da doação" class="card-img" onerror="this.src='../../assets/images/default-donation.png'" />
                <div class="card-body">
                    <h5 class="card-title">${doacao.tituloAnuncio}</h5>
                    <p class="quantidade">Quantidade: ${doacao.quantidade} unidade(s)</p>
                    <div class="card-buttons">
                        <button class="btn btn-primary detail-btn">Ver Detalhes</button>
                        <button class="btn btn-secondary edit-btn">Editar</button>
                        <button class="btn btn-danger delete-btn">Excluir</button>
                    </div>
                </div>
            `;

            cardsContainer.appendChild(card);
        });

        document.querySelectorAll(".detail-btn").forEach((button) => {
            button.addEventListener("click", (event) => {
                const card = event.target.closest(".card");
                const doacaoId = card.getAttribute("data-id");

                if (doacaoId) {
                    window.location.href = `../doacao/visualizar-anuncio-doacao.html?id=${doacaoId}`;
                } else {
                    console.error("ID da doação não encontrado.");
                }
            });
        });

        document.querySelectorAll(".delete-btn").forEach((button) => {
            button.addEventListener("click", async (event) => {
                const card = event.target.closest(".card");
                const doacaoId = card.getAttribute("data-id");

                if (!doacaoId) {
                    console.error("ID da doação não encontrado.");
                    return;
                }

                try {
                    const confirm = await Swal.fire({
                        title: 'Confirmação de exclusão',
                        text: 'Você está prestes a excluir sua doação. Esta ação é irreversível. Tem certeza de que deseja continuar?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#b61559',
                        cancelButtonColor: '#3fbaac',
                        confirmButtonText: 'Sim, excluir',
                        cancelButtonText: 'Cancelar'
                    });

                    if (confirm.isConfirmed) {
                        const response = await fetch(`http://localhost:8080/doacoes/${doacaoId}`, {
                            method: 'DELETE'
                        });

                        if (!response.ok) {
                            throw new Error('Erro ao excluir a doação.');
                        }

                        alert('A doação foi excluída com sucesso.')

                        location.reload();
                    }
                } catch (error) {
                    console.error("Erro ao excluir doação:", error);
                    alert('Não foi possível excluir a doação.')
                }
            });
        });

        document.querySelectorAll(".edit-btn").forEach((button) => {
            button.addEventListener("click", (event) => {
                const card = event.target.closest(".card");
                const doacaoId = card.getAttribute("data-id");

                if (doacaoId) {
                    window.location.href = `../doacao/editar-anuncio-doacao.html?id=${doacaoId}`;
                } else {
                    console.error("ID da doação não encontrado.");
                }
            });
        });
    } catch (error) {
        console.error("Erro ao carregar doações:", error);
        cardsContainer.innerHTML = "<p>Erro ao carregar doações. Tente novamente mais tarde.</p>";
    }
});