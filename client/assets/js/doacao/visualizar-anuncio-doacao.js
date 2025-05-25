document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const doacaoId = urlParams.get('id');

    const token = localStorage.getItem('authToken');
    const userEmail = localStorage.getItem('userEmail');
    let doacaoDisponivel = false;

    if (!doacaoId) {
        alert('ID da doação não fornecido.');
        window.location.replace('./doacoes-disponiveis.html');
        return;
    }

    fetch(`http://localhost:8080/doacoes/${doacaoId}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error('Erro ao buscar doação');
            }

            return response.json();
        })
        .then((doacao) => {
            // Atualiza flag de disponibilidade
            doacaoDisponivel = doacao.disponivel;

            document.getElementById('nome-doacao').textContent = doacao.tituloAnuncio;
            document.getElementById('quantidade').textContent = `${doacao.quantidade} unidades`;
            document.getElementById('dataFabricacao').textContent = formatarData(
                doacao.dataFabricacao
            );
            document.getElementById('dataValidade').textContent = formatarData(doacao.dataValidade);

            const imagemElement = document.getElementById('imagem-doacao');

            imagemElement.src = `http://localhost:8080/doacoes/${doacaoId}/imagem`;
            imagemElement.alt = `Imagem da doação ${doacao.tituloAnuncio}`;

            return fetch(`http://localhost:8080/doadores/${doacao.idDoador}`);
        })
        .then((response) => {
            if (!response.ok) {
                throw new Error('Erro ao buscar doador');
            }

            return response.json();
        })
        .then((doador) => {
            document.getElementById('empresa-doadora').textContent = doador.nomeEmpresa;
            document.getElementById('responsavel').textContent = doador.nomeResponsavel;
            document.getElementById('telefone').textContent = formatarTelefone(doador.telefone);
            document.getElementById('email').textContent = doador.email;
            document.getElementById('endereco').textContent = `${doador.logradouro}, ${
                doador.complemento || ''
            } - ${doador.bairro}, ${doador.cidade}`;
        })
        .catch((err) => {
            console.error(err);
            alert(err.message);
            window.location.replace('./doacoes-disponiveis.html');
        });

    const solicitarBtn = document.getElementById('solicitar-doacao');

    solicitarBtn.addEventListener('click', async () => {
        if (!token || !token.endsWith('ROLE_ORGANIZATION')) {
            alert('Você precisa estar logado como uma organização para solicitar doações.');
            return;
        }

        if (!doacaoDisponivel) {
            alert('Esta doação não está disponível para solicitação.');
            return;
        }

        if (!userEmail) {
            alert('Não foi possível identificar a organização logada.');
            return;
        }

        try {
            const orgResponse = await fetch(
                `http://localhost:8080/organizacoes/${userEmail}/email`
            );
            if (!orgResponse.ok) throw new Error('Erro ao buscar dados da organização.');

            const organizacao = await orgResponse.json();

            const solicitacao = {
                idDoacao: doacaoId,
                idOrganizacao: organizacao.id,
            };

            console.log('ID da doação: ' + doacaoId);
            console.log('ID da organizacao: ' + organizacao.id);

            const response = await fetch('http://localhost:8080/solicitacoes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(solicitacao),
            });

            if (!response.ok) {
                throw new Error('Erro ao solicitar a doação.');
            }

            alert('Solicitação enviada com sucesso!');
        } catch (error) {
            console.error(error);
            alert(error.message || 'Erro inesperado ao solicitar a doação.');
        }
    });

    function formatarData(dataISO) {
        const [ano, mes, dia] = dataISO.split('-');
        return `${dia}/${mes}/${ano}`;
    }

    function formatarTelefone(telefone) {
        if (!telefone || telefone.length < 10) return telefone;
        return `(${telefone.substring(0, 2)}) ${telefone.substring(2, 7)}-${telefone.substring(7)}`;
    }
});
