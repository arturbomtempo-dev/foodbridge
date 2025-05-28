const cepInput = document.getElementById('cep');

const preencherCampos = (dados) => {
    document.getElementById('street').value = dados.logradouro || '';
    document.getElementById('complement').value = dados.complemento || '';
    document.getElementById('neighborhood').value = dados.bairro || '';
    document.getElementById('city').value = dados.localidade || '';
};

const searchAddress = (cep) => {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((response) => {
            if (!response.ok) {
                throw new Error('Erro na resposta da API');
            }
            return response.json();
        })
        .then((dados) => {
            if (!dados.erro) {
                preencherCampos(dados);
            }
        })
        .catch(() => { });
};

cepInput.addEventListener('blur', () => {
    const cep = cepInput.value.replace(/\D/g, '');
    if (cep.length === 8) {
        searchAddress(cep);
    }
});
