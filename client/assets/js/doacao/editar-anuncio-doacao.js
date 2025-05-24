document.addEventListener('DOMContentLoaded', () => {
    const dadosDaDoacao = {
        nome: 'Cestas Básicas',
        quantidade: '15 pacotes',
        empresa: 'Supermercado Solidário',
        responsavel: 'Maria Silva',
        telefone: '(11) 98765-4321',
        email: 'maria@solidario.com.br',
        endereco: 'Rua das Flores, 123 - Centro',
    };

    document.getElementById('nome-doacao').textContent = dadosDaDoacao.nome;
    document.getElementById('quantidade').textContent = dadosDaDoacao.quantidade;
    document.getElementById('empresa-doadora').textContent = dadosDaDoacao.empresa;
    document.getElementById('responsavel').textContent = dadosDaDoacao.responsavel;
    document.getElementById('telefone').textContent = dadosDaDoacao.telefone;
    document.getElementById('email').textContent = dadosDaDoacao.email;
    document.getElementById('endereco').textContent = dadosDaDoacao.endereco;
});

let editDonationAd = document.querySelector('form');

editDonationAd.addEventListener('submit', (event) => {
    event.preventDefault();

    let adTitle = editDonationAd.querySelector('#ad-title').value.trim();
    let quantity = editDonationAd.querySelector('#quantity').value.trim();

    if (adTitle.length < 3) {
        displayMessage('O título deve conter pelo menos 3 caracteres.', 'warning');
        return;
    }

    if (quantity.length < 1) {
        displayMessage('Informe a quantidade corretamente.', 'warning');
        return;
    }

    const dadosAtualizados = {
        novoTitulo: adTitle,
        novaQuantidade: quantity,
    };

    console.log('Dados atualizados:', dadosAtualizados);
    displayMessage('Anúncio atualizado com sucesso!', 'success');

    document.getElementById('nome-doacao').textContent = adTitle;
    document.getElementById('quantidade').textContent = quantity;
});


const fileInput = document.querySelector('#ad-image');
const label = document.querySelector('#custom-file-label');

fileInput.addEventListener('change', function () {
    if (fileInput.files.length > 0) {
        label.textContent = fileInput.files[0].name;
    } else {
        label.textContent = 'Selecione uma imagem da doação';
    }
});