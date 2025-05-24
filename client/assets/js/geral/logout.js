let logoutButton = document.querySelector('#logout');

logoutButton.addEventListener('click', (event) => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('authToken');
    window.location.href = 'login.html';
});
