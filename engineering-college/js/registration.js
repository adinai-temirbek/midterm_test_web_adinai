const registrationForm = document.getElementById('registrationForm');
const messageBox = document.getElementById('registrationMessage');

registrationForm.addEventListener('submit', e => {
    e.preventDefault();

    registrationForm.classList.add('was-validated');
    if (!registrationForm.checkValidity()) {
        return;
    }

    // Password match validation
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        const confirmField = document.getElementById('confirmPassword');
        confirmField.setCustomValidity('Passwords do not match');
        confirmField.reportValidity();
        return;
    } else {
        document.getElementById('confirmPassword').setCustomValidity('');
    }

    // If all valid
    messageBox.textContent = '✅ Registration successful! Welcome to Engineering College.';
    messageBox.className = 'alert alert-success mt-4';
    messageBox.classList.remove('d-none');

    registrationForm.reset();
    registrationForm.classList.remove('was-validated');
});
