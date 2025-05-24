document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const doacaoId = urlParams.get('id');

    if (!doacaoId) {
        alert('ID da doação não fornecido.');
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
            // Preenche os dados da doação
            document.getElementById('nome-doacao').textContent = doacao.tituloAnuncio;
            document.getElementById('quantidade').textContent = `${doacao.quantidade} unidades`;
            document.getElementById('dataFabricacao').textContent = formatarData(doacao.dataFabricacao);
            document.getElementById('dataValidade').textContent = formatarData(doacao.dataValidade);

            // Define imagem da doação
            const imagemElement = document.getElementById('imagem-doacao');
            imagemElement.src = `http://localhost:8080/doacoes/${doacaoId}/imagem`;
            imagemElement.alt = `Imagem da doação ${doacao.tituloAnuncio}`;
            imagemElement.onerror = () => {
                imagemElement.src = '/client/assets/img/default-image.png'; // fallback
            };

            // Agora sim: buscar o doador com o ID correto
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
            document.getElementById('endereco').textContent = `${doador.logradouro}, ${doador.complemento || ''} - ${doador.bairro}, ${doador.cidade}`;
        })
        .catch((err) => {
            console.error(err);
            alert(err.message);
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