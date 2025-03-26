let logoutButton = document.querySelector('#logout');

logoutButton.addEventListener('click', (event) => {
    localStorage.removeItem('email');
});
