Inputmask({
    mask: '99.999.999/9999-99',
}).mask(document.getElementById('cnpj'));

Inputmask({
    mask: '(99) 99999-9999',
}).mask(document.getElementById('phone'));

Inputmask({
    mask: '99999-999',
}).mask(document.getElementById('cep'));

document.getElementById('responsible-name').addEventListener('input', function (event) {
    event.target.value = event.target.value
        .toLowerCase()
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
});
