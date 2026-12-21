requireRole(ROLE_DONOR);

const MANAGE_DONATIONS_PAGE = '../donor/manage-donations.html';
const CURRENT_IMAGE_LABEL = 'Imagem atual (clique para alterar)';

const donationId = new URLSearchParams(window.location.search).get('id');
const editDonationForm = document.querySelector('form');
const donationImage = document.getElementById('donation-image');
const imageInput = document.getElementById('ad-image');
const imageLabel = document.getElementById('custom-file-label');

function setText(elementId, value) {
    document.getElementById(elementId).textContent = value;
}

donationImage.addEventListener('load', () => {
    donationImage.hidden = false;
});

async function loadDonation() {
    try {
        const donation = await fetchDonation(donationId);

        editDonationForm.querySelector('#ad-title').value = donation.tituloAnuncio;
        editDonationForm.querySelector('#quantity').value = donation.quantidade;
        editDonationForm.querySelector('#manufacturing-date').value = formatIsoDate(
            donation.dataFabricacao
        );
        editDonationForm.querySelector('#expiration-date').value = formatIsoDate(
            donation.dataValidade
        );

        const donor = await fetchDonor(donation.idDoador);

        setText('donor-company', donor.nomeEmpresa);
        setText('donor-responsible', donor.nomeResponsavel);
        setText('donor-phone', formatPhone(donor.telefone));
        setText('donor-email', donor.email);
        setText('donor-address', formatAddress(donor));

        donationImage.onerror = () => {
            donationImage.onerror = null;
            donationImage.src = '../../assets/images/donation-placeholder.png';
        };
        donationImage.src = donationImageUrl(donationId);
        imageLabel.textContent = CURRENT_IMAGE_LABEL;
    } catch (error) {
        console.error('Failed to load donation:', error);
        displayMessage('Ocorreu um erro ao carregar os dados da doação.', 'danger');
    }
}

async function updateDonation() {
    const donation = readDonationFields(editDonationForm);
    const validationError = validateDonationFields(donation, { requireImage: false });

    if (validationError) {
        displayMessage(validationError, 'warning');
        return;
    }

    try {
        const donor = await fetchDonorByEmail(getSession().email);
        const formData = buildDonationFormData(donation, donor.id);

        formData.append('manterImagemExistente', String(!donation.image));

        displayMessage('Atualizando doação...', 'info');

        await apiRequest(`/doacoes/${donationId}`, { method: 'PUT', body: formData });

        alert('Doação atualizada com sucesso.');

        if (donation.image) {
            donationImage.src = `${donationImageUrl(donationId)}?t=${Date.now()}`;
        }
    } catch (error) {
        console.error('Failed to update donation:', error);
        displayMessage('Erro ao atualizar a doação.', 'danger');
    }
}

if (donationId) {
    loadDonation();

    editDonationForm.addEventListener('submit', (event) => {
        event.preventDefault();
        updateDonation();
    });
    document.getElementById('cancel-edit').addEventListener('click', () => {
        window.location.href = MANAGE_DONATIONS_PAGE;
    });

    imageInput.addEventListener('change', () => {
        imageLabel.textContent =
            imageInput.files.length > 0 ? imageInput.files[0].name : CURRENT_IMAGE_LABEL;
    });
} else {
    displayMessage('ID da doação não fornecido.', 'danger');
    setTimeout(() => {
        window.location.href = MANAGE_DONATIONS_PAGE;
    }, 100);
}
