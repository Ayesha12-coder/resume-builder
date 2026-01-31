// ================= SUPABASE SETUP =================
const SUPABASE_URL = "https://rgrpwuyyeoxbxoosuurj.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_bCjxVAUoyIy09zNaOwhPdQ_Nw1PD9X0";

const supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

// ================= FORM VALIDATION + SIGNUP =================
document.getElementById('signupForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const captcha = document.getElementById('captcha').checked;

    // Reset error messages
    document.getElementById('nameError').style.display = 'none';
    document.getElementById('emailError').style.display = 'none';
    document.getElementById('passwordError').style.display = 'none';
    document.getElementById('confirmError').style.display = 'none';

    // Remove error classes
    document.getElementById('fullName').classList.remove('error');
    document.getElementById('email').classList.remove('error');
    document.getElementById('password').classList.remove('error');
    document.getElementById('confirmPassword').classList.remove('error');

    let isValid = true;

    // Full name validation
    if (fullName === '') {
        document.getElementById('nameError').style.display = 'block';
        document.getElementById('fullName').classList.add('error');
        isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').style.display = 'block';
        document.getElementById('email').classList.add('error');
        isValid = false;
    }

    // Password validation
    if (password.length < 8) {
        document.getElementById('passwordError').style.display = 'block';
        document.getElementById('password').classList.add('error');
        isValid = false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        document.getElementById('confirmError').style.display = 'block';
        document.getElementById('confirmPassword').classList.add('error');
        isValid = false;
    }

    // CAPTCHA validation
    if (!captcha) {
        alert('Please verify that you are not a robot.');
        isValid = false;
    }

    // ================= SUPABASE SIGNUP =================
    if (isValid) {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    full_name: fullName
                }
            }
        });

        if (error) {
            alert("Signup failed: " + error.message);
            return;
        }

        alert("Signup successful! Check your email for verification.");
        document.getElementById('signupForm').reset();
    }
});

// ================= GOOGLE AUTH =================
document.querySelector('.google-btn').addEventListener('click', async () => {
    await supabase.auth.signInWithOAuth({
        provider: 'google'
    });
});

// ================= LOGIN REDIRECT =================
document.querySelector('.login-btn').addEventListener('click', function () {
    window.location.href = "login.html";
});

document.querySelector('.login-link a').addEventListener('click', function (e) {
    e.preventDefault();
    window.location.href = "login.html";
});
