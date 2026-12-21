const API_BASE_URL = 'http://localhost:8080';

function getSession() {
    return {
        token: localStorage.getItem('authToken'),
        email: localStorage.getItem('userEmail'),
    };
}

function clearSession() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
}

function authHeaders() {
    const { token } = getSession();
    return token ? { Authorization: `Bearer ${token}` } : {};
}

function apiUrl(path) {
    return `${API_BASE_URL}${path}`;
}

async function apiRequest(path, options = {}) {
    const response = await fetch(apiUrl(path), options);

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Request to ${path} failed with status ${response.status}`);
    }

    return response;
}

async function fetchJson(path, options = {}) {
    const response = await apiRequest(path, options);
    return response.json();
}

function fetchDonorByEmail(email) {
    return fetchJson(`/doadores/${encodeURIComponent(email)}/email`, { headers: authHeaders() });
}

function fetchOrganizationByEmail(email) {
    return fetchJson(`/organizacoes/${encodeURIComponent(email)}/email`, {
        headers: authHeaders(),
    });
}

function fetchDonor(donorId) {
    return fetchJson(`/doadores/${donorId}`);
}

function fetchOrganization(organizationId) {
    return fetchJson(`/organizacoes/${organizationId}`);
}

function fetchDonation(donationId) {
    return fetchJson(`/doacoes/${donationId}`);
}

function donationImageUrl(donationId) {
    return apiUrl(`/doacoes/${donationId}/imagem`);
}

function donorLogoUrl(donorId) {
    return apiUrl(`/doadores/${donorId}/logo`);
}

function organizationLogoUrl(organizationId) {
    return apiUrl(`/organizacoes/${organizationId}/logo`);
}
