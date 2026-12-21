function displayMessage(message, alertType) {
    const messageElement = document.getElementById('message');
    const alertElement = document.createElement('div');

    alertElement.className = `alert alert-${alertType}`;
    alertElement.textContent = message;
    messageElement.replaceChildren(alertElement);
}
