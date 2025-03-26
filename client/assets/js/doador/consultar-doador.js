document.addEventListener('DOMContentLoaded', () => {
    const emailLogado = localStorage.getItem('email');

    if (emailLogado) {
        const doadores = JSON.parse(localStorage.getItem('donors')) || [];

        const doador = doadores.find((d) => d.email === emailLogado);

        if (doador) {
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
            document.querySelector('.profile-pic').src =
                doador.companyLogo ||
                'https://static.vecteezy.com/ti/vetor-gratis/p1/26434409-de-icone-de-perfil-de-avatar-padrao-foto-de-usuario-de-midia-social-vetor.jpg';
        } else {
            console.log('Doador não encontrado');
        }
    } else {
        console.log('E-mail não encontrado no localStorage');
    }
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
    }).then((result) => {
        if (result.isConfirmed) {
            let doadores = JSON.parse(localStorage.getItem('donors')) || [];
            const emailLogado = localStorage.getItem('email');
            
            doadores = doadores.filter((doador) => doador.email !== emailLogado);
            localStorage.setItem('donors', JSON.stringify(doadores));

            localStorage.removeItem('email');

            window.location.replace('../../index.html');
        }
    });
});
