const contactForm = document.getElementById('contactForm');
const messageBox = document.getElementById('contactMessage');
const equationEl = document.querySelector('.antispam-equation');

// Generate a simple math question
let num1 = Math.floor(Math.random() * 10);
let num2 = Math.floor(Math.random() * 10);
equationEl.textContent = `${num1} + ${num2} = ?`;

contactForm.addEventListener('submit', e => {
    e.preventDefault();

    contactForm.classList.add('was-validated');
    if (!contactForm.checkValidity()) return;

    const answer = parseInt(document.getElementById('antispam').value);
    if (answer !== num1 + num2) {
        messageBox.textContent = '❌ Incorrect anti-spam answer. Please try again.';
        messageBox.className = 'alert alert-danger mt-4';
        messageBox.classList.remove('d-none');
        return;
    }

    // Success state
    messageBox.textContent = '✅ Thank you! Your message has been sent successfully.';
    messageBox.className = 'alert alert-success mt-4';
    messageBox.classList.remove('d-none');

    // Reset the form and generate new question
    contactForm.reset();
    contactForm.classList.remove('was-validated');
    num1 = Math.floor(Math.random() * 10);
    num2 = Math.floor(Math.random() * 10);
    equationEl.textContent = `${num1} + ${num2} = ?`;
});
