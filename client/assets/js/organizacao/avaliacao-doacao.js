checkAccess('ROLE_ORGANIZATION');

document.addEventListener('DOMContentLoaded', async () => {
    const stars = document.querySelectorAll('.rating i');
    const reviewInput = document.querySelector('#review');
    const form = document.querySelector('.avaliacao-form');
    const spanNome = document.querySelector('.info-nome');
    const spanData = document.querySelector('.info-data');
    let selectedRating = 0;
    let idDoador, idOrganizacao;

    const fillStars = (index) => {
        stars.forEach((star, i) => {
            if (i <= index) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    };

    stars.forEach((star, index) => {
        star.addEventListener('mouseover', () => fillStars(index));
        star.addEventListener('click', () => {
            selectedRating = index + 1;
            fillStars(index);
        });
        star.addEventListener('mouseout', () => fillStars(selectedRating - 1));
    });

    const params = new URLSearchParams(window.location.search);
    const idDoacao = params.get('id');
    if (!idDoacao) {
        displayMessage('ID da doação não fornecido na URL.', 'danger');
        return;
    }

    try {
        const doacaoResponse = await fetch(`http://localhost:8080/doacoes/${idDoacao}`);
        if (!doacaoResponse.ok) throw new Error('Erro ao buscar doação');
        const doacao = await doacaoResponse.json();
        idDoador = doacao.idDoador;
        idOrganizacao = doacao.idOrganizacao;

        const doadorResponse = await fetch(`http://localhost:8080/doadores/${idDoador}`);
        if (!doadorResponse.ok) throw new Error('Erro ao buscar doador');
        const doador = await doadorResponse.json();
        spanNome.textContent = doador.nomeEmpresa;

        const dataAtual = new Date();
        const dataFormatada = dataAtual.toLocaleDateString('pt-BR');
        spanData.textContent = dataFormatada;
    } catch (err) {
        console.error(err);
        displayMessage('Erro ao carregar dados da doação ou doador.', 'danger');
        return;
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (selectedRating === 0) {
            displayMessage('Por favor, selecione uma nota entre 1 e 5 estrelas.', 'warning');
            return;
        }

        const feedback = reviewInput.value.trim();

        const body = {
            idDoador,
            idOrganizacao,
            nota: selectedRating,
            feedback: feedback || ""
        };

        try {
            const response = await fetch('http://localhost:8080/avaliacoes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            if (!response.ok) {
                let errorMessage = 'Erro ao enviar avaliação. Tente novamente mais tarde.';

                try {
                    const errorText = await response.text();
                    if (
                        response.status === 500 &&
                        errorText.includes('já avaliou este doador')
                    ) {
                        displayMessage('Você já avaliou este doador.', 'warning');
                        return;
                    }
                } catch (parseError) {
                    console.error('Erro ao interpretar a mensagem de erro:', parseError);
                }

                displayMessage(errorMessage, 'danger');
                return;
            }

            displayMessage('Avaliação enviada com sucesso!', 'success');
            form.reset();
            fillStars(-1);
            selectedRating = 0;
        } catch (err) {
            console.error(err);
            displayMessage('Erro ao enviar avaliação. Tente novamente mais tarde.', 'danger');
        }
    });
});