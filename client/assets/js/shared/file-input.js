function setupFileInputLabel(input) {
    const label = document.querySelector(`label[for="${input.id}"]`);

    if (!label) {
        return;
    }

    const defaultText = label.textContent.trim();

    input.addEventListener('change', () => {
        label.textContent = input.files.length > 0 ? input.files[0].name : defaultText;
    });

    input.form?.addEventListener('reset', () => {
        label.textContent = defaultText;
    });
}

document.querySelectorAll('input[type="file"]').forEach(setupFileInputLabel);
