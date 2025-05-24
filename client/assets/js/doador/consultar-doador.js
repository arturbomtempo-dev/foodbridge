checkAccess('ROLE_DONOR');

document.addEventListener('DOMContentLoaded', async () => {
    const email = localStorage.getItem('userEmail');
    const token = localStorage.getItem('authToken');

    if (!email || !token) {
        console.log('Sessão expirada. Faça login novamente.');
        setTimeout(() => window.location.replace('../../index.html'), 1500);
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/doadores/${email}/email`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            alert('Erro ao buscar dados do doador.');
            return;
        }

        const doador = await response.json();

        document.getElementById('responsible-name').value = doador.nomeResponsavel;
        document.getElementById('cnpj').value = formatCNPJ(doador.cnpj);
        document.getElementById('phone').value = formatPhone(doador.telefone);
        document.getElementById('cep').value = formatCEP(doador.cep);
        document.getElementById('city').value = doador.cidade;
        document.getElementById('neighborhood').value = doador.bairro;
        document.getElementById('street').value = doador.logradouro;
        document.getElementById('complement').value = doador.complemento;
        document.getElementById('email').value = doador.email;
        document.getElementById('company-name').innerText = doador.nomeEmpresa;

        const imageResponse = await fetch(`http://localhost:8080/doadores/${doador.id}/logo`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (imageResponse.ok) {
            const imageBlob = await imageResponse.blob();
            const imageUrl = URL.createObjectURL(imageBlob);
            document.querySelector('.profile-pic').src = imageUrl;
        } else {
            console.warn('Imagem do doador não encontrada.');
        }
    } catch (error) {
        console.error('Erro ao carregar dados do doador:', error);
        alert('Erro ao carregar dados. Tente novamente.');
    }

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
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const token = localStorage.getItem('authToken');
                    const doador = await fetch(`http://localhost:8080/doadores/${email}/email`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }).then((res) => res.json());

                    const response = await fetch(`http://localhost:8080/doadores/${doador.id}`, {
                        method: 'DELETE',
                    });

                    if (response.ok) {
                        alert('Sua conta foi excluída com sucesso.');
                        localStorage.clear();
                        setTimeout(() => {
                            window.location.replace('../../index.html');
                        }, 1500);
                    }
                } catch (error) {
                    console.error('Erro ao excluir conta:', error);
                    alert('Erro ao excluir conta. Tente novamente.');
                }
            }
        });
    });
});
