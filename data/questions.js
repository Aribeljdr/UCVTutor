// Preguntas de exámenes por materia
const QUESTIONS_DATA = {
    matematicas: [
        { q: "¿Cuánto es 2 + 2?", topicName: "Aritmética Básica", a: [{ text: "3" }, { text: "4", correct: true }, { text: "5" }, { text: "6" }] },
        { q: "¿Cuál es el resultado de 15 - 8?", topicName: "Aritmética Básica", a: [{ text: "6" }, { text: "7", correct: true }, { text: "8" }, { text: "9" }] },
        { q: "¿Cuánto es 6 × 7?", topicName: "Aritmética Básica", a: [{ text: "40" }, { text: "41" }, { text: "42", correct: true }, { text: "43" }] },
        { q: "¿Cuál es la raíz cuadrada de 9?", topicName: "Raíces y Potencias", a: [{ text: "2" }, { text: "3", correct: true }, { text: "4" }, { text: "5" }] },
        { q: "¿Cuánto es 2³ (2 al cubo)?", topicName: "Raíces y Potencias", a: [{ text: "6" }, { text: "8", correct: true }, { text: "9" }, { text: "12" }] },
        { q: "¿Cuál es la raíz cuadrada de 16?", topicName: "Raíces y Potencias", a: [{ text: "3" }, { text: "4", correct: true }, { text: "5" }, { text: "6" }] },
        { q: "¿Cuánto es 5²?", topicName: "Raíces y Potencias", a: [{ text: "10" }, { text: "20" }, { text: "25", correct: true }, { text: "30" }] },
    ],
    fisica: [
        { q: "¿Qué ley de Newton dice 'a toda acción corresponde una reacción'?", topicName: "Leyes de Newton", a: [{ text: "Primera Ley" }, { text: "Segunda Ley" }, { text: "Tercera Ley", correct: true }, { text: "Ley de Gravitación" }] },
        { q: "La primera ley de Newton también se conoce como:", topicName: "Leyes de Newton", a: [{ text: "Ley de Inercia", correct: true }, { text: "Ley de Fuerza" }, { text: "Ley de Acción" }, { text: "Ley de Masa" }] },
        { q: "La fórmula F = ma corresponde a:", topicName: "Leyes de Newton", a: [{ text: "Primera Ley" }, { text: "Segunda Ley", correct: true }, { text: "Tercera Ley" }, { text: "Ley de Gravitación" }] },
        { q: "El cambio de estado de sólido a líquido se llama...", topicName: "Termodinámica", a: [{ text: "Fusión", correct: true }, { text: "Solidificación" }, { text: "Vaporización" }, { text: "Condensación" }] },
        { q: "¿A qué temperatura hierve el agua a nivel del mar?", topicName: "Termodinámica", a: [{ text: "90°C" }, { text: "95°C" }, { text: "100°C", correct: true }, { text: "105°C" }] },
        { q: "La energía cinética depende de:", topicName: "Termodinámica", a: [{ text: "Solo la masa" }, { text: "Solo la velocidad" }, { text: "Masa y velocidad", correct: true }, { text: "Solo la temperatura" }] },
    ],
    ingles: [
        { q: "Which word is a synonym for 'happy'?", topicName: "Vocabulary", a: [{ text: "Sad" }, { text: "Joyful", correct: true }, { text: "Angry" }, { text: "Tired" }] },
        { q: "What does 'beautiful' mean?", topicName: "Vocabulary", a: [{ text: "Ugly" }, { text: "Pretty", correct: true }, { text: "Small" }, { text: "Fast" }] },
        { q: "Choose the antonym of 'big':", topicName: "Vocabulary", a: [{ text: "Large" }, { text: "Huge" }, { text: "Small", correct: true }, { text: "Giant" }] },
        { q: "What is the past tense of 'go'?", topicName: "Irregular Verbs", a: [{ text: "Gone" }, { text: "Went", correct: true }, { text: "Goed" }, { text: "Going" }] },
        { q: "What is the past tense of 'eat'?", topicName: "Irregular Verbs", a: [{ text: "Eated" }, { text: "Ate", correct: true }, { text: "Eaten" }, { text: "Eating" }] },
        { q: "What is the past participle of 'write'?", topicName: "Irregular Verbs", a: [{ text: "Wrote" }, { text: "Writed" }, { text: "Written", correct: true }, { text: "Writing" }] },
    ],
    historia: [
        { q: "¿Quién fue el primer emperador romano?", topicName: "Historia Antigua: Roma", a: [{ text: "Julio César" }, { text: "Augusto", correct: true }, { text: "Nerón" }, { text: "Calígula" }] },
        { q: "¿En qué año fue fundada Roma según la tradición?", topicName: "Historia Antigua: Roma", a: [{ text: "753 a.C.", correct: true }, { text: "776 a.C." }, { text: "800 a.C." }, { text: "650 a.C." }] },
        { q: "¿Cómo se llamaban los dos cónsules que gobernaban Roma?", topicName: "Historia Antigua: Roma", a: [{ text: "Senadores" }, { text: "Patricios" }, { text: "Cónsules", correct: true }, { text: "Tribunos" }] },
        { q: "La Revolución Francesa comenzó en...", topicName: "Historia Moderna", a: [{ text: "1689" }, { text: "1789", correct: true }, { text: "1889" }, { text: "1989" }] },
        { q: "¿Quién fue Napoleón Bonaparte?", topicName: "Historia Moderna", a: [{ text: "Rey de Francia" }, { text: "Emperador francés", correct: true }, { text: "Papa" }, { text: "Filósofo" }] },
        { q: "La Primera Guerra Mundial terminó en:", topicName: "Historia Moderna", a: [{ text: "1917" }, { text: "1918", correct: true }, { text: "1919" }, { text: "1920" }] },
    ],
    comunicacion: [
        { q: "Elige el sinónimo de 'rápido'", topicName: "Sinónimos y Antónimos", a: [{ text: "Lento" }, { text: "Veloz", correct: true }, { text: "Quieto" }, { text: "Pesado" }] },
        { q: "¿Cuál es el antónimo de 'alto'?", topicName: "Sinónimos y Antónimos", a: [{ text: "Grande" }, { text: "Bajo", correct: true }, { text: "Ancho" }, { text: "Fuerte" }] },
        { q: "Sinónimo de 'inteligente':", topicName: "Sinónimos y Antónimos", a: [{ text: "Tonto" }, { text: "Listo", correct: true }, { text: "Lento" }, { text: "Débil" }] },
        { q: "¿Qué tipo de palabra es 'correr'?", topicName: "Categorías Gramaticales", a: [{ text: "Sustantivo" }, { text: "Adjetivo" }, { text: "Verbo", correct: true }, { text: "Adverbio" }] },
        { q: "¿Qué tipo de palabra es 'casa'?", topicName: "Categorías Gramaticales", a: [{ text: "Sustantivo", correct: true }, { text: "Adjetivo" }, { text: "Verbo" }, { text: "Adverbio" }] },
        { q: "¿Qué tipo de palabra es 'rápidamente'?", topicName: "Categorías Gramaticales", a: [{ text: "Sustantivo" }, { text: "Adjetivo" }, { text: "Verbo" }, { text: "Adverbio", correct: true }] },
    ],
    civica: [
        { q: "El poder del Estado peruano se divide en...", topicName: "Estructura del Estado", a: [{ text: "2 poderes" }, { text: "3 poderes", correct: true }, { text: "4 poderes" }, { text: "1 poder único" }] },
        { q: "¿Quién es el jefe del Poder Ejecutivo en Perú?", topicName: "Estructura del Estado", a: [{ text: "El Presidente", correct: true }, { text: "El Congresista" }, { text: "El Juez" }, { text: "El Alcalde" }] },
        { q: "¿Cuántos años dura el mandato presidencial en Perú?", topicName: "Estructura del Estado", a: [{ text: "4 años" }, { text: "5 años", correct: true }, { text: "6 años" }, { text: "3 años" }] },
        { q: "¿Qué poder del estado se encarga de crear las leyes?", topicName: "Poder Legislativo", a: [{ text: "Poder Ejecutivo" }, { text: "Poder Judicial" }, { text: "Poder Legislativo", correct: true }, { text: "Poder Electoral" }] },
        { q: "¿Cómo se llama el parlamento peruano?", topicName: "Poder Legislativo", a: [{ text: "Senado" }, { text: "Congreso", correct: true }, { text: "Asamblea" }, { text: "Cámara" }] },
        { q: "¿Cuántos congresistas hay en el Perú?", topicName: "Poder Legislativo", a: [{ text: "120" }, { text: "130", correct: true }, { text: "140" }, { text: "150" }] },
    ]
};

// Funciones para manejar las preguntas
function getQuestionsBySubject(subjectId) {
    return QUESTIONS_DATA[subjectId] || [];
}

function getQuestionsByTopic(subjectId, topicName) {
    const questions = QUESTIONS_DATA[subjectId] || [];
    return questions.filter(q => q.topicName === topicName);
}

function getAllQuestions() {
    return QUESTIONS_DATA;
}

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTIONS_DATA, getQuestionsBySubject, getQuestionsByTopic, getAllQuestions };
}