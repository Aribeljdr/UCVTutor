document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    const errorMessage = document.getElementById('error-message');

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const dni = document.getElementById('dni').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;

        // Traemos los usuarios existentes o inicializamos un array vacío
        const users = JSON.parse(localStorage.getItem('tutorAppUsers')) || [];

        // Verificamos si el usuario ya existe
        const userExists = users.find(user => user.email === email || user.dni === dni);

        if (userExists) {
            errorMessage.textContent = 'El correo electrónico o DNI ya está registrado.';
            errorMessage.classList.remove('hidden');
            return;
        }

        // Creamos el nuevo usuario
        const newUser = {
            name,
            dni,
            email,
            phone,
            // La contraseña es el DNI para este prototipo
            password: dni, 
            assignedTopics: [] // Array para los temas asignados después de la evaluación
        };

        users.push(newUser);

        // Guardamos el array de usuarios actualizado
        localStorage.setItem('tutorAppUsers', JSON.stringify(users));

        // Redirigimos al dashboard para la evaluación inicial
        window.location.href = `dashboard.html#evaluar`;
    });
});
