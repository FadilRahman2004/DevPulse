// ============================================
// API CONFIG
// ============================================

const API_BASE = 'http://localhost:5000/api';

// ============================================
// VALIDATION FUNCTIONS
// ============================================

function isValidRegistrationNumber(regNum) {
    const pattern = /^\d{2}[A-Z]{2,3}\d{4}$/;
    return pattern.test(regNum);
}

function isValidVITEmail(email) {
    return email.endsWith('@vitstudent.ac.in') || email.endsWith('@vit.ac.in');
}

function isValidPassword(password) {
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    return hasUppercase && hasLowercase && hasNumber && hasSpecial && password.length >= 8;
}

// ============================================
// FORM SWITCHING
// ============================================

function switchToSignUp(event) {
    if (event) event.preventDefault();
    const signInForm = document.getElementById('signInForm');
    const signUpForm = document.getElementById('signUpForm');
    if (signInForm) signInForm.style.display = 'none';
    if (signUpForm) signUpForm.style.display = 'block';
}

function switchToSignIn(event) {
    if (event) event.preventDefault();
    const signInForm = document.getElementById('signInForm');
    const signUpForm = document.getElementById('signUpForm');
    if (signInForm) signInForm.style.display = 'block';
    if (signUpForm) signUpForm.style.display = 'none';
}

// ============================================
// AUTHENTICATION
// ============================================

async function handleSignIn(event) {
    if (event) event.preventDefault();

    const regNum = document.getElementById('signInRegNum')?.value || 
                   document.getElementById('regNumber')?.value || '';
    const password = document.getElementById('signInPassword')?.value || 
                     document.getElementById('password')?.value || '';
    const button = event ? event.target.closest('button') : document.querySelector('button[type="submit"]');

    if (!regNum || !password) {
        alert('Please fill in all fields');
        return;
    }

    if (!isValidRegistrationNumber(regNum)) {
        alert('Invalid registration number format (e.g., 22BRS1342)');
        return;
    }

    if (button) {
        button.disabled = true;
        button.textContent = 'Signing In...';
    }

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                registrationNumber: regNum,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }

        // Store token and user data
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));

        // Redirect to home
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 500);
    } catch (error) {
        alert('Login Error: ' + error.message);
        if (button) {
            button.disabled = false;
            button.textContent = 'Sign In';
        }
    }
}

async function handleSignUp(event) {
    if (event) event.preventDefault();

    const fullName = document.getElementById('signUpName')?.value || 
                     document.getElementById('fullName')?.value || '';
    const regNum = document.getElementById('signUpRegNum')?.value || 
                   document.getElementById('regNum')?.value || '';
    const email = document.getElementById('signUpEmail')?.value || 
                  document.getElementById('email')?.value || '';
    const password = document.getElementById('signUpPassword')?.value || 
                     document.getElementById('signupPassword')?.value || '';
    const confirmPassword = document.getElementById('signUpConfirmPassword')?.value || 
                            document.getElementById('confirmPassword')?.value || '';
    const button = event ? event.target.closest('button') : document.querySelector('button[type="submit"]');

    // Validation
    if (!fullName || !regNum || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }

    if (!isValidRegistrationNumber(regNum)) {
        alert('Invalid registration number format (e.g., 22BRS1342)');
        return;
    }

    if (!isValidVITEmail(email)) {
        alert('Email must be from @vitstudent.ac.in or @vit.ac.in');
        return;
    }

    if (!isValidPassword(password)) {
        alert('Password must contain:\n- Uppercase letter\n- Lowercase letter\n- Number\n- Special character\n- At least 8 characters');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    if (button) {
        button.disabled = true;
        button.textContent = 'Creating Account...';
    }

    try {
        const response = await fetch(`${API_BASE}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                fullName,
                registrationNumber: regNum,
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Signup failed');
        }

        // Store token and user data
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));

        // Redirect to home
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 500);
    } catch (error) {
        alert('Signup Error: ' + error.message);
        if (button) {
            button.disabled = false;
            button.textContent = 'Sign Up';
        }
    }
}

// ============================================
// INITIALIZATION
// ============================================

function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('authToken')) {
        window.location.href = 'index.html';
    }
    const signUpForm = document.getElementById('signUpForm');
    if (signUpForm) {
        signUpForm.style.display = 'none';
    }
});
