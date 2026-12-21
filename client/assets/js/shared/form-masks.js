const INPUT_MASKS = {
    cnpj: '99.999.999/9999-99',
    phone: '(99) 99999-9999',
    cep: '99999-999',
    'manufacturing-date': '99/99/9999',
    'expiration-date': '99/99/9999',
};

function capitalizeWords(text) {
    return text
        .toLowerCase()
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

Object.entries(INPUT_MASKS).forEach(([inputId, mask]) => {
    const input = document.getElementById(inputId);

    if (input) {
        Inputmask({ mask }).mask(input);
    }
});

document.getElementById('responsible-name')?.addEventListener('input', (event) => {
    event.target.value = capitalizeWords(event.target.value);
});
