function onlyDigits(value) {
    return (value || '').replace(/\D/g, '');
}

function formatCNPJ(cnpj) {
    return onlyDigits(cnpj).replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
}

function formatPhone(phone) {
    const digits = onlyDigits(phone);

    if (digits.length === 11) {
        return digits.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    }

    if (digits.length === 10) {
        return digits.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
    }

    return phone || '';
}

function formatCEP(cep) {
    return onlyDigits(cep).replace(/^(\d{5})(\d{3})$/, '$1-$2');
}

function formatIsoDate(isoDate) {
    if (!isoDate) {
        return '';
    }

    const [year, month, day] = isoDate.split('T')[0].split('-');
    return `${day}/${month}/${year}`;
}

function formatAddress(company) {
    return `${company.street}, ${company.complement || ''} - ${company.neighborhood}, ${company.city}`;
}

const CAUSE_LABELS = {
    HEALTH_AND_WELLBEING: 'Saúde e Bem Estar',
    INEQUALITY: 'Combate a Desigualdade',
    HUMAN_RIGHTS: 'Direitos Humanos',
    OTHER: 'Outra',
};

const REQUEST_STATUS = {
    PENDING: 'PENDING',
    ACCEPTED: 'ACCEPTED',
    REJECTED: 'REJECTED',
    CANCELED: 'CANCELED',
};

const REQUEST_STATUS_LABELS = {
    [REQUEST_STATUS.PENDING]: 'Em análise',
    [REQUEST_STATUS.ACCEPTED]: 'Aceita',
    [REQUEST_STATUS.REJECTED]: 'Negada',
    [REQUEST_STATUS.CANCELED]: 'Cancelada',
};

function formatCause(cause) {
    return CAUSE_LABELS[cause] || cause || '';
}

function formatRequestStatus(status) {
    return REQUEST_STATUS_LABELS[status] || status || '';
}

function escapeHtml(value) {
    const element = document.createElement('div');
    element.textContent = value ?? '';
    return element.innerHTML;
}
