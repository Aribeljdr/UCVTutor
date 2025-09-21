document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');

    // Mostrar mensaje de registro exitoso si aplica
    const params = new URLSearchParams(window.location.search);
    if (params.get('status') === 'registered') {
        const successMessage = document.createElement('p');
        successMessage.textContent = '¡Registro exitoso! Por favor, inicia sesión.';
        successMessage.className = 'text-sm text-green-600 text-center';
        loginForm.before(successMessage);
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const users = JSON.parse(localStorage.getItem('tutorAppUsers')) || [];

        // Encontrar al usuario
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Guardar la sesión del usuario (usaremos el email como identificador único)
            localStorage.setItem('tutorAppSession', JSON.stringify({ email: user.email }));
            
            // Redirigir al dashboard
            window.location.href = 'dashboard.html#inicio';
        } else {
            errorMessage.textContent = 'Correo o contraseña (DNI) incorrectos.';
            errorMessage.classList.remove('hidden');
        }
    });
});
