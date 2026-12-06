document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('cf-name');
    const emailInput = document.getElementById('cf-email');
    const messageInput = document.getElementById('cf-message');
    const honeypotInput = form.querySelector('input[name="website"]');
    const submitBtn = form.querySelector('button[type="submit"]');

    const errName = document.getElementById('err-name');
    const errEmail = document.getElementById('err-email');
    const errMessage = document.getElementById('err-message');
    const formStatus = document.getElementById('form-status');

    const showError = (errorElement, message) => {
        if (!errorElement) return;
        if (message) {
            errorElement.textContent = message;
            errorElement.removeAttribute('hidden');
        } else {
            errorElement.textContent = '';
            errorElement.setAttribute('hidden', '');
        }
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Honeypot spam protection
        if (honeypotInput && honeypotInput.value !== '') {
            console.warn('Bot submission detected.');
            return;
        }

        // Reset errors
        formStatus.textContent = '';
        showError(errName, '');
        showError(errEmail, '');
        showError(errMessage, '');

        let isValid = true;
        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const messageVal = messageInput.value.trim();

        if (!nameVal) {
            showError(errName, 'Please enter your name.');
            isValid = false;
        }

        if (!emailVal) {
            showError(errEmail, 'Please enter your email address.');
            isValid = false;
        } else if (!isValidEmail(emailVal)) {
            showError(errEmail, 'Please enter a valid email address.');
            isValid = false;
        }

        if (!messageVal) {
            showError(errMessage, 'Please enter your message.');
            isValid = false;
        }

        if (!isValid) {
            formStatus.textContent = 'Please fix the errors above before submitting.';
            return;
        }

        if (submitBtn) submitBtn.disabled = true;
        formStatus.textContent = 'Sending message...';

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    access_key: 'e690637b-bc1b-4dac-8f4f-f133a6c1af42',
                    subject: `Portfolio Message from ${nameVal}`,
                    name: nameVal,
                    email: emailVal,
                    message: messageVal,
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                formStatus.textContent = 'Thank you! Your message has been sent.';
                form.reset();
            } else {
                throw new Error(data.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Error:', error);
            formStatus.textContent = 'Failed to send message. Please try again later.';
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });
});
