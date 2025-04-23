document.addEventListener('DOMContentLoaded', () => {
    const doador = {
        responsibleName: 'Vovó Marta',
        cnpj: '51234567000189',
        phone: '31987654321',
        cep: '30130010',
        city: 'Belo Horizonte',
        email: 'vovo@gmail.com',
        neighborhood: 'Centro',
        street: 'Rua Rio de Janeiro',
        complement: '678',
        companyName: 'Restaurante da Vovó',
        companyLogo:
            'https://static.ifood-static.com.br/image/upload/t_high/logosgde/6728c4de-4793-4d16-a4d8-209ba208b90b/202303052335_bR3p_i.jpg',
    };

    document.getElementById('responsible-name').value = doador.responsibleName;
    document.getElementById('cnpj').value = formatCNPJ(doador.cnpj);
    document.getElementById('phone').value = formatPhone(doador.phone);
    document.getElementById('cep').value = formatCEP(doador.cep);
    document.getElementById('city').value = doador.city;
    document.getElementById('neighborhood').value = doador.neighborhood;
    document.getElementById('street').value = doador.street;
    document.getElementById('complement').value = doador.complement;
    document.getElementById('email').value = doador.email;
    document.getElementById('company-name').innerText = doador.companyName;
    document.querySelector('.profile-pic').src = doador.companyLogo || '';
});

const deleteButton = document.querySelector('#delete-account');

deleteButton.addEventListener('click', () => {
    Swal.fire({
        title: 'Confirmação de exclusão',
        text: 'Você está prestes a excluir sua conta. Esta ação é irreversível. Tem certeza de que deseja continuar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#b61559',
        cancelButtonColor: '#3fbaac',
        confirmButtonText: 'Sim, excluir conta',
        cancelButtonText: 'Cancelar',
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.replace('../../index.html');
        }
    });
});
