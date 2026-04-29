const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

// Mobile menu toggle
if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.style.padding = '10px 50px';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.padding = '20px 50px';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Product hover effects
document.addEventListener('DOMContentLoaded', function() {
    const products = document.querySelectorAll('.pro');

    products.forEach(product => {
        product.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });

        product.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add to cart animation
    const cartButtons = document.querySelectorAll('.cart');

    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const icon = this.querySelector('i');
            icon.classList.remove('fa-shopping-cart');
            icon.classList.add('fa-check');

            setTimeout(() => {
                icon.classList.remove('fa-check');
                icon.classList.add('fa-shopping-cart');
            }, 2000);
        });
    });

    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.fe-box, .pro, .banner-box');

        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }
        });
    };

    // Set initial state for animation
    const elementsToAnimate = document.querySelectorAll('.fe-box, .pro, .banner-box');
    elementsToAnimate.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(20px)";
        element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    window.addEventListener('scroll', animateOnScroll);
    // Trigger once on load
    animateOnScroll();
});
var MainImg = document.getElementById("MainImg");
var smallimg = document.getElementsByClassName("small-img");

smallimg[0].onclick = function() {
    MainImg.src = smallimg[0].src;
}
smallimg[1].onclick = function() {
    MainImg.src = smallimg[1].src;
}
smallimg[2].onclick = function() {
    MainImg.src = smallimg[2].src;
}
smallimg[3].onclick = function() {
        MainImg.src = smallimg[3].src;
    }
    // Account Form Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Form elements
    const loginForm = document.getElementById('LoginForm');
    const registerForm = document.getElementById('RegForm');
    const indicator = document.getElementById('Indicator');
    const formTabs = document.querySelectorAll('.form-tab');
    const accountForms = document.querySelectorAll('.account-form');

    // Form toggle functionality
    function register() {
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
        indicator.style.transform = "translateX(100%)";

        formTabs[0].classList.remove('active');
        formTabs[1].classList.add('active');

        // Clear forms when switching
        clearFormErrors();
    }

    function login() {
        registerForm.classList.remove('active');
        loginForm.classList.add('active');
        indicator.style.transform = "translateX(0)";

        formTabs[1].classList.remove('active');
        formTabs[0].classList.add('active');

        // Clear forms when switching
        clearFormErrors();
    }

    // Add click events to form tabs
    formTabs[0].addEventListener('click', login);
    formTabs[1].addEventListener('click', register);

    // Login Form Validation and Submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        if (validateLoginForm()) {
            simulateLogin();
        }
    });

    // Register Form Validation and Submission
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        if (validateRegisterForm()) {
            simulateRegistration();
        }
    });

    // Real-time validation for login form
    const loginInputs = loginForm.querySelectorAll('input[required]');
    loginInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateLoginField(this);
        });

        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });

    // Real-time validation for register form
    const registerInputs = registerForm.querySelectorAll('input[required]');
    registerInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateRegisterField(this);
        });

        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });

    // Password strength indicator for register form
    const passwordInput = registerForm.querySelector('input[type="password"]');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }

    // Functions
    function validateLoginForm() {
        let isValid = true;
        const username = loginForm.querySelector('input[type="text"]');
        const password = loginForm.querySelector('input[type="password"]');

        // Validate username/email
        if (!username.value.trim()) {
            showFieldError(username, 'Username or email is required');
            isValid = false;
        } else if (username.type === 'email' && !isValidEmail(username.value)) {
            showFieldError(username, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate password
        if (!password.value.trim()) {
            showFieldError(password, 'Password is required');
            isValid = false;
        } else if (password.value.length < 6) {
            showFieldError(password, 'Password must be at least 6 characters');
            isValid = false;
        }

        return isValid;
    }

    function validateRegisterForm() {
        let isValid = true;
        const fullName = registerForm.querySelector('input[type="text"]');
        const email = registerForm.querySelector('input[type="email"]');
        const password = registerForm.querySelectorAll('input[type="password"]')[0];
        const confirmPassword = registerForm.querySelectorAll('input[type="password"]')[1];
        const termsCheckbox = registerForm.querySelector('input[type="checkbox"]');

        // Validate full name
        if (!fullName.value.trim()) {
            showFieldError(fullName, 'Full name is required');
            isValid = false;
        } else if (fullName.value.length < 2) {
            showFieldError(fullName, 'Full name must be at least 2 characters');
            isValid = false;
        }

        // Validate email
        if (!email.value.trim()) {
            showFieldError(email, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showFieldError(email, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate password
        if (!password.value.trim()) {
            showFieldError(password, 'Password is required');
            isValid = false;
        } else if (password.value.length < 8) {
            showFieldError(password, 'Password must be at least 8 characters');
            isValid = false;
        } else if (!isStrongPassword(password.value)) {
            showFieldError(password, 'Password must include uppercase, lowercase, and numbers');
            isValid = false;
        }

        // Validate confirm password
        if (!confirmPassword.value.trim()) {
            showFieldError(confirmPassword, 'Please confirm your password');
            isValid = false;
        } else if (password.value !== confirmPassword.value) {
            showFieldError(confirmPassword, 'Passwords do not match');
            isValid = false;
        }

        // Validate terms acceptance
        if (!termsCheckbox.checked) {
            showCheckboxError(termsCheckbox, 'You must accept the Terms & Conditions');
            isValid = false;
        }

        return isValid;
    }

    function validateLoginField(field) {
        const value = field.value.trim();

        if (!value) {
            showFieldError(field, 'This field is required');
            return false;
        }

        if (field.type === 'email' && !isValidEmail(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }

        if (field.type === 'password' && value.length < 6) {
            showFieldError(field, 'Password must be at least 6 characters');
            return false;
        }

        clearFieldError(field);
        return true;
    }

    function validateRegisterField(field) {
        const value = field.value.trim();
        const password = registerForm.querySelectorAll('input[type="password"]')[0];
        const confirmPassword = registerForm.querySelectorAll('input[type="password"]')[1];

        if (!value) {
            showFieldError(field, 'This field is required');
            return false;
        }

        switch (field.type) {
            case 'text':
                if (value.length < 2) {
                    showFieldError(field, 'Full name must be at least 2 characters');
                    return false;
                }
                break;

            case 'email':
                if (!isValidEmail(value)) {
                    showFieldError(field, 'Please enter a valid email address');
                    return false;
                }
                break;

            case 'password':
                if (field === password && value.length < 8) {
                    showFieldError(field, 'Password must be at least 8 characters');
                    return false;
                } else if (field === password && !isStrongPassword(value)) {
                    showFieldError(field, 'Password must include uppercase, lowercase, and numbers');
                    return false;
                } else if (field === confirmPassword && password.value !== value) {
                    showFieldError(field, 'Passwords do not match');
                    return false;
                }
                break;
        }

        clearFieldError(field);
        return true;
    }

    function showFieldError(field, message) {
        // Remove existing error
        clearFieldError(field);

        // Add error styling
        field.style.borderColor = '#ff6b6b';
        field.style.background = 'rgba(255, 107, 107, 0.1)';

        // Create error message
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error-message';
        errorElement.style.color = '#ff6b6b';
        errorElement.style.fontSize = '12px';
        errorElement.style.marginTop = '5px';
        errorElement.style.textAlign = 'left';
        errorElement.textContent = message;

        field.parentNode.appendChild(errorElement);

        // Add shake animation
        field.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            field.style.animation = '';
        }, 500);
    }

    function showCheckboxError(checkbox, message) {
        const label = checkbox.closest('.remember-me');
        if (!label.querySelector('.checkbox-error')) {
            const errorElement = document.createElement('div');
            errorElement.className = 'checkbox-error';
            errorElement.style.color = '#ff6b6b';
            errorElement.style.fontSize = '12px';
            errorElement.style.marginTop = '5px';
            errorElement.textContent = message;

            label.appendChild(errorElement);

            // Add shake animation to checkbox
            label.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => {
                label.style.animation = '';
            }, 500);
        }
    }

    function clearFieldError(field) {
        field.style.borderColor = '';
        field.style.background = '';

        const errorElement = field.parentNode.querySelector('.field-error-message');
        if (errorElement) {
            errorElement.remove();
        }

        const checkboxError = field.closest('.remember-me') ? .querySelector('.checkbox-error');
        if (checkboxError) {
            checkboxError.remove();
        }
    }

    function clearFormErrors() {
        const errorMessages = document.querySelectorAll('.field-error-message, .checkbox-error');
        errorMessages.forEach(error => error.remove());

        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.style.borderColor = '';
            input.style.background = '';
        });
    }

    function checkPasswordStrength(password) {
        const strengthIndicator = document.getElementById('password-strength') || createPasswordStrengthIndicator();

        if (password.length === 0) {
            strengthIndicator.textContent = '';
            strengthIndicator.className = 'password-strength';
            return;
        }

        let strength = 0;
        let feedback = '';

        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        switch (strength) {
            case 0:
            case 1:
                feedback = 'Very Weak';
                strengthIndicator.className = 'password-strength very-weak';
                break;
            case 2:
                feedback = 'Weak';
                strengthIndicator.className = 'password-strength weak';
                break;
            case 3:
                feedback = 'Medium';
                strengthIndicator.className = 'password-strength medium';
                break;
            case 4:
                feedback = 'Strong';
                strengthIndicator.className = 'password-strength strong';
                break;
            case 5:
                feedback = 'Very Strong';
                strengthIndicator.className = 'password-strength very-strong';
                break;
        }

        strengthIndicator.textContent = `Password Strength: ${feedback}`;
    }

    function createPasswordStrengthIndicator() {
        const passwordGroup = registerForm.querySelector('.input-group');
        const strengthIndicator = document.createElement('div');
        strengthIndicator.id = 'password-strength';
        strengthIndicator.className = 'password-strength';
        strengthIndicator.style.fontSize = '12px';
        strengthIndicator.style.marginTop = '5px';
        strengthIndicator.style.textAlign = 'left';

        passwordGroup.appendChild(strengthIndicator);
        return strengthIndicator;
    }

    function simulateLogin() {
        const submitBtn = loginForm.querySelector('.account-btn');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Success simulation
            showNotification('Login successful! Redirecting...', 'success');

            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Redirect to home page after successful login
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);

        }, 2000);
    }

    function simulateRegistration() {
        const submitBtn = registerForm.querySelector('.account-btn');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Success simulation
            showNotification('Account created successfully! Welcome to Royal Bespoke.', 'success');

            // Reset button and switch to login
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Clear form and switch to login after successful registration
            setTimeout(() => {
                registerForm.reset();
                login();
            }, 2000);

        }, 2000);
    }

    function showNotification(message, type) {
        // Remove existing notification
        const existingNotification = document.querySelector('.form-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = `form-notification ${type}`;
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '8px';
        notification.style.color = 'white';
        notification.style.zIndex = '1000';
        notification.style.maxWidth = '300px';
        notification.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
        notification.style.animation = 'slideInRight 0.3s ease-out';

        if (type === 'success') {
            notification.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
        } else {
            notification.style.background = 'linear-gradient(45deg, #dc3545, #e83e8c)';
        }

        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            ${message}
        `;

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }

    // Utility functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isStrongPassword(password) {
        return password.length >= 8 &&
            /[a-z]/.test(password) &&
            /[A-Z]/.test(password) &&
            /[0-9]/.test(password);
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .password-strength {
        font-size: 12px;
        margin-top: 5px;
        text-align: left;
    }
    
    .password-strength.very-weak { color: #ff6b6b; }
    .password-strength.weak { color: #ff9e6b; }
    .password-strength.medium { color: #ffd56b; }
    .password-strength.strong { color: #8ce68c; }
    .password-strength.very-strong { color: #4caf50; }
    
    .form-notification i {
        margin-right: 8px;
    }
`;
document.head.appendChild(style);