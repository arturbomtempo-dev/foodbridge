checkAccess('ROLE_ORGANIZATION');

document.addEventListener('DOMContentLoaded', async () => {
    const email = localStorage.getItem('userEmail');
    const token = localStorage.getItem('authToken');

    if (!email || !token) {
        console.log('Sessão expirada. Faça login novamente.');
        setTimeout(() => window.location.replace('../../index.html'), 1500);
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/organizacoes/${email}/email`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            alert('Erro ao buscar dados da organização.');
            return;
        }

        const organizacao = await response.json();

        // Preenche os campos
        document.getElementById('responsible-name').value = organizacao.nomeResponsavel;
        document.getElementById('year-founded').value = organizacao.anoFundacao;
        document.getElementById('phone').value = formatPhone(organizacao.telefone);
        document.getElementById('cnpj').value = formatCNPJ(organizacao.cnpj);
        document.getElementById('cause').value = organizacao.causa;
        document.getElementById('cep').value = formatCEP(organizacao.cep);
        document.getElementById('city').value = organizacao.cidade;
        document.getElementById('neighborhood').value = organizacao.bairro;
        document.getElementById('street').value = organizacao.logradouro;
        document.getElementById('complement').value = organizacao.complemento;
        document.getElementById('email').value = organizacao.email;
        document.getElementById('organization-name').innerText = organizacao.nomeOrganizacao;

        // Foto
        const imageResponse = await fetch(
            `http://localhost:8080/organizacoes/${organizacao.id}/logo`,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (imageResponse.ok) {
            const imageBlob = await imageResponse.blob();
            const imageUrl = URL.createObjectURL(imageBlob);
            document.querySelector('.profile-pic').src = imageUrl;
        } else {
            console.warn('Imagem da organização não encontrada.');
        }
        // DELETE
        const deleteButton = document.querySelector('#delete-account');

        deleteButton.addEventListener('click', () => {
            Swal.fire({
                title: 'Confirmação de exclusão',
                text: 'Você está prestes a excluir sua conta. Esta ação é irreversível. Deseja continuar?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#b61559',
                cancelButtonColor: '#3fbaac',
                confirmButtonText: 'Sim, excluir conta',
                cancelButtonText: 'Cancelar',
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try {
                        const deleteResponse = await fetch(
                            `http://localhost:8080/organizacoes/${organizacao.id}`,
                            {
                                method: 'DELETE',
                                headers: {
                                    Authorization: `Bearer ${token}`,
                                },
                            }
                        );

                        if (deleteResponse.ok) {
                            Swal.fire('Conta excluída com sucesso!', '', 'success');
                            localStorage.clear();
                            setTimeout(() => {
                                window.location.replace('../../index.html');
                            }, 1500);
                        } else {
                            throw new Error('Falha na exclusão');
                        }
                    } catch (error) {
                        console.error('Erro ao excluir organização:', error);
                        alert('Erro ao excluir conta. Tente novamente.');
                    }
                }
            });
        });
    } catch (error) {
        console.error('Erro ao carregar dados da organização:', error);
        alert('Erro ao carregar dados. Tente novamente.');
    }
});
