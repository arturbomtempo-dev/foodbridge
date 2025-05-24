document.addEventListener('DOMContentLoaded', () => {
    const dadosDaDoacao = {
        nome: 'Cestas Básicas',
        quantidade: '15 pacotes',
        dataFabricacao: '01/10/2023',
        dataValidade: '01/10/2024',
        empresa: 'Supermercado Solidário',
        responsavel: 'Maria Silva',
        telefone: '(11) 98765-4321',
        email: 'maria@solidario.com.br',
        endereco: 'Rua das Flores, 123 - Centro',
    };

    document.getElementById('nome-doacao').textContent = dadosDaDoacao.nome;
    document.getElementById('quantidade').textContent = dadosDaDoacao.quantidade;
    document.getElementById('dataFabricacao').textContent =dadosDaDoacao.dataFabricacao;
    document.getElementById('dataValidade').textContent = dadosDaDoacao.dataValidade;
    document.getElementById('empresa-doadora').textContent = dadosDaDoacao.empresa;
    document.getElementById('responsavel').textContent = dadosDaDoacao.responsavel;
    document.getElementById('telefone').textContent = dadosDaDoacao.telefone;
    document.getElementById('email').textContent = dadosDaDoacao.email;
    document.getElementById('endereco').textContent = dadosDaDoacao.endereco;
});
