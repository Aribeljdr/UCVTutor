// Materias y temas del sistema educativo
const SUBJECTS_DATA = [
    { 
        id: 'matematicas', 
        name: 'Matemáticas', 
        icon: '📐', 
        description: 'Evalúa tus habilidades en álgebra, geometría y lógica.', 
        topics: ['Aritmética Básica', 'Raíces y Potencias'] 
    },
    { 
        id: 'fisica', 
        name: 'Física', 
        icon: '⚡', 
        description: 'Pon a prueba tu conocimiento de mecánica y energía.', 
        topics: ['Leyes de Newton', 'Termodinámica'] 
    },
    { 
        id: 'ingles', 
        name: 'Inglés', 
        icon: '🌍', 
        description: 'Demuestra tu dominio del idioma y la gramática.', 
        topics: ['Vocabulary', 'Irregular Verbs'] 
    },
    { 
        id: 'historia', 
        name: 'Historia', 
        icon: '📖', 
        description: 'Explora tus conocimientos de eventos pasados.', 
        topics: ['Historia Antigua: Roma', 'Historia Moderna'] 
    },
    { 
        id: 'comunicacion', 
        name: 'Comunicación', 
        icon: '✍️', 
        description: 'Mide tu comprensión lectora y redacción.', 
        topics: ['Sinónimos y Antónimos', 'Categorías Gramaticales'] 
    },
    { 
        id: 'civica', 
        name: 'Cívica (Perú)', 
        icon: '🇵🇪', 
        description: 'Conoce la estructura del Estado y tus deberes.', 
        topics: ['Estructura del Estado', 'Poder Legislativo'] 
    }
];

// Función para obtener materias
function getSubjects() {
    return SUBJECTS_DATA;
}

// Función para obtener una materia específica
function getSubjectById(id) {
    return SUBJECTS_DATA.find(subject => subject.id === id);
}

// Función para obtener materias por tema
function getSubjectByTopic(topicName) {
    return SUBJECTS_DATA.find(subject => subject.topics.includes(topicName));
}

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SUBJECTS_DATA, getSubjects, getSubjectById, getSubjectByTopic };
}