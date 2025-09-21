// Utilidades para manejo de LocalStorage
class StorageManager {
    constructor() {
        this.STORAGE_KEYS = {
            USERS: 'tutorAppUsers',
            SESSION: 'tutorAppSession'
        };
    }

    // Gestión de usuarios
    getUsers() {
        try {
            return JSON.parse(localStorage.getItem(this.STORAGE_KEYS.USERS)) || [];
        } catch (error) {
            console.error('Error al obtener usuarios:', error);
            return [];
        }
    }

    saveUsers(users) {
        try {
            localStorage.setItem(this.STORAGE_KEYS.USERS, JSON.stringify(users));
            return true;
        } catch (error) {
            console.error('Error al guardar usuarios:', error);
            return false;
        }
    }

    addUser(userData) {
        const users = this.getUsers();
        const newUser = {
            id: Date.now(),
            ...userData,
            assignedTopics: [],
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        return this.saveUsers(users) ? newUser : null;
    }

    findUser(email) {
        const users = this.getUsers();
        return users.find(user => user.email === email);
    }

    updateUser(email, updatedData) {
        const users = this.getUsers();
        const userIndex = users.findIndex(user => user.email === email);
        
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updatedData };
            return this.saveUsers(users) ? users[userIndex] : null;
        }
        
        return null;
    }

    // Gestión de sesión
    getSession() {
        try {
            return JSON.parse(localStorage.getItem(this.STORAGE_KEYS.SESSION));
        } catch (error) {
            console.error('Error al obtener sesión:', error);
            return null;
        }
    }

    setSession(sessionData) {
        try {
            localStorage.setItem(this.STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
            return true;
        } catch (error) {
            console.error('Error al guardar sesión:', error);
            return false;
        }
    }

    clearSession() {
        localStorage.removeItem(this.STORAGE_KEYS.SESSION);
    }

    // Usuario actual
    getCurrentUser() {
        const session = this.getSession();
        if (!session || !session.email) {
            return null;
        }
        
        return this.findUser(session.email);
    }

    saveCurrentUser(userData) {
        const session = this.getSession();
        if (!session || !session.email) {
            return false;
        }
        
        return this.updateUser(session.email, userData) !== null;
    }

    // Validación de autenticación
    isAuthenticated() {
        const session = this.getSession();
        const user = session ? this.findUser(session.email) : null;
        return !!user;
    }

    // Limpiar datos (para desarrollo/testing)
    clearAllData() {
        localStorage.removeItem(this.STORAGE_KEYS.USERS);
        localStorage.removeItem(this.STORAGE_KEYS.SESSION);
    }
}

// Instancia global del gestor de storage
window.storageManager = new StorageManager();

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageManager;
}