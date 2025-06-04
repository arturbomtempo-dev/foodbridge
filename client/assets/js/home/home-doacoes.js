document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('container-doacoes');
    const warning = document.getElementById('warning-text');
    const viewMore = document.getElementById('view-more');

    fetch('http://localhost:8080/doacoes')
        .then(res => res.json())
        .then(doacoes => {
            const disponiveis = doacoes.filter(d => d.disponivel);
            if (disponiveis.length === 0) {
                warning.style.display = 'block';
                viewMore.style.display = 'none';
                return;
            }
            warning.style.display = 'none';
            container.innerHTML = '';
            disponiveis.slice(0, 6).forEach(doacao => {
                const col = document.createElement('div');
                col.className = 'col-md-4';
                col.innerHTML = `
                    <div class="card" style="width: 18rem; cursor:pointer;">
                        <img src="http://localhost:8080/doacoes/${doacao.id}/imagem" class="card-img-top" alt="Imagem do produto">
                        <div class="card-body">
                            <h5 class="card-title Produto">${doacao.tituloAnuncio}</h5>
                            <p class="Supermercado" id="doador-${doacao.id}">Carregando...</p>
                            <p class="card-text DescreveProduto">Quantidade: ${doacao.quantidade}</p>
                            <a href="./pages/doacao/visualizar-anuncio-doacao.html?id=${doacao.id}" class="btn btn-primary">Solicitar</a>
                        </div>
                    </div>
                `;
                // Adiciona o evento de clique para redirecionar ao detalhe da doação
                col.addEventListener('click', (e) => {
                    // Evita que o clique no botão "Solicitar" faça dois redirecionamentos
                    if (!e.target.classList.contains('btn')) {
                        window.location.href = `./pages/doacao/visualizar-anuncio-doacao.html?id=${doacao.id}`;
                    }
                });
                container.appendChild(col);

                // Busca o nome do doador
                fetch(`http://localhost:8080/doadores/${doacao.idDoador}`)
                    .then(res => res.json())
                    .then(doador => {
                        document.getElementById(`doador-${doacao.id}`).textContent = doador.nomeEmpresa;
                    })
                    .catch(() => {
                        document.getElementById(`doador-${doacao.id}`).textContent = 'Doador desconhecido';
                    });
            });

            // Mostra o botão "Ver mais" se houver mais de 6 doações
            viewMore.style.display = disponiveis.length > 6 ? 'block' : 'none';
        })
        .catch(() => {
            warning.textContent = 'Erro ao carregar as doações.';
            warning.style.display = 'block';
            viewMore.style.display = 'none';
        });
});