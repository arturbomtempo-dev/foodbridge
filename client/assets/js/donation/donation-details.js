const donationId = new URLSearchParams(window.location.search).get('id');
let isDonationAvailable = false;

function setText(elementId, value) {
    document.getElementById(elementId).textContent = value;
}

function redirectToAvailableDonations() {
    window.location.replace('./available-donations.html');
}

async function loadDonationDetails() {
    try {
        const donation = await fetchDonation(donationId);
        isDonationAvailable = donation.disponivel;

        setText('donation-title', donation.tituloAnuncio);
        setText('donation-quantity', `${donation.quantidade} unidades`);
        setText('manufacturing-date', formatIsoDate(donation.dataFabricacao));
        setText('expiration-date', formatIsoDate(donation.dataValidade));

        const image = document.getElementById('donation-image');
        image.src = donationImageUrl(donationId);
        image.alt = `Imagem da doação ${donation.tituloAnuncio}`;

        const donor = await fetchDonor(donation.idDoador);

        setText('donor-company', donor.nomeEmpresa);
        setText('donor-responsible', donor.nomeResponsavel);
        setText('donor-phone', formatPhone(donor.telefone));
        setText('donor-email', donor.email);
        setText('donor-address', formatAddress(donor));
    } catch (error) {
        console.error('Failed to load donation details:', error);
        alert('Erro ao carregar os dados da doação.');
        redirectToAvailableDonations();
    }
}

async function requestDonation() {
    const { token, email } = getSession();

    if (!token || !token.endsWith(ROLE_ORGANIZATION)) {
        alert('Você precisa estar logado como uma organização para solicitar doações.');
        return;
    }

    if (!isDonationAvailable) {
        alert('Esta doação não está disponível para solicitação.');
        return;
    }

    if (!email) {
        alert('Não foi possível identificar a organização logada.');
        return;
    }

    try {
        const organization = await fetchOrganizationByEmail(email);

        await apiRequest('/solicitacoes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ idDoacao: donationId, idOrganizacao: organization.id }),
        });

        alert('Solicitação enviada com sucesso!');
    } catch (error) {
        console.error('Failed to request donation:', error);
        alert('Erro ao solicitar a doação.');
    }
}

if (donationId) {
    loadDonationDetails();
    document.getElementById('request-donation').addEventListener('click', requestDonation);
} else {
    alert('ID da doação não fornecido.');
    redirectToAvailableDonations();
}
