const ROLE_DONOR = 'ROLE_DONOR';
const ROLE_ORGANIZATION = 'ROLE_ORGANIZATION';

const PROFILE_PAGE_BY_ROLE = {
    [ROLE_DONOR]: '../donor/profile.html',
    [ROLE_ORGANIZATION]: '../organization/profile.html',
};

function getUserRole() {
    const { token, email } = getSession();

    if (!token || !email) {
        return null;
    }

    return token.split('-').pop();
}

function denyAccess(message) {
    alert(message);
    window.location.replace('../../index.html');
}

function requireRole(requiredRole) {
    const role = getUserRole();

    if (!role) {
        denyAccess('Por favor, faça login para continuar.');
        return false;
    }

    if (role !== requiredRole) {
        denyAccess('Você não tem permissão para acessar esta página.');
        return false;
    }

    return true;
}

function redirectAuthenticatedUser() {
    const profilePage = PROFILE_PAGE_BY_ROLE[getUserRole()];

    if (profilePage) {
        window.location.replace(profilePage);
    }
}
