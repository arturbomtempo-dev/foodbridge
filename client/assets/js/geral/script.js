const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId),
        nav = document.getElementById(navId);

    toggle.addEventListener('click', () => {
        nav.classList.toggle('show-menu');

        toggle.classList.toggle('show-icon');
    });
};

showMenu('nav-toggle', 'nav-menu');

document.addEventListener('DOMContentLoaded', function () {
    const dropdownItem = document.querySelector('.dropdown-item');
    const dropdownMenu = document.querySelector('#dropdown');
    const dropdownIcon = document.querySelector('#dropdown-icon');

    dropdownItem.addEventListener('click', function (event) {
        event.stopPropagation();

        dropdownMenu.classList.toggle('dropdown-menu');

        if (dropdownMenu.classList.contains('dropdown-menu')) {
            dropdownIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
        } else {
            dropdownIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
        }
    });
});
