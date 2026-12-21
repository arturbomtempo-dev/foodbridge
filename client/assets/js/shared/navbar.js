function setupMobileMenu(toggleId, menuId) {
    const toggle = document.getElementById(toggleId);
    const menu = document.getElementById(menuId);

    toggle.addEventListener('click', () => {
        menu.classList.toggle('show-menu');
        toggle.classList.toggle('show-icon');
    });
}

function setupDropdown() {
    const dropdownItem = document.querySelector('.dropdown-item');

    if (!dropdownItem) {
        return;
    }

    const dropdownMenu = document.getElementById('dropdown');
    const dropdownIcon = document.getElementById('dropdown-icon');

    dropdownItem.addEventListener('click', (event) => {
        event.stopPropagation();

        const isClosed = dropdownMenu.classList.toggle('dropdown-menu');

        if (isClosed) {
            dropdownIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
        } else {
            dropdownIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
        }
    });
}

setupMobileMenu('nav-toggle', 'nav-menu');
setupDropdown();
