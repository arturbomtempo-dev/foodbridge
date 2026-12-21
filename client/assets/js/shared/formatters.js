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
    return `${company.logradouro}, ${company.complemento || ''} - ${company.bairro}, ${company.cidade}`;
}

function escapeHtml(value) {
    const element = document.createElement('div');
    element.textContent = value ?? '';
    return element.innerHTML;
}
