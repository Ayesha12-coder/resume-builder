/* =========================
   SUPABASE CONFIG
========================= */
const SUPABASE_URL = "https://rgrpwuyyeoxbxoosuurj.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_bCjxVAUoyIy09zNaOwhPdQ_Nw1PD9X0";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);


/* =========================
   FORM VALIDATION + LOGIN
========================= */
document.getElementById('loginForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    // Get form values
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    // Reset error messages
    document.getElementById('emailError').style.display = 'none';
    document.getElementById('passwordError').style.display = 'none';

    // Remove error classes
    document.getElementById('email').classList.remove('error');
    document.getElementById('password').classList.remove('error');

    let isValid = true;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').style.display = 'block';
        document.getElementById('email').classList.add('error');
        isValid = false;
    }

    // Password validation
    if (password.length === 0) {
        document.getElementById('passwordError').style.display = 'block';
        document.getElementById('password').classList.add('error');
        isValid = false;
    }

    if (!isValid) return;

    /* 🔐 SUPABASE LOGIN */
    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert('Login failed: ' + error.message);
        return;
    }

    alert(`Login successful!${remember ? ' You will be remembered.' : ''}`);

    console.log('Logged in user:', data.user);

    // Redirect to dashboard
    // window.location.href = 'dashboard.html';
});


/* =========================
   TOGGLE PASSWORD VISIBILITY
========================= */
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', function () {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    const icon = this.querySelector('i');
    if (type === 'text') {
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
});


/* =========================
   GOOGLE LOGIN
========================= */
document.querySelector('.google-btn').addEventListener('click', async function () {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google'
    });

    if (error) alert(error.message);
});


/* =========================
   SIGNUP
========================= */
document.querySelector('.signup-btn').addEventListener('click', async function () {
    const email = prompt('Enter email:');
    const password = prompt('Enter password:');

    if (!email || !password) return;

    const { error } = await supabase.auth.signUp({
        email: email,
        password: password
    });

    if (error) {
        alert(error.message);
    } else {
        alert('Signup successful! Check your email for verification.');
    }
});


/* =========================
   SIGNUP LINK
========================= */
document.querySelector('.signup-link a').addEventListener('click', function (e) {
    e.preventDefault();
    alert('Redirecting to signup page...');
    // window.location.href = 'signup.html';
});


/* =========================
   FORGOT PASSWORD
========================= */
document.querySelector('.forgot-password').addEventListener('click', async function (e) {
    e.preventDefault();

    const email = prompt('Enter your email to reset password:');
    if (!email) return;

    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
        alert(error.message);
    } else {
        alert('Password reset link sent to your email!');
    }
});
