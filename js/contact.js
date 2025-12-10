document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const inquiryTypeSelect = document.getElementById('inquiryType');
    const messageTextarea = document.getElementById('message');
    const termsCheckbox = document.getElementById('termsAgreement');

    const fullNameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const inquiryTypeError = document.getElementById('inquiryTypeError');
    const messageError = document.getElementById('messageError');
    const termsError = document.getElementById('termsAgreementError');

    function validateFullName(name) {
        if (!name || name.trim().length === 0) {
            return 'Full name is required';
        }
        if (name.trim().length < 3) {
            return 'Full name must be at least 3 characters long';
        }
        let hasValidChars = true;
        for (let i = 0; i < name.length; i++) {
            const char = name[i];
            const isLetter = (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z');
            const isSpace = char === ' ';
            if (!isLetter && !isSpace) {
                hasValidChars = false;
                break;
            }
        }
        if (!hasValidChars) {
            return 'Full name should only contain letters and spaces';
        }
        return '';
    }

    function validateEmail(email) {
        if (!email || email.trim().length === 0) {
            return 'Email address is required';
        }
        const trimmedEmail = email.trim();
        
        const atIndex = trimmedEmail.indexOf('@');
        if (atIndex === -1 || atIndex === 0) {
            return 'Email must contain @ symbol';
        }
        
        if (atIndex < 1) {
            return 'Email must have characters before @';
        }
        
        if (atIndex >= trimmedEmail.length - 1) {
            return 'Email must have characters after @';
        }
        
        const domainPart = trimmedEmail.substring(atIndex + 1);
        const dotIndex = domainPart.indexOf('.');
        if (dotIndex === -1 || dotIndex === 0) {
            return 'Email domain must contain a dot';
        }
        
        const lastDotIndex = domainPart.lastIndexOf('.');
        if (lastDotIndex >= domainPart.length - 1) {
            return 'Email must have characters after the last dot';
        }
        
        return '';
    }

    function validatePhone(phone) {
        if (!phone || phone.trim().length === 0) {
            return 'Phone number is required';
        }
        const trimmedPhone = phone.trim();
        
        if (trimmedPhone.length < 10) {
            return 'Phone number must be at least 10 digits';
        }
        
        let digitCount = 0;
        for (let i = 0; i < trimmedPhone.length; i++) {
            const char = trimmedPhone[i];
            const isDigit = char >= '0' && char <= '9';
            const isAllowedChar = char === ' ' || char === '-' || char === '(' || char === ')' || char === '+';
            
            if (isDigit) {
                digitCount++;
            } else if (!isAllowedChar) {
                return 'Phone number can only contain digits, spaces, dashes, parentheses, and +';
            }
        }
        
        if (digitCount < 10) {
            return 'Phone number must contain at least 10 digits';
        }
        
        return '';
    }

    function validateInquiryType(type) {
        if (!type || type.trim().length === 0) {
            return 'Please select an inquiry type';
        }
        return '';
    }

    function validateMessage(message) {
        if (!message || message.trim().length === 0) {
            return 'Message is required';
        }
        if (message.trim().length < 10) {
            return 'Message must be at least 10 characters long';
        }
        return '';
    }

    function validateTerms(checked) {
        if (!checked) {
            return 'You must agree to the JCI Terms of Service';
        }
        return '';
    }

    function showError(input, errorElement, errorMessage) {
        input.classList.add('error');
        errorElement.textContent = errorMessage;
    }

    function clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
    }

    function validateField(input, errorElement, validator) {
        const value = input.type === 'checkbox' ? input.checked : input.value;
        const error = validator(value);
        
        if (error) {
            showError(input, errorElement, error);
            return false;
        } else {
            clearError(input, errorElement);
            return true;
        }
    }

    fullNameInput.addEventListener('blur', function() {
        validateField(fullNameInput, fullNameError, validateFullName);
    });

    emailInput.addEventListener('blur', function() {
        validateField(emailInput, emailError, validateEmail);
    });

    phoneInput.addEventListener('blur', function() {
        validateField(phoneInput, phoneError, validatePhone);
    });

    inquiryTypeSelect.addEventListener('change', function() {
        validateField(inquiryTypeSelect, inquiryTypeError, validateInquiryType);
    });

    messageTextarea.addEventListener('blur', function() {
        validateField(messageTextarea, messageError, validateMessage);
    });

    termsCheckbox.addEventListener('change', function() {
        validateField(termsCheckbox, termsError, validateTerms);
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const isFullNameValid = validateField(fullNameInput, fullNameError, validateFullName);
        const isEmailValid = validateField(emailInput, emailError, validateEmail);
        const isPhoneValid = validateField(phoneInput, phoneError, validatePhone);
        const isInquiryTypeValid = validateField(inquiryTypeSelect, inquiryTypeError, validateInquiryType);
        const isMessageValid = validateField(messageTextarea, messageError, validateMessage);
        const isTermsValid = validateField(termsCheckbox, termsError, validateTerms);

        if (isFullNameValid && isEmailValid && isPhoneValid && isInquiryTypeValid && isMessageValid && isTermsValid) {
            alert('Thank you for contacting JCI! We will get back to you as soon as possible.');
            contactForm.reset();
            
            [fullNameInput, emailInput, phoneInput, inquiryTypeSelect, messageTextarea, termsCheckbox].forEach(input => {
                const errorId = input.id + 'Error';
                const errorElement = document.getElementById(errorId);
                if (errorElement) {
                    clearError(input, errorElement);
                }
            });
        } else {
            const firstError = contactForm.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });

    contactForm.addEventListener('reset', function() {
        [fullNameInput, emailInput, phoneInput, inquiryTypeSelect, messageTextarea, termsCheckbox].forEach(input => {
            const errorId = input.id + 'Error';
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
                clearError(input, errorElement);
            }
        });
    });
});

