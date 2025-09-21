// Lecciones de tutoría interactiva
const LESSONS_DATA = {
    // Lecciones para Matemáticas
    "Aritmética Básica": { 
        subject: 'matematicas', 
        name: "Prof. Alan Turing", 
        img: "assets/math_tutor.png", 
        title: "Lección de Aritmética Básica", 
        nodes: { 
            start: { 
                text: "¡Hola! Soy el profesor Turing y hoy repasaremos aritmética básica. ¿Sabes qué son las operaciones fundamentales?", 
                options: [
                    { text: "Sí, son suma, resta, multiplicación y división", next: "correct1" },
                    { text: "No estoy seguro", next: "explain1" }
                ]
            },
            correct1: { 
                text: "¡Excelente! Efectivamente son las 4 operaciones básicas. Ahora, ¿qué pasa cuando sumamos 2 + 2?", 
                options: [
                    { text: "Es 4", next: "final" },
                    { text: "No lo sé", next: "explain2" }
                ]
            },
            explain1: { 
                text: "No te preocupes. Las operaciones básicas son: suma (+), resta (-), multiplicación (×) y división (÷). ¡Practiquemos!", 
                options: [{ text: "Entendido, continuemos", next: "correct1" }]
            },
            explain2: { 
                text: "2 + 2 = 4. La suma es juntar cantidades. ¡Ahora estás listo para el examen!", 
                options: [{ text: "¡Perfecto!", next: "final" }]
            },
            final: { text: "¡Excelente trabajo! Has repasado los conceptos básicos de aritmética. ¡Estás listo para el examen!" }
        }
    },

    "Raíces y Potencias": { 
        subject: 'matematicas', 
        name: "Dr. Alan Turing", 
        img: "assets/math_tutor.png", 
        title: "Lección de Raíces y Potencias", 
        nodes: { 
            start: { 
                text: "¡Hola! Soy el Dr. Turing. Hoy exploraremos el fascinante mundo de las potencias y raíces. Para empezar, ¿sabes qué significa 2³?", 
                options: [
                    { text: "Sí, es 2 × 2 × 2 = 8", next: "potencias_correct" },
                    { text: "Es 2 + 3 = 5", next: "potencias_error" },
                    { text: "No estoy seguro", next: "potencias_explain" }
                ]
            },
            potencias_correct: { 
                text: "¡Perfecto! 2³ = 2 × 2 × 2 = 8. La potencia nos dice cuántas veces multiplicamos la base por sí misma. Ahora, ¿cuál es la diferencia entre 3² y 2³?", 
                options: [
                    { text: "3² = 9 y 2³ = 8, entonces 3² > 2³", next: "comparacion_correct" },
                    { text: "Son iguales", next: "comparacion_error" },
                    { text: "Necesito repasar", next: "potencias_repaso" }
                ]
            },
            potencias_error: { 
                text: "No exactamente. 2³ no es una suma, sino una multiplicación repetida. El exponente 3 nos dice que multipliquemos 2 por sí mismo 3 veces: 2 × 2 × 2 = 8.", 
                options: [
                    { text: "Ah, entiendo. ¿Puedes explicar más?", next: "potencias_explain" },
                    { text: "¡Ya veo! 2³ = 8", next: "potencias_correct" }
                ]
            },
            potencias_explain: { 
                text: "Una potencia como aⁿ significa multiplicar 'a' por sí mismo 'n' veces. Por ejemplo: 2³ = 2 × 2 × 2 = 8, y 4² = 4 × 4 = 16. ¿Lo entiendes ahora?", 
                options: [
                    { text: "¡Sí! Ahora está claro", next: "potencias_correct" },
                    { text: "Dame otro ejemplo", next: "potencias_ejemplo" }
                ]
            },
            potencias_ejemplo: { 
                text: "¡Por supuesto! Veamos 5² = 5 × 5 = 25, y 3⁴ = 3 × 3 × 3 × 3 = 81. La base se multiplica por sí misma tantas veces como indica el exponente.", 
                options: [{ text: "¡Excelente explicación!", next: "potencias_correct" }]
            },
            comparacion_correct: { 
                text: "¡Correcto! 3² = 9 y 2³ = 8, por lo que 9 > 8. Es importante calcular cada potencia por separado. Ahora pasemos a las raíces. ¿Sabes qué es √16?", 
                options: [
                    { text: "Es 4, porque 4² = 16", next: "raices_correct" },
                    { text: "Es 8", next: "raices_error" },
                    { text: "¿Qué es una raíz?", next: "raices_explain" }
                ]
            },
            comparacion_error: { 
                text: "No son iguales. Calculemos: 3² = 3 × 3 = 9, y 2³ = 2 × 2 × 2 = 8. Por tanto, 3² > 2³.", 
                options: [{ text: "Ah, tienes razón. Calculé mal", next: "comparacion_correct" }]
            },
            potencias_repaso: { 
                text: "No hay problema. Recordemos: una potencia aⁿ significa multiplicar 'a' por sí mismo 'n' veces. Así que 3² = 3 × 3 = 9 y 2³ = 2 × 2 × 2 = 8.", 
                options: [{ text: "¡Ahora entiendo la diferencia!", next: "comparacion_correct" }]
            },
            raices_correct: { 
                text: "¡Excelente! √16 = 4 porque 4² = 16. La raíz cuadrada nos pregunta: '¿qué número multiplicado por sí mismo da este resultado?'. ¿Puedes calcular √25?", 
                options: [
                    { text: "√25 = 5", next: "raices_practica" },
                    { text: "√25 = 12.5", next: "raices_error2" },
                    { text: "No estoy seguro", next: "raices_ayuda" }
                ]
            },
            raices_error: { 
                text: "No es 8. Recuerda: la raíz cuadrada √16 nos pregunta '¿qué número multiplicado por sí mismo da 16?'. Como 4 × 4 = 16, entonces √16 = 4.", 
                options: [
                    { text: "¡Ahora lo entiendo!", next: "raices_correct" },
                    { text: "Explícame más sobre las raíces", next: "raices_explain" }
                ]
            },
            raices_explain: { 
                text: "La raíz cuadrada √x es la operación inversa de la potencia al cuadrado. Si a² = x, entonces √x = a. Por ejemplo: como 4² = 16, entonces √16 = 4.", 
                options: [
                    { text: "¡Qué inteligente! Es como deshacer una potencia", next: "raices_correct" },
                    { text: "Dame más ejemplos", next: "raices_ejemplos" }
                ]
            },
            raices_ejemplos: { 
                text: "¡Exacto! Más ejemplos: √9 = 3 (porque 3² = 9), √36 = 6 (porque 6² = 36), √1 = 1 (porque 1² = 1). ¿Ves el patrón?", 
                options: [{ text: "¡Sí! Ahora está clarísimo", next: "raices_correct" }]
            },
            raices_practica: { 
                text: "¡Perfecto! √25 = 5 porque 5² = 25. Ahora combinemos ambos conceptos. Si tenemos (√9)³, ¿cuál es el resultado?", 
                options: [
                    { text: "√9 = 3, entonces 3³ = 27", next: "combinacion_correct" },
                    { text: "Es 9³ = 729", next: "combinacion_error" },
                    { text: "Necesito ayuda con esto", next: "combinacion_ayuda" }
                ]
            },
            raices_error2: { 
                text: "No es 12.5. Para encontrar √25, pregúntate: '¿qué número multiplicado por sí mismo da 25?'. Como 5 × 5 = 25, entonces √25 = 5.", 
                options: [{ text: "¡Claro! 5 × 5 = 25", next: "raices_practica" }]
            },
            raices_ayuda: { 
                text: "Te ayudo: para √25, piensa '¿qué número al cuadrado da 25?'. Sabemos que 5² = 5 × 5 = 25, por tanto √25 = 5.", 
                options: [{ text: "¡Ahora lo veo claramente!", next: "raices_practica" }]
            },
            combinacion_correct: { 
                text: "¡Brillante! Primero calculamos √9 = 3, luego 3³ = 3 × 3 × 3 = 27. Has dominado la combinación de raíces y potencias. ¿Quieres intentar un último desafío?", 
                options: [
                    { text: "¡Sí! Estoy listo para el desafío", next: "desafio" },
                    { text: "Mejor terminemos aquí", next: "final" }
                ]
            },
            combinacion_error: { 
                text: "No exactamente. Recuerda el orden de operaciones: primero resolvemos lo que está en paréntesis. √9 = 3, y luego elevamos 3 al cubo: 3³ = 27.", 
                options: [{ text: "¡Ah! Primero la raíz, luego la potencia", next: "combinacion_correct" }]
            },
            combinacion_ayuda: { 
                text: "Te guío paso a paso: (√9)³ significa 'primero calcula √9, luego eleva ese resultado al cubo'. √9 = 3, entonces tenemos 3³ = 3 × 3 × 3 = 27.", 
                options: [{ text: "¡Perfecto! Paso a paso es más fácil", next: "combinacion_correct" }]
            },
            desafio: { 
                text: "¡Excelente actitud! Aquí tienes: ¿Cuánto es √(4²) + 2³? Tómate tu tiempo para resolver cada parte.", 
                options: [
                    { text: "√16 + 8 = 4 + 8 = 12", next: "desafio_correct" },
                    { text: "4² + 8 = 16 + 8 = 24", next: "desafio_error" },
                    { text: "Déjame pensarlo paso a paso", next: "desafio_ayuda" }
                ]
            },
            desafio_correct: { 
                text: "¡IMPRESIONANTE! Resolviste perfectamente: 4² = 16, entonces √16 = 4, y 2³ = 8, por tanto 4 + 8 = 12. ¡Has dominado completamente las raíces y potencias!", 
                options: [{ text: "¡Me siento muy seguro ahora!", next: "final" }]
            },
            desafio_error: { 
                text: "Casi correcto, pero olvidas que √(4²) no es igual a 4². Primero 4² = 16, luego √16 = 4. Entonces tenemos 4 + 8 = 12.", 
                options: [{ text: "¡Es verdad! La raíz 'deshace' la potencia", next: "desafio_correct" }]
            },
            desafio_ayuda: { 
                text: "Perfecto enfoque. Paso a paso: 1) 4² = 16, 2) √16 = 4, 3) 2³ = 8, 4) 4 + 8 = 12. ¡La clave está en el orden correcto!", 
                options: [{ text: "¡Genial! Lo entiendo completamente", next: "desafio_correct" }]
            },
            final: { 
                text: "¡Excelente trabajo! Has dominado las potencias (multiplicación repetida) y las raíces (operación inversa de las potencias). Recuerda: siempre resuelve paso a paso y respeta el orden de operaciones. ¡Estás completamente preparado para el examen! 🎓✨", 
                reference: "https://es.wikipedia.org/wiki/Potenciaci%C3%B3n" 
            }
        }
    },
    
    // Lecciones para Física
    "Leyes de Newton": { 
        subject: 'fisica', 
        name: "Prof. Isaac Newton", 
        img: "assets/physics_tutor.png", 
        title: "Las Leyes del Movimiento", 
        nodes: { 
            start: { 
                text: "¡Saludos! Soy Isaac Newton. Hoy aprenderemos sobre mis famosas leyes del movimiento. ¿Conoces alguna?", 
                options: [
                    { text: "La tercera ley: acción y reacción", next: "correct1" },
                    { text: "No recuerdo ninguna", next: "explain1" }
                ]
            },
            correct1: { 
                text: "¡Correcto! La tercera ley dice que a toda acción corresponde una reacción igual y opuesta. ¿Sabes un ejemplo?", 
                options: [
                    { text: "Cuando caminas, empujas el suelo hacia atrás", next: "final" },
                    { text: "No se me ocurre", next: "example1" }
                ]
            },
            explain1: { 
                text: "Tengo tres leyes: 1) Inercia, 2) F=ma, 3) Acción y reacción. La más famosa es la tercera.", 
                options: [{ text: "Cuéntame sobre la tercera ley", next: "correct1" }]
            },
            example1: { 
                text: "Cuando caminas, tu pie empuja el suelo hacia atrás, y el suelo te empuja hacia adelante. ¡Esa es mi tercera ley en acción!", 
                options: [{ text: "¡Qué interesante!", next: "final" }]
            },
            final: { text: "¡Magnífico! Has comprendido las leyes del movimiento. ¡El examen será pan comido!" }
        }
    },
    
    // Lecciones para Inglés
    "Vocabulary": { 
        subject: 'ingles', 
        name: "Prof. Shakespeare", 
        img: "assets/english_tutor.png", 
        title: "English Vocabulary Lesson", 
        nodes: { 
            start: { 
                text: "Hello! I'm Professor Shakespeare. Today we'll practice vocabulary. What's a synonym for 'happy'?", 
                options: [
                    { text: "Joyful", next: "correct1" },
                    { text: "Sad", next: "wrong1" },
                    { text: "I don't know", next: "explain1" }
                ]
            },
            correct1: { 
                text: "Excellent! 'Joyful' means the same as 'happy'. Now, what's the opposite of 'happy'?", 
                options: [
                    { text: "Sad", next: "final" },
                    { text: "Angry", next: "close1" }
                ]
            },
            wrong1: { 
                text: "Not quite! 'Sad' is actually the opposite of 'happy'. A synonym would be a word with the same meaning.", 
                options: [{ text: "Oh, I see. Try again?", next: "start" }]
            },
            explain1: { 
                text: "A synonym is a word with the same meaning. For 'happy', we could say 'joyful', 'cheerful', or 'glad'.", 
                options: [{ text: "Now I understand!", next: "correct1" }]
            },
            close1: { 
                text: "Close! 'Angry' is negative like 'sad', but 'sad' is the direct opposite of 'happy'.", 
                options: [{ text: "Got it!", next: "final" }]
            },
            final: { text: "Perfect! You've mastered synonyms and antonyms. You're ready for the vocabulary test!" }
        }
    }
};

// Funciones para manejar las lecciones
function getLessonByTopic(topicName) {
    return LESSONS_DATA[topicName] || null;
}

function getAllLessons() {
    return LESSONS_DATA;
}

function getLessonsBySubject(subjectId) {
    return Object.keys(LESSONS_DATA)
        .filter(key => LESSONS_DATA[key].subject === subjectId)
        .reduce((result, key) => {
            result[key] = LESSONS_DATA[key];
            return result;
        }, {});
}

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LESSONS_DATA, getLessonByTopic, getAllLessons, getLessonsBySubject };
}