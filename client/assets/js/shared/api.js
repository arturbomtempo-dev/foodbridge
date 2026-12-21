const API_BASE_URL = 'http://localhost:8080';
const HTTP_UNAUTHORIZED = 401;
const HTTP_CONFLICT = 409;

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
        const errorBody = await response.json().catch(() => ({}));
        const error = new Error(
            errorBody.message || `Request to ${path} failed with status ${response.status}`
        );

        error.status = response.status;
        throw error;
    }

    return response;
}

async function fetchJson(path, options = {}) {
    const response = await apiRequest(path, options);
    return response.json();
}

function fetchDonorByEmail(email) {
    return fetchJson(`/donors/email/${encodeURIComponent(email)}`, { headers: authHeaders() });
}

function fetchOrganizationByEmail(email) {
    return fetchJson(`/organizations/email/${encodeURIComponent(email)}`, {
        headers: authHeaders(),
    });
}

function fetchDonor(donorId) {
    return fetchJson(`/donors/${donorId}`);
}

function fetchOrganization(organizationId) {
    return fetchJson(`/organizations/${organizationId}`);
}

function fetchDonation(donationId) {
    return fetchJson(`/donations/${donationId}`);
}

function donationImageUrl(donationId) {
    return apiUrl(`/donations/${donationId}/image`);
}

function donorLogoUrl(donorId) {
    return apiUrl(`/donors/${donorId}/logo`);
}

function organizationLogoUrl(organizationId) {
    return apiUrl(`/organizations/${organizationId}/logo`);
}
