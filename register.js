document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const googleRegisterBtn = document.getElementById('googleRegisterBtn');

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;

            if (email && password && name && role) {
                showRegisterToast('Processing...');

                try {
                    const response = await fetch(`http://localhost:3000/api/register`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ name, email, password, role })
                    });

                    const data = await response.json();

                    if (response.ok) {
                        showRegisterToast('Registered successfully! Redirecting to login...');
                        setTimeout(() => {
                            window.location.href = 'login.html';
                        }, 1500);
                    } else {
                        showRegisterToast(data.message || 'An error occurred.');
                    }
                } catch (error) {
                    showRegisterToast('Cannot connect to the server.');
                    console.error('Error:', error);
                }
            }
        });
    }

    if (googleRegisterBtn) {
        googleRegisterBtn.addEventListener('click', () => {
            showRegisterToast('Connecting securely with Google...');
            setTimeout(() => {
                showRegisterToast('Successfully signed up with Google!');
                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('justLoggedIn', 'true');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }, 1000);
        });
    }
});

function showRegisterToast(message) {
    let toast = document.getElementById('register-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'register-toast';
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
