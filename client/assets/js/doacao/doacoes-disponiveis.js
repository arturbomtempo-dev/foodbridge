document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('container-doacoes');

    fetch('http://localhost:8080/doacoes')
        .then((response) => response.json())
        .then((doacoes) => {
            const doacoesDisponiveis = doacoes.filter((doacao) => doacao.disponivel);

            if (doacoesDisponiveis.length === 0) {
                const mensagem = document.getElementById('warning-text');
                mensagem.style.display = 'block';
                return;
            }

            doacoesDisponiveis.forEach((doacao) => {
                const col = document.createElement('div');
                col.className = 'card-disponivel';
                col.setAttribute('data-id', doacao.id);

                const card = document.createElement('div');
                card.className = 'card';

                const img = document.createElement('img');
                img.className = 'card-img-top';
                img.alt = 'Imagem da Doação';
                img.src = `http://localhost:8080/doacoes/${doacao.id}/imagem`;

                const cardBody = document.createElement('div');
                cardBody.className = 'card-body';

                const titulo = document.createElement('h5');
                titulo.className = 'card-title';
                titulo.textContent = doacao.tituloAnuncio;

                const badge = document.createElement('span');
                badge.className = 'badge badge-pill badge-danger mb-2';
                badge.textContent = 'Carregando...';

                const quantidade = document.createElement('p');
                quantidade.innerHTML = `Quantidade: <span class="qtd">${doacao.quantidade}</span>`;

                cardBody.appendChild(titulo);
                cardBody.appendChild(badge);
                cardBody.appendChild(quantidade);
                card.appendChild(img);
                card.appendChild(cardBody);
                col.appendChild(card);
                container.appendChild(col);

                col.addEventListener('click', () => {
                    const doacaoId = col.getAttribute('data-id');
                    window.location.href = `./visualizar-anuncio-doacao.html?id=${doacaoId}`;
                });

                fetch(`http://localhost:8080/doadores/${doacao.idDoador}`)
                    .then((response) => response.json())
                    .then((doador) => {
                        badge.textContent = doador.nomeEmpresa;
                    })
                    .catch((error) => {
                        console.error('Erro ao buscar o doador:', error);
                        badge.textContent = 'Doador desconhecido';
                    });
            });
        })
        .catch((error) => {
            console.error('Erro ao buscar as doações:', error);
            container.innerHTML = '<p>Erro ao carregar as doações.</p>';
        });
});
