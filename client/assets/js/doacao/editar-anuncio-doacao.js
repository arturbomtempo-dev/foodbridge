
checkAccess('ROLE_DONOR');

document.addEventListener('DOMContentLoaded', async () => {

    const urlParams = new URLSearchParams(window.location.search);
    const doacaoId = urlParams.get('id');

    if (!doacaoId) {
        displayMessage('ID da doação não fornecido.', 'danger');
        setTimeout(() => {
            window.location.href = '../doador/gerenciar-doacoes-cadastradas.html';
        }, 100);
        return;
    }

    const token = localStorage.getItem('authToken');
    const userEmail = localStorage.getItem('userEmail');

    if (!token || !userEmail) {
        displayMessage('Você precisa estar logado para editar uma doação.', 'danger');
        setTimeout(() => {
            window.location.href = '../login/login.html';
        }, 200);
        return;
    }

    let imagemAtualUrl = '';

    try {
        const doacaoResponse = await fetch(`http://localhost:8080/doacoes/${doacaoId}`);
        if (!doacaoResponse.ok) {
            throw new Error(`Erro ao carregar os dados da doação: ${await doacaoResponse.text()}`);
        }

        const doacao = await doacaoResponse.json();
        console.log("Dados da doação carregados:", doacao);

        const titleInput = document.querySelector('#ad-title');
        const quantityInput = document.querySelector('#quantity');
        const manuDateInput = document.querySelector('#manufacturing-date');
        const expDateInput = document.querySelector('#expiration-date');

        if (!titleInput || !quantityInput || !manuDateInput || !expDateInput) {
            throw new Error('Elementos do formulário não encontrados. Verifique o HTML.');
        }

        titleInput.value = doacao.tituloAnuncio;
        quantityInput.value = doacao.quantidade;

        const dataFabricacao = new Date(doacao.dataFabricacao);
        const dataValidade = new Date(doacao.dataValidade);

        manuDateInput.value = `${String(dataFabricacao.getDate()).padStart(2, '0')}/${String(dataFabricacao.getMonth() + 1).padStart(2, '0')}/${dataFabricacao.getFullYear()}`;
        expDateInput.value = `${String(dataValidade.getDate()).padStart(2, '0')}/${String(dataValidade.getMonth() + 1).padStart(2, '0')}/${dataValidade.getFullYear()}`;

        const doadorResponse = await fetch(`http://localhost:8080/doadores/${doacao.idDoador}`);
        if (!doadorResponse.ok) {
            throw new Error('Erro ao carregar dados do doador');
        }

        const doador = await doadorResponse.json();
        console.log("Dados do doador carregados:", doador);

        document.getElementById('empresa-doadora').textContent = doador.nomeEmpresa;
        document.getElementById('responsavel').textContent = doador.nomeResponsavel;
        document.getElementById('telefone').textContent = formatarTelefone(doador.telefone);
        document.getElementById('email').textContent = doador.email;
        document.getElementById('endereco').textContent = `${doador.logradouro}, ${doador.complemento || ''} - ${doador.bairro}, ${doador.cidade}`;

        const imgElement = document.querySelector('#image-section img');
        if (imgElement) {
            imagemAtualUrl = `http://localhost:8080/doacoes/${doacaoId}/imagem`;
            imgElement.src = imagemAtualUrl;

            imgElement.onload = function () {
                imgElement.style.display = 'block';
            };

            imgElement.onerror = function () {
                imgElement.src = '../../assets/images/image.png';
                imgElement.style.display = 'block';
                imagemAtualUrl = '';
            };
        } else {
            console.error("Elemento de imagem não encontrado");
        }

        const label = document.querySelector('#custom-file-label');
        if (label) {
            label.textContent = 'Imagem atual (clique para alterar)';
            label.classList.add('has-image');
        }
    } catch (error) {
        console.error('Erro:', error);
        displayMessage(`Ocorreu um erro: ${error.message}`, 'danger');
    }

    const atualizarBtn = document.getElementById('atualizar');
    if (atualizarBtn) {
        atualizarBtn.addEventListener('click', async (event) => {
            event.preventDefault();

            const adTitle = document.querySelector('#ad-title')?.value.trim();
            const quantity = document.querySelector('#quantity')?.value.trim();
            const manufacturingDate = document.querySelector('#manufacturing-date')?.value;
            const expirationDate = document.querySelector('#expiration-date')?.value;
            const fileInput = document.querySelector('#ad-image');

            if (!adTitle || !quantity || !manufacturingDate || !expirationDate) {
                displayMessage('Por favor, preencha todos os campos obrigatórios.', 'warning');
                return;
            }

            if (adTitle.length < 3) {
                displayMessage('O título deve conter pelo menos 3 caracteres.', 'warning');
                return;
            }

            if (parseInt(quantity) < 1) {
                displayMessage('Informe uma quantidade válida.', 'warning');
                return;
            }

            try {
                const [manuDay, manuMonth, manuYear] = manufacturingDate.split('/');
                const [expDay, expMonth, expYear] = expirationDate.split('/');

                const manuDateObj = new Date(`${manuYear}-${manuMonth}-${manuDay}`);
                const expDateObj = new Date(`${expYear}-${expMonth}-${expDay}`);

                if (isNaN(manuDateObj.getTime()) || isNaN(expDateObj.getTime())) {
                    displayMessage('Data em formato inválido', 'warning');
                    return;
                }

                if (manuDateObj.getFullYear() < 2010) {
                    displayMessage('Data de fabricação deve ser de 2010 ou posterior.', 'warning');
                    return;
                }

                if (expDateObj <= manuDateObj) {
                    displayMessage('Data de validade deve ser posterior à data de fabricação.', 'warning');
                    return;
                }

                const doadorResponse = await fetch(`http://localhost:8080/doadores/${userEmail}/email`);
                if (!doadorResponse.ok) {
                    throw new Error('Falha ao buscar dados do doador.');
                }

                const doadorData = await doadorResponse.json();
                const idDoador = doadorData.id;

                const manterImagemExistente = fileInput.files.length === 0;

                console.log("Preparando dados para envio:", {
                    tituloAnuncio: adTitle,
                    dataFabricacao: manuDateObj.toISOString().split('T')[0],
                    dataValidade: expDateObj.toISOString().split('T')[0],
                    quantidade: quantity,
                    idDoador,
                    manterImagemExistente
                });

                const formData = new FormData();
                formData.append('tituloAnuncio', adTitle);
                formData.append('dataFabricacao', manuDateObj.toISOString().split('T')[0]);
                formData.append('dataValidade', expDateObj.toISOString().split('T')[0]);
                formData.append('quantidade', quantity);
                formData.append('idDoador', idDoador);

                formData.append('manterImagemExistente', manterImagemExistente ? 'true' : 'false');

                if (fileInput && fileInput.files.length > 0) {
                    formData.append('imagem', fileInput.files[0]);
                    console.log("Imagem anexada:", fileInput.files[0].name);
                } else {
                    console.log("Mantendo imagem original");
                }

                displayMessage('Atualizando doação...', 'info');

                const response = await fetch(`http://localhost:8080/doacoes/${doacaoId}`, {
                    method: 'PUT',
                    body: formData,
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText || 'Erro ao atualizar a doação.');
                }

                displayMessage('Doação atualizada com sucesso!', 'success');

                if (fileInput && fileInput.files.length > 0) {
                    const imgElement = document.querySelector('#image-section img');
                    if (imgElement) {
                        imgElement.src = `http://localhost:8080/doacoes/${doacaoId}/imagem?t=${new Date().getTime()}`;
                    }
                }

                setTimeout(() => {
                    window.location.href = '../doador/gerenciar-doacoes-cadastradas.html';
                }, 100);

            } catch (error) {
                console.error('Erro ao atualizar doação:', error);
                displayMessage(`Erro ao atualizar a doação: ${error.message}`, 'danger');
            }
        });
    } else {
        console.error("Botão 'atualizar' não encontrado no DOM");
        displayMessage("Erro: Botão de atualizar não encontrado", "danger");
    }

    const cancelarBtn = document.getElementById('cancelar');
    if (cancelarBtn) {
        cancelarBtn.addEventListener('click', () => {
            window.location.href = '../doador/gerenciar-doacoes-cadastradas.html';
        });
    } else {
        console.error("Botão 'cancelar' não encontrado no DOM");
    }

    const fileInput = document.querySelector('#ad-image');
    const label = document.querySelector('#custom-file-label');

    if (fileInput && label) {
        fileInput.addEventListener('change', function () {
            if (fileInput.files.length > 0) {
                label.textContent = fileInput.files[0].name;
                label.classList.remove('has-image');
            } else {
                label.textContent = 'Imagem atual (clique para alterar)';
                label.classList.add('has-image');
            }
        });
    }

    function formatarTelefone(telefone) {
        if (!telefone || telefone.length < 10) return telefone;
        return `(${telefone.substring(0, 2)}) ${telefone.substring(2, 7)}-${telefone.substring(7)}`;
    }
    if (typeof displayMessage !== 'function') {
        window.displayMessage = function (message, type) {
            const messageDiv = document.getElementById('message');
            if (messageDiv) {
                messageDiv.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
                messageDiv.style.display = 'block';

                setTimeout(() => {
                    messageDiv.style.display = 'none';
                }, 5000);
            } else {
                alert(message);
            }
        };
    }
});