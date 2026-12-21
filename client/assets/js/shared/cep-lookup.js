function fillAddressFields(address) {
    document.getElementById('street').value = address.logradouro || '';
    document.getElementById('complement').value = address.complemento || '';
    document.getElementById('neighborhood').value = address.bairro || '';
    document.getElementById('city').value = address.localidade || '';
}

async function lookupAddress(cep) {
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!response.ok) {
            return;
        }

        const address = await response.json();

        if (!address.erro) {
            fillAddressFields(address);
        }
    } catch (error) {
        console.error('Failed to look up CEP:', error);
    }
}

document.getElementById('cep').addEventListener('blur', (event) => {
    const cep = onlyDigits(event.target.value);

    if (cep.length === 8) {
        lookupAddress(cep);
    }
});
