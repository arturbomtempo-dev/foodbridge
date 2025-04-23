document.addEventListener('DOMContentLoaded', () => {
    const ong = {
        responsibleName: 'Artur Bomtempo',
        cnpj: '51234567000189',
        phone: '31987654321',
        cep: '30130010',
        city: 'Belo Horizonte',
        email: 'artur@cachorrosfeliz.br',
        neighborhood: 'Centro',
        street: 'Rua São Paulo',
        complement: '7B',
        companyName: 'ONG Cachorros Felizes',
        cause: 'Saúde e Bem Estar',
        yearFounded: 2024,
        companyLogo:
            'https://blog-static.petlove.com.br/wp-content/uploads/2020/09/Cachorro-feliz-Petlove.jpg',
    };

    document.getElementById('responsible-name').value = ong.responsibleName;
    document.getElementById('cnpj').value = formatCNPJ(ong.cnpj);
    document.getElementById('phone').value = formatPhone(ong.phone);
    document.getElementById('cep').value = formatCEP(ong.cep);
    document.getElementById('city').value = ong.city;
    document.getElementById('neighborhood').value = ong.neighborhood;
    document.getElementById('street').value = ong.street;
    document.getElementById('cause').value = ong.cause;
    document.getElementById('complement').value = ong.complement;
    document.getElementById('email').value = ong.email;
    document.getElementById('organization-name').innerText = ong.companyName;
    document.getElementById('year-founded').value = ong.yearFounded;
    document.querySelector('.profile-pic').src = ong.companyLogo || '';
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
