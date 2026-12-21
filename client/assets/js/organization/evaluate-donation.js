requireRole(ROLE_ORGANIZATION);

const stars = document.querySelectorAll('.rating i');
const evaluationForm = document.querySelector('.evaluation-form');
const reviewInput = document.getElementById('review');
const donationId = new URLSearchParams(window.location.search).get('id');

let selectedRating = 0;
let donorId = null;
let organizationId = null;

function fillStars(lastIndex) {
    stars.forEach((star, index) => {
        star.classList.toggle('active', index <= lastIndex);
    });
}

function setupRating() {
    stars.forEach((star, index) => {
        star.addEventListener('mouseover', () => fillStars(index));
        star.addEventListener('mouseout', () => fillStars(selectedRating - 1));
        star.addEventListener('click', () => {
            selectedRating = index + 1;
            fillStars(index);
        });
    });
}

async function loadDonationInfo() {
    const donation = await fetchDonation(donationId);
    donorId = donation.idDoador;
    organizationId = donation.idOrganizacao;

    const donor = await fetchDonor(donorId);
    document.querySelector('.info-name').textContent = donor.nomeEmpresa;
    document.querySelector('.info-date').textContent = new Date().toLocaleDateString('pt-BR');
}

async function submitEvaluation(event) {
    event.preventDefault();

    if (selectedRating === 0) {
        displayMessage('Por favor, selecione uma nota entre 1 e 5 estrelas.', 'warning');
        return;
    }

    try {
        const response = await fetch(apiUrl('/avaliacoes'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                idDoador: donorId,
                idOrganizacao: organizationId,
                nota: selectedRating,
                feedback: reviewInput.value.trim(),
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            const alreadyEvaluated =
                response.status === 500 && errorText.includes('já avaliou este doador');

            if (alreadyEvaluated) {
                displayMessage('Você já avaliou este doador.', 'warning');
            } else {
                displayMessage('Erro ao enviar avaliação. Tente novamente mais tarde.', 'danger');
            }
            return;
        }

        displayMessage('Avaliação enviada com sucesso!', 'success');
        evaluationForm.reset();
        selectedRating = 0;
        fillStars(-1);
    } catch (error) {
        console.error('Failed to submit evaluation:', error);
        displayMessage('Erro ao enviar avaliação. Tente novamente mais tarde.', 'danger');
    }
}

async function initEvaluationPage() {
    setupRating();

    if (!donationId) {
        displayMessage('ID da doação não fornecido na URL.', 'danger');
        return;
    }

    try {
        await loadDonationInfo();
        evaluationForm.addEventListener('submit', submitEvaluation);
    } catch (error) {
        console.error('Failed to load donation info:', error);
        displayMessage('Erro ao carregar dados da doação ou doador.', 'danger');
    }
}

initEvaluationPage();
