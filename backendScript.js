document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('cf-name');
    const emailInput = document.getElementById('cf-email');
    const messageInput = document.getElementById('cf-message');
    const honeypotInput = form.querySelector('input[name="website"]');

    // Error message elements
    const errName = document.getElementById('err-name');
    const errEmail = document.getElementById('err-email');
    const errMessage = document.getElementById('err-message');
    const formStatus = document.getElementById('form-status');

    // Helper function to show/hide field errors
    const showError = (errorElement, message) => {
        if (message) {
            errorElement.textContent = message;
            errorElement.removeAttribute('hidden');
        } else {
            errorElement.textContent = '';
            errorElement.setAttribute('hidden', '');
        }
    };

    // Helper function for simple email validation
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent default page refresh/submission

        // Honeypot check (spam filter)
        if (honeypotInput && honeypotInput.value !== '') {
            console.warn('Bot submission detected.');
            return;
        }

        // Reset previous status and errors
        formStatus.textContent = '';
        showError(errName, '');
        showError(errEmail, '');
        showError(errMessage, '');

        let isValid = true;

        // Validate Name
        const nameVal = nameInput.value.trim();
        if (!nameVal) {
            showError(errName, 'Please enter your name.');
            isValid = false;
        }

        // Validate Email
        const emailVal = emailInput.value.trim();
        if (!emailVal) {
            showError(errEmail, 'Please enter your email address.');
            isValid = false;
        } else if (!isValidEmail(emailVal)) {
            showError(errEmail, 'Please enter a valid email address.');
            isValid = false;
        }

        // Validate Message
        const messageVal = messageInput.value.trim();
        if (!messageVal) {
            showError(errMessage, 'Please enter your message.');
            isValid = false;
        }

        // If validation fails, stop execution
        if (!isValid) {
            formStatus.textContent = 'Please fix the errors above before submitting.';
            return;
        }

        // All fields are valid -> Print values to console
        const formData = {
            name: nameVal,
            email: emailVal,
            message: messageVal
        };

        // Send data to your Go backend
        fetch('https://ishaque-portfolio-backend.ethiodeploy.app/send-message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        })
            .then(async (response) => {
                if (!response.ok) {
                    throw new Error('Server returned an error');
                }
                return response.json();
            })
            .then((data) => {
                console.log('Success from Go server:', data);
                formStatus.textContent = 'Thank you! Your message has been sent.';
                form.reset();
            })
            .catch((error) => {
                console.error('Error:', error);
                formStatus.textContent = 'Failed to send message. Please try again later.';
            });

        // Provide user feedback and reset form
        formStatus.textContent = 'Thank you! Your message has been sent.';
        form.reset();
    });
});
