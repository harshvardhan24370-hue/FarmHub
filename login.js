document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const googleLoginBtn = document.getElementById('googleLoginBtn');

    let isLoginMode = true;

    // Toggle logic
    const toggleFormLink = document.getElementById('toggleFormLink');
    if (toggleFormLink) {
        toggleFormLink.addEventListener('click', (e) => {
            e.preventDefault();
            isLoginMode = !isLoginMode;

            document.getElementById('formTitle').textContent = isLoginMode ? 'Welcome Back' : 'Create an Account';
            document.getElementById('formSubtitle').textContent = isLoginMode ? 'Sign in to continue to Kisan Sathi' : 'Register to get started';
            document.getElementById('submitBtn').textContent = isLoginMode ? 'Sign In' : 'Sign Up';
            document.getElementById('toggleText').textContent = isLoginMode ? "Don't have an account?" : 'Already have an account?';
            document.getElementById('toggleFormLink').textContent = isLoginMode ? 'Create an account' : 'Sign in instead';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (email && password) {
                const endpoint = isLoginMode ? '/api/login' : '/api/register';

                showLoginToast('Processing...');

                try {
                    const response = await fetch(`http://localhost:3000${endpoint}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ email, password })
                    });

                    const data = await response.json();

                    if (response.ok) {
                        showLoginToast(data.message);

                        if (endpoint === '/api/login') {
                            sessionStorage.setItem('isLoggedIn', 'true');
                            sessionStorage.setItem('justLoggedIn', 'true');
                            setTimeout(() => {
                                window.location.href = 'index.html';
                            }, 1500);
                        } else {
                            // Automatically switch back to login mode on successful register
                            setTimeout(() => {
                                toggleFormLink.click();
                                document.getElementById('password').value = '';
                                showLoginToast('Please log in with your new account.');
                            }, 1500);
                        }
                    } else {
                        showLoginToast(data.message || 'An error occurred.');
                    }
                } catch (error) {
                    showLoginToast('Cannot connect to the server.');
                    console.error('Error:', error);
                }
            }
        });
    }

    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', () => {
            // Mock Google Login
            showLoginToast('Connecting securely with Google...');

            setTimeout(() => {
                showLoginToast('Successfully signed in with Google!');
                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('justLoggedIn', 'true');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }, 1000);
        });
    }
});

function showLoginToast(message) {
    let toast = document.getElementById('login-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'login-toast';
        toast.style.cssText = `
            visibility: hidden;
            min-width: 250px;
            background-color: #333;
            color: #fff;
            text-align: center;
            border-radius: 8px;
            padding: 1rem 1.5rem;
            position: fixed;
            z-index: 2000;
            left: 50%;
            bottom: 30px;
            transform: translateX(-50%);
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            opacity: 0;
            transition: opacity 0.3s, bottom 0.3s;
        `;
        document.body.appendChild(toast);
    }

    toast.textContent = message;

    // Show toast
    toast.style.visibility = 'visible';
    toast.style.opacity = '1';
    toast.style.bottom = '50px';

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.bottom = '30px';
        setTimeout(() => {
            toast.style.visibility = 'hidden';
        }, 300);
    }, 3000);
}
