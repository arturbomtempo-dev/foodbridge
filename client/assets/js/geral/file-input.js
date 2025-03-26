const fileInput = document.querySelector('#company-image');
const label = document.querySelector('#custom-file-label');

fileInput.addEventListener('change', function () {
    if (fileInput.files.length > 0) {
        label.textContent = fileInput.files[0].name;
    } else {
        label.textContent = 'Escolher logotipo da empresa';
    }
});
