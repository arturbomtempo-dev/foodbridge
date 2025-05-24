function checkAccess(requiredRole, isPublicPage = false) {
    const token = localStorage.getItem('authToken');
    const email = localStorage.getItem('userEmail');

    if (!token || !email) {
        if (!isPublicPage) {
            showAccessDeniedAlert('Por favor, faça login para continuar.');
        }
        return;
    }

    const tokenParts = token.split('-');
    const actualRole = tokenParts[tokenParts.length - 1];

    if (isPublicPage) {
        if (actualRole === 'ROLE_DONOR') {
            window.location.replace('../doador/consultar-doador.html');
        } else if (actualRole === 'ROLE_ORGANIZATION') {
            window.location.replace('../organizacao/consultar-organizacao.html');
        }
        return;
    }

    if (actualRole !== requiredRole) {
        showAccessDeniedAlert('Você não tem permissão para acessar esta página.');
    }
}

function showAccessDeniedAlert() {
    alert('Acesso negado.');
    window.location.replace('../../index.html');
}
