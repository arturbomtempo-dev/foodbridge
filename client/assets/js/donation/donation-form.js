const MIN_MANUFACTURING_YEAR = 2010;
const ALLOWED_DONATION_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif'];

function isValidDate(day, month, year) {
    if (month < 1 || month > 12) {
        return false;
    }

    const daysInMonth = new Date(year, month, 0).getDate();
    return day >= 1 && day <= daysInMonth;
}

function parseBrazilianDate(value) {
    const [day, month, year] = value.split('/').map((part) => parseInt(part, 10));

    if (!isValidDate(day, month, year)) {
        return null;
    }

    return new Date(year, month - 1, day);
}

function toIsoDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function readDonationFields(form) {
    return {
        title: form.querySelector('#ad-title').value.trim(),
        manufacturingDate: parseBrazilianDate(form.querySelector('#manufacturing-date').value),
        expirationDate: parseBrazilianDate(form.querySelector('#expiration-date').value),
        quantity: parseInt(form.querySelector('#quantity').value, 10),
        image: form.querySelector('#ad-image').files[0],
    };
}

function validateDonationFields(donation, { requireImage }) {
    if (donation.title.length < 3) {
        return 'O título do anúncio deve ter pelo menos 3 caracteres.';
    }

    if (
        !donation.manufacturingDate ||
        donation.manufacturingDate.getFullYear() < MIN_MANUFACTURING_YEAR
    ) {
        return `Data de fabricação inválida. O ano deve ser ${MIN_MANUFACTURING_YEAR} ou posterior.`;
    }

    if (!donation.expirationDate) {
        return 'Data de validade inválida.';
    }

    if (donation.expirationDate <= donation.manufacturingDate) {
        return 'A data de validade deve ser posterior à data de fabricação.';
    }

    if (!(donation.quantity >= 1)) {
        return 'A quantidade de itens deve ser maior ou igual a 1.';
    }

    if (!donation.image) {
        return requireImage ? 'Selecione uma imagem para a doação.' : '';
    }

    return ALLOWED_DONATION_IMAGE_TYPES.includes(donation.image.type)
        ? ''
        : 'Selecione um arquivo de imagem válido (JPEG, PNG ou GIF).';
}

function buildDonationFormData(donation, donorId) {
    const formData = new FormData();

    formData.append('tituloAnuncio', donation.title);
    formData.append('dataFabricacao', toIsoDate(donation.manufacturingDate));
    formData.append('dataValidade', toIsoDate(donation.expirationDate));
    formData.append('quantidade', donation.quantity);
    formData.append('idDoador', donorId);

    if (donation.image) {
        formData.append('imagem', donation.image);
    }

    return formData;
}
