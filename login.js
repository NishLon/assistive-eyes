const unInput = document.getElementById('username');
const pwInput = document.getElementById('password');
const unErr = document.getElementById('unErr');
const pwErr = document.getElementById('pwErr');
const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const btnText = document.getElementById('btnText');
const loginBox = document.getElementById('loginBox');
const successMsg = document.getElementById('successMsg');
const togglePw = document.getElementById('togglePw');
const eyeIcon = document.getElementById('eyeIcon');

// Toggle password visibility
togglePw.addEventListener('click', () => {
    const isHidden = pwInput.type === 'password';
    pwInput.type = isHidden ? 'text' : 'password';
    eyeIcon.classList.toggle('fa-eye', !isHidden);
    eyeIcon.classList.toggle('fa-eye-slash', isHidden);
});

// Validate fields, return true if all valid
function validate() {
    let valid = true;
    unErr.textContent = '';
    pwErr.textContent = '';
    unInput.classList.remove('error');
    pwInput.classList.remove('error');

    if (!unInput.value.trim()) {
        unErr.textContent = 'Username is required';
        unInput.classList.add('error');
        valid = false;
    }

    if (!pwInput.value) {
        pwErr.textContent = 'Password is required';
        pwInput.classList.add('error');
        valid = false;
    } else if (pwInput.value.length < 6) {
        pwErr.textContent = 'Password must be at least 6 characters';
        pwInput.classList.add('error');
        valid = false;
    }

    return valid;
}

// Trigger shake animation on the card
function shakeCard() {
    loginBox.classList.remove('shake');
    void loginBox.offsetWidth; // force reflow to restart animation
    loginBox.classList.add('shake');
}

// Handle form submit
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    successMsg.textContent = '';

    if (!validate()) {
        shakeCard();
        return;
    }

    // Show loading spinner
    btnText.textContent = '';
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    loginBtn.classList.add('loading');
    loginBtn.appendChild(spinner);

    // Simulate async login request (replace with real fetch/API call)
    setTimeout(() => {
        spinner.remove();
        loginBtn.classList.remove('loading');
        btnText.textContent = 'Access Dashboard';
        successMsg.textContent = 'Login successful — redirecting...';

        // Redirect after short delay
        // setTimeout(() => { window.location.href = '/dashboard'; }, 1000);
    }, 1800);
});

// Clear errors as user types
[unInput, pwInput].forEach(el => {
    el.addEventListener('input', () => {
        el.classList.remove('error');
        unErr.textContent = '';
        pwErr.textContent = '';
    });
});
