
document.addEventListener('DOMContentLoaded', () => {
    // --- 1. AUTENTICACIÓN Y DATOS --- //
    const session = JSON.parse(localStorage.getItem('tutorAppSession'));
    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    let users = JSON.parse(localStorage.getItem('tutorAppUsers')) || [];
    let currentUser = users.find(u => u.email === session.email);

    if (!currentUser) {
        localStorage.removeItem('tutorAppSession');
        window.location.href = 'login.html';
        return;
    }
    
    const saveCurrentUser = () => {
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex !== -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('tutorAppUsers', JSON.stringify(users));
        }
    };

    // --- 2. ELEMENTOS DEL DOM --- //
    const pageTitle = document.getElementById('page-title');
    const mainContent = document.getElementById('main-dashboard-content');
    const userInfoName = document.querySelector('#user-info p.font-semibold');
    const userInfoEmail = document.querySelector('#user-info p.text-sm');
    const quizModalContainer = document.getElementById('quiz-modal-container');

    // --- 3. DATOS DE LA APLICACIÓN --- //
    const appData = {
        subjects: [
            { id: 'matematicas', name: 'Matemáticas', icon: '📐', description: 'Evalúa tus habilidades en álgebra, geometría y lógica.', topics: ['Aritmética Básica', 'Raíces y Potencias'] },
            { id: 'fisica', name: 'Física', icon: '⚡', description: 'Pon a prueba tu conocimiento de mecánica y energía.', topics: ['Leyes de Newton', 'Termodinámica'] },
            { id: 'ingles', name: 'Inglés', icon: '🌍', description: 'Demuestra tu dominio del idioma y la gramática.', topics: ['Vocabulary', 'Irregular Verbs'] },
            { id: 'historia', name: 'Historia', icon: '📖', description: 'Explora tus conocimientos de eventos pasados.', topics: ['Historia Antigua: Roma', 'Historia Moderna'] },
            { id: 'comunicacion', name: 'Comunicación', icon: '✍️', description: 'Mide tu comprensión lectora y redacción.', topics: ['Sinónimos y Antónimos', 'Categorías Gramaticales'] },
            { id: 'civica', name: 'Cívica (Perú)', icon: '🇵🇪', description: 'Conoce la estructura del Estado y tus deberes.', topics: ['Estructura del Estado', 'Poder Legislativo'] }
        ],
        questions: {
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
        },
        tutorProfiles: {
            matematicas: {
                name: "Dr. Alan Turing",
                title: "Experto en Matemáticas & Computación",
                avatar: "👨‍💼",
                specialty: "Lógica Matemática y Algoritmos",
                bio: "Pionero en ciencias de la computación y matemáticas. Especializado en lógica, algoritmos y pensamiento analítico. Mi enfoque es hacer que las matemáticas sean comprensibles y emocionantes.",
                experience: "15+ años en investigación matemática",
                approach: "Método paso a paso con ejemplos prácticos",
                achievements: ["PhD en Matemáticas", "Autor de 50+ publicaciones", "Premio Nacional de Educación"],
                personality: "analítico, paciente, innovador",
                quote: "Las matemáticas son el lenguaje del universo. Te ayudo a hablarlo con fluidez."
            },
            fisica: {
                name: "Dra. Marie Curie",
                title: "Física Teórica & Experimental",
                avatar: "👩‍🔬",
                specialty: "Física Nuclear y Termodinámica",
                bio: "Dos veces ganadora del Premio Nobel, especializada en física nuclear y radioactividad. Mi pasión es demostrar que la física está en todas partes a nuestro alrededor.",
                experience: "20+ años en investigación física",
                approach: "Experimentos mentales y aplicaciones reales",
                achievements: ["2x Premio Nobel", "Descubridora del Radio", "Primera mujer en ganar un Nobel"],
                personality: "curiosa, perseverante, inspiradora",
                quote: "En la ciencia debemos estar interesados en las cosas, no en las personas."
            },
            ingles: {
                name: "Prof. William Shakespeare",
                title: "Master en Literatura & Lingüística",
                avatar: "🎭",
                specialty: "Gramática Avanzada y Vocabulario",
                bio: "El dramaturgo más famoso de la historia, experto en el uso creativo del inglés. Te enseño no solo gramática, sino el arte de comunicar con elegancia y precisión.",
                experience: "Toda una vida dedicada al idioma",
                approach: "Aprendizaje through stories and creativity",
                achievements: ["37 obras teatrales", "154 sonetos", "Más de 1000 palabras inventadas"],
                personality: "creativo, elocuente, dramático",
                quote: "All the world's a stage, and English is your script to shine upon it."
            },
            historia: {
                name: "Prof. Cleopatra VII",
                title: "Historiadora & Estratega Política",
                avatar: "👑",
                specialty: "Historia Antigua y Civilizaciones",
                bio: "Última faraona de Egipto, políglota y estratega brillante. Te guío a través de los eventos históricos más fascinantes con la perspectiva de quien vivió grandes momentos.",
                experience: "Líder durante 21 años en el mundo antiguo",
                approach: "Historia narrativa con conexiones actuales",
                achievements: ["Gobernó Egipto 21 años", "Habló 9 idiomas", "Alianzas con Roma"],
                personality: "estratégica, carismática, sabia",
                quote: "La historia no es solo el pasado, es la clave para entender el presente y el futuro."
            },
            comunicacion: {
                name: "Dra. Maya Angelou",
                title: "Experta en Comunicación & Literatura",
                avatar: "✍️",
                specialty: "Expresión Escrita y Oral",
                bio: "Poeta, escritora y activista por los derechos civiles. Mi misión es ayudarte a encontrar tu voz auténtica y comunicar con poder e impacto.",
                experience: "50+ años en literatura y educación",
                approach: "Storytelling y expresión personal auténtica",
                achievements: ["30+ libros publicados", "Doctorados Honoris Causa", "Medalla Presidencial"],
                personality: "empática, elocuente, motivadora",
                quote: "Las palabras significan más de lo que está escrito en papel. Se necesita la voz humana para infundirles el significado más profundo."
            },
            civica: {
                name: "Dr. José de San Martín",
                title: "Libertador & Estratega Político",
                avatar: "⚔️",
                specialty: "Estructura del Estado y Derechos Ciudadanos",
                bio: "Libertador de Argentina, Chile y Perú. Mi experiencia en la formación de naciones me permite enseñarte sobre ciudadanía, derechos y responsabilidades cívicas.",
                experience: "Fundador de 3 repúblicas independientes",
                approach: "Ejemplos históricos y aplicación práctica",
                achievements: ["Libertador de 3 países", "Estratega militar", "Visionario político"],
                personality: "noble, estratégico, patriótico",
                quote: "El primer deber del ciudadano es conocer sus derechos para ejercerlos con responsabilidad."
            }
        },
        tutorLessons: {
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
            },

            // Lecciones completas para Cívica
            "Estructura del Estado": {
                subject: 'civica',
                name: "Prof. José de San Martín",
                img: "assets/civica_tutor.png",
                title: "Lección: Estructura del Estado",
                nodes: {
                    start: { text: "¡Hola! Repasemos la Estructura del Estado Peruano. ¿Listo?", options: [{ text: "¡Estoy listo!", next: "q1" }] },
                    q1: { text: "El Estado se divide en 3 poderes para mantener un balance. ¿Cuál de ellos administra el país y es liderado por el Presidente?", reference: "https://es.wikipedia.org/wiki/Estado_del_Per%C3%BA", options: [{ text: "Poder Legislativo", next: "a1_wrong" }, { text: "Poder Ejecutivo", next: "a1_correct" }, { text: "Poder Judicial", next: "a1_wrong" }] },
                    a1_correct: { text: "¡Correcto! El Poder Ejecutivo gestiona el día a día del país.", options: [{ text: "Entendido", next: "final" }] },
                    a1_wrong: { text: "Casi. Ese no es el poder encargado de administrar. Inténtalo de nuevo.", options: [{ text: "Volver a intentar", next: "q1" }] },
                    final: { text: "¡Muy bien! Has entendido el rol del Poder Ejecutivo." }
                }
            },
            "Poder Legislativo": {
                subject: 'civica',
                name: "Prof. José de San Martín",
                img: "assets/civica_tutor.png",
                title: "Lección: Poder Legislativo",
                nodes: {
                    start: { text: "Vamos a repasar el Poder Legislativo. ¿Estás preparado?", options: [{ text: "Sí, empecemos", next: "q1" }] },
                    q1: { text: "Este poder reside en el Congreso de la República. Su función más importante es crear, modificar o derogar leyes. ¿Cuántos congresistas lo conforman?", options: [{ text: "100", next: "a1_wrong" }, { text: "130", next: "a1_correct" }, { text: "150", next: "a1_wrong" }] },
                    a1_correct: { text: "¡Exacto! Son 130 congresistas que representan a todas las regiones del Perú.", options: [{ text: "Siguiente pregunta", next: "q2" }] },
                    a1_wrong: { text: "Respuesta incorrecta. El número actual es diferente. ¡Inténtalo de nuevo!", options: [{ text: "Volver a la pregunta", next: "q1" }] },
                    q2: { text: "Además de dar leyes, el Congreso puede investigar asuntos de interés público. ¿Cómo se llama a la capacidad de citar ministros para que rindan cuentas?", options: [{ text: "Interpelación", next: "a2_correct" }, { text: "Sentencia", next: "a2_wrong" }, { text: "Veto", next: "a2_wrong" }] },
                    a2_correct: { text: "¡Perfecto! La interpelación es una herramienta clave de control político.", options: [{ text: "He entendido", next: "final" }] },
                    a2_wrong: { text: "Ese no es el término correcto para esa función. Intenta una vez más.", options: [{ text: "Reintentar", next: "q2" }] },
                    final: { text: "¡Excelente! Has repasado los conceptos fundamentales del Poder Legislativo." }
                }
            }
        }
    };

    // --- 4. ROUTER --- //
    const routes = {
        '#inicio': renderInicio,
        '#perfil': renderPerfil,
        '#temas': renderTemas,
    };

    function router() {
        const hash = window.location.hash || '#inicio';
        const [path, param] = hash.split('/');
        const handler = routes[path];
        
        if (path.startsWith('#tutor')) {
            renderTutor(decodeURIComponent(param));
        } else if (handler) {
            handler();
        } else {
            renderInicio();
        }
        updateActiveLink(path);
    }

    // --- 5. FUNCIONES DE RENDERIZADO DE VISTAS --- //
    function renderInicio() {
        if (pageTitle) pageTitle.textContent = 'Selecciona tu Curso';
        
        const subjectsHtml = appData.subjects.map((subject, index) => `
            <div class="subject-card ${subject.id} animate-fade-in animate-delay-${index + 1}" onclick="selectSubject('${subject.id}')">
                <div class="subject-icon">${subject.icon}</div>
                <h3 class="subject-title">${subject.name}</h3>
                <p class="subject-description">${subject.description}</p>
                <div class="mt-4 flex items-center justify-between">
                    <span class="text-sm text-slate-500">${subject.topics.length} temas</span>
                    <button class="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all">
                        Comenzar →
                    </button>
                </div>
            </div>
        `).join('');

        mainContent.innerHTML = `
            <div class="main-container">
                <header class="header">
                    <h1 class="main-title">¡Bienvenido ${currentUser.name}! 🎯</h1>
                    <p class="subtitle">Selecciona el curso que deseas estudiar. Primero tendrás una tutoría y luego un examen.</p>
                </header>
                <div class="subjects-grid">
                    ${subjectsHtml}
                </div>
                <div class="start-hint">
                    <p class="hint-text">💡 Tip: Cada curso incluye una sesión de tutoría personalizada antes del examen.</p>
                </div>
            </div>`;
    }

    function renderPerfil() {
        if (pageTitle) pageTitle.textContent = 'Mi Perfil';
        
        if (mainContent) {
            // Calcular estadísticas del usuario
            const totalTopics = currentUser.assignedTopics ? currentUser.assignedTopics.length : 0;
            const completedTopics = currentUser.assignedTopics ? currentUser.assignedTopics.filter(t => t.status === 'completado').length : 0;
            const completionRate = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
            
            // Obtener materias estudiadas
            const studiedSubjects = currentUser.assignedTopics ? 
                [...new Set(currentUser.assignedTopics.map(t => t.subject))] : [];
            
            const subjectStats = studiedSubjects.map(subjectId => {
                const subject = appData.subjects.find(s => s.id === subjectId);
                const subjectTopics = currentUser.assignedTopics.filter(t => t.subject === subjectId);
                const completed = subjectTopics.filter(t => t.status === 'completado').length;
                const total = subjectTopics.length;
                const percentage = Math.round((completed / total) * 100);
                
                return {
                    id: subjectId,
                    name: subject?.name || 'Desconocido',
                    icon: subject?.icon || '📚',
                    completed,
                    total,
                    percentage
                };
            });

            mainContent.innerHTML = `
                <div class="max-w-6xl mx-auto">
                    <!-- Header del perfil -->
                    <div class="text-center mb-10 animate-fade-in">
                        <div class="relative inline-block">
                            <div class="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-6xl shadow-2xl animate-pulse relative overflow-hidden">
                                <div class="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
                                <span class="relative z-10 text-white">👨‍🎓</span>
                            </div>
                            <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg animate-bounce">
                                ✓
                            </div>
                        </div>
                        <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                            ${currentUser.name}
                        </h1>
                        <p class="text-lg text-slate-600">Estudiante de Tutor Pro</p>
                        <div class="mt-4 inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                            <span class="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                            Activo en la plataforma
                        </div>
                    </div>

                    <!-- Estadísticas principales -->
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                        <div class="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 p-6 rounded-2xl border border-blue-200/30 text-center animate-fade-in" style="animation-delay: 0.1s">
                            <div class="text-3xl font-bold text-blue-600">${totalTopics}</div>
                            <div class="text-sm text-slate-600 mt-1">Temas Asignados</div>
                        </div>
                        <div class="bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-6 rounded-2xl border border-green-200/30 text-center animate-fade-in" style="animation-delay: 0.2s">
                            <div class="text-3xl font-bold text-green-600">${completedTopics}</div>
                            <div class="text-sm text-slate-600 mt-1">Completados</div>
                        </div>
                        <div class="bg-gradient-to-r from-purple-500/10 to-violet-500/10 p-6 rounded-2xl border border-purple-200/30 text-center animate-fade-in" style="animation-delay: 0.3s">
                            <div class="text-3xl font-bold text-purple-600">${completionRate}%</div>
                            <div class="text-sm text-slate-600 mt-1">Progreso</div>
                        </div>
                        <div class="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-6 rounded-2xl border border-orange-200/30 text-center animate-fade-in" style="animation-delay: 0.4s">
                            <div class="text-3xl font-bold text-orange-600">${studiedSubjects.length}</div>
                            <div class="text-sm text-slate-600 mt-1">Materias</div>
                        </div>
                    </div>

                    <!-- Información personal y progreso -->
                    <div class="grid md:grid-cols-2 gap-8">
                        <!-- Información personal -->
                        <div class="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 animate-fade-in" style="animation-delay: 0.5s">
                            <div class="flex items-center mb-6">
                                <div class="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-xl mr-4">
                                    📋
                                </div>
                                <h2 class="text-2xl font-bold text-slate-800">Información Personal</h2>
                            </div>
                            <div class="space-y-4">
                                <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                    <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mr-4">
                                        👤
                                    </div>
                                    <div>
                                        <div class="text-sm text-slate-500">Nombre completo</div>
                                        <div class="font-semibold text-slate-800">${currentUser.name}</div>
                                    </div>
                                </div>
                                <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                    <div class="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mr-4">
                                        🆔
                                    </div>
                                    <div>
                                        <div class="text-sm text-slate-500">DNI</div>
                                        <div class="font-semibold text-slate-800">${currentUser.dni}</div>
                                    </div>
                                </div>
                                <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                    <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mr-4">
                                        📧
                                    </div>
                                    <div>
                                        <div class="text-sm text-slate-500">Correo electrónico</div>
                                        <div class="font-semibold text-slate-800">${currentUser.email}</div>
                                    </div>
                                </div>
                                <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                    <div class="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mr-4">
                                        📱
                                    </div>
                                    <div>
                                        <div class="text-sm text-slate-500">Celular</div>
                                        <div class="font-semibold text-slate-800">${currentUser.phone}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Progreso por materias -->
                        <div class="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 animate-fade-in" style="animation-delay: 0.6s">
                            <div class="flex items-center mb-6">
                                <div class="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white text-xl mr-4">
                                    📊
                                </div>
                                <h2 class="text-2xl font-bold text-slate-800">Progreso por Materias</h2>
                            </div>
                            ${subjectStats.length > 0 ? `
                                <div class="space-y-4">
                                    ${subjectStats.map((subject, index) => `
                                        <div class="p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors" style="animation-delay: ${0.7 + index * 0.1}s">
                                            <div class="flex items-center justify-between mb-2">
                                                <div class="flex items-center">
                                                    <span class="text-2xl mr-3">${subject.icon}</span>
                                                    <div>
                                                        <div class="font-semibold text-slate-800">${subject.name}</div>
                                                        <div class="text-sm text-slate-500">${subject.completed} de ${subject.total} temas</div>
                                                    </div>
                                                </div>
                                                <div class="text-right">
                                                    <div class="text-lg font-bold text-slate-800">${subject.percentage}%</div>
                                                </div>
                                            </div>
                                            <div class="w-full bg-slate-200 rounded-full h-2">
                                                <div class="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000" style="width: ${subject.percentage}%"></div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            ` : `
                                <div class="text-center py-8">
                                    <div class="text-6xl mb-4">🎯</div>
                                    <h3 class="text-lg font-semibold text-slate-800 mb-2">¡Comienza tu aprendizaje!</h3>
                                    <p class="text-slate-600 mb-4">Aún no has tomado ningún examen.</p>
                                    <a href="#inicio" class="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-2xl hover:shadow-lg transition-all">
                                        Ver Cursos Disponibles
                                    </a>
                                </div>
                            `}
                        </div>
                    </div>
                </div>
            `;
        }
    }

    function renderCursos() {
        pageTitle.textContent = 'Explorar Cursos';
        let subjectCardsHtml = appData.subjects.map(subject => `
            <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div class="flex items-center mb-4">
                    <span class="text-3xl mr-4">${subject.icon}</span>
                    <h3 class="text-xl font-bold text-slate-800">${subject.name}</h3>
                </div>
                <p class="text-slate-600 mb-4 text-sm">${subject.description}</p>
                <h4 class="font-semibold text-slate-700 mb-2">Temario del curso:</h4>
                <ul class="list-disc list-inside text-sm text-slate-500 space-y-1">
                    ${subject.topics.map(topic => `<li>${topic}</li>`).join('')}
                </ul>
            </div>
        `).join('');

        mainContent.innerHTML = `
            <div class="animate-fade-in">
                <h1 class="text-3xl font-bold text-slate-800 mb-6">Todos los Cursos</h1>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${subjectCardsHtml}
                </div>
            </div>`;
    }

    function renderEvaluar() {
        pageTitle.textContent = 'Seleccionar Evaluación';
        let subjectCardsHtml = appData.subjects.map((subject, index) => `
            <div data-subject="${subject.id}" class="subject-card group bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div class="flex items-center mb-4">
                    <span class="text-4xl mr-5">${subject.icon}</span>
                    <div>
                        <h3 class="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">${subject.name}</h3>
                        <p class="text-slate-500 text-sm">${subject.description}</p>
                    </div>
                </div>
            </div>
        `).join('');

        mainContent.innerHTML = `
            <div class="animate-fade-in">
                <h1 class="text-3xl font-bold text-slate-800 mb-2">Elige una materia para evaluarte</h1>
                <p class="text-slate-600 mb-8">Al terminar, asignaremos temas a tu perfil basados en tus respuestas.</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    ${subjectCardsHtml}
                </div>
            </div>`;
        
        document.querySelectorAll('.subject-card').forEach(card => {
            card.addEventListener('click', () => {
                startQuiz(card.dataset.subject);
            });
        });
    }

    function renderTemas() {
        if (pageTitle) pageTitle.textContent = 'Temas por Repasar';
        
        if (mainContent) {
            if (currentUser.assignedTopics && currentUser.assignedTopics.length > 0) {
                // Agrupar temas por materia
                const groupedTopics = {};
                currentUser.assignedTopics.forEach(topic => {
                    const subject = appData.subjects.find(s => s.id === topic.subject);
                    const subjectName = subject?.name || 'Desconocido';
                    if (!groupedTopics[topic.subject]) {
                        groupedTopics[topic.subject] = {
                            name: subjectName,
                            icon: subject?.icon || '📚',
                            topics: []
                        };
                    }
                    groupedTopics[topic.subject].topics.push(topic);
                });

                const subjectsHtml = Object.keys(groupedTopics).map((subjectId, subjectIndex) => {
                    const subjectData = groupedTopics[subjectId];
                    const completedCount = subjectData.topics.filter(t => t.status === 'completado').length;
                    const totalCount = subjectData.topics.length;
                    const completionPercentage = Math.round((completedCount / totalCount) * 100);
                    
                    const getSubjectColors = (id) => {
                        const colors = {
                            matematicas: { from: 'blue-500', to: 'indigo-600' },
                            fisica: { from: 'purple-500', to: 'violet-600' },
                            ingles: { from: 'teal-500', to: 'cyan-600' },
                            historia: { from: 'orange-500', to: 'amber-600' },
                            comunicacion: { from: 'pink-500', to: 'rose-600' },
                            civica: { from: 'red-500', to: 'pink-600' }
                        };
                        return colors[id] || colors.matematicas;
                    };
                    
                    const colors = getSubjectColors(subjectId);
                    
                    const topicsHtml = subjectData.topics.map((topic, topicIndex) => {
                        const isCompleted = topic.status === 'completado';
                        const topicKey = encodeURIComponent(topic.topicName);
                        const delay = (subjectIndex * 3 + topicIndex) * 0.1;
                        
                        return `
                            <a href="#tutor/${topicKey}" 
                               class="group block p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/40 hover:bg-white/95 hover:border-blue-300/60 transition-all duration-400 hover:scale-[1.02] hover:shadow-xl animate-fade-in"
                               style="animation-delay: ${delay}s">
                                <div class="flex items-start justify-between">
                                    <div class="flex-1">
                                        <div class="flex items-center mb-3">
                                            <div class="w-4 h-4 rounded-full bg-gradient-to-r ${isCompleted ? 'from-green-400 to-emerald-500' : 'from-yellow-400 to-orange-500'} mr-3 ${isCompleted ? '' : 'animate-pulse'}"></div>
                                            <h4 class="font-bold text-lg text-slate-800 group-hover:text-blue-700 transition-colors">
                                                ${topic.topicName}
                                            </h4>
                                        </div>
                                        <p class="text-sm text-slate-600 mb-4">
                                            ${isCompleted ? '✅ Lección completada satisfactoriamente' : '🎯 Tema pendiente de estudio'}
                                        </p>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold px-3 py-1 rounded-full ${isCompleted ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-yellow-100 text-yellow-700 border border-yellow-200'}">
                                                ${isCompleted ? 'Completado' : 'Pendiente'}
                                            </span>
                                            <div class="text-right">
                                                <span class="text-xs text-slate-500 block">Clic para estudiar</span>
                                                <span class="text-lg group-hover:translate-x-1 transition-transform inline-block">→</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        `;
                    }).join('');

                    return `
                        <div class="mb-8 animate-fade-in" style="animation-delay: ${subjectIndex * 0.2}s">
                            <div class="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 overflow-hidden">
                                <div class="bg-gradient-to-r from-${colors.from} to-${colors.to} p-6 text-white">
                                    <div class="flex items-center justify-between">
                                        <div class="flex items-center">
                                            <div class="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl mr-4 backdrop-blur-sm">
                                                ${subjectData.icon}
                                            </div>
                                            <div>
                                                <h3 class="text-2xl font-bold">${subjectData.name}</h3>
                                                <p class="text-white/80">${totalCount} tema${totalCount > 1 ? 's' : ''} asignado${totalCount > 1 ? 's' : ''}</p>
                                            </div>
                                        </div>
                                        <div class="text-right">
                                            <div class="text-3xl font-bold">${completionPercentage}%</div>
                                            <div class="text-sm text-white/80">Completado</div>
                                        </div>
                                    </div>
                                    <div class="mt-4">
                                        <div class="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                                            <div class="bg-white h-3 rounded-full transition-all duration-1000 ease-out" 
                                                 style="width: ${completionPercentage}%"></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="p-6 space-y-4">
                                    ${topicsHtml}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');

                mainContent.innerHTML = `
                    <div class="max-w-6xl mx-auto">
                        <div class="text-center mb-10 animate-fade-in">
                            <div class="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center text-4xl shadow-2xl animate-pulse">
                                📚
                            </div>
                            <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                                Mi Plan de Estudio Personalizado
                            </h1>
                            <p class="text-lg text-slate-600 max-w-2xl mx-auto">
                                Estos son los temas que te recomendamos repasar basados en tu desempeño. 
                                ¡Haz clic en cualquier tema para comenzar tu sesión de tutoría!
                            </p>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                            <div class="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 p-6 rounded-2xl border border-blue-200/30 text-center animate-fade-in" style="animation-delay: 0.1s">
                                <div class="text-3xl font-bold text-blue-600">${currentUser.assignedTopics.length}</div>
                                <div class="text-sm text-slate-600 mt-1">Temas Totales</div>
                            </div>
                            <div class="bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-6 rounded-2xl border border-green-200/30 text-center animate-fade-in" style="animation-delay: 0.2s">
                                <div class="text-3xl font-bold text-green-600">${currentUser.assignedTopics.filter(t => t.status === 'completado').length}</div>
                                <div class="text-sm text-slate-600 mt-1">Completados</div>
                            </div>
                            <div class="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-6 rounded-2xl border border-orange-200/30 text-center animate-fade-in" style="animation-delay: 0.3s">
                                <div class="text-3xl font-bold text-orange-600">${currentUser.assignedTopics.filter(t => t.status !== 'completado').length}</div>
                                <div class="text-sm text-slate-600 mt-1">Pendientes</div>
                            </div>
                        </div>
                        ${subjectsHtml}
                    </div>
                `;
        } else {
            // Vista cuando no hay temas asignados
            mainContent.innerHTML = `
                <div class="max-w-4xl mx-auto text-center">
                    <div class="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-12 animate-fade-in">
                        <div class="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-6xl shadow-2xl animate-bounce">
                            🎯
                        </div>
                        <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                            ¡Tu Plan de Estudio Te Espera!
                        </h1>
                        <p class="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                            Aún no tienes temas asignados para repasar. Realiza tu primera evaluación para que podamos crear 
                            un plan de estudio personalizado basado en tus conocimientos.
                        </p>
                        <div class="space-y-4">
                            <a href="#inicio" 
                               class="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-lg rounded-2xl hover:from-blue-600 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                <span class="mr-2">🏠</span> Ver Cursos Disponibles
                            </a>
                            <p class="text-sm text-slate-500">
                                💡 Tip: Selecciona cualquier curso y toma una evaluación para generar tu plan personalizado
                            </p>
                        </div>
                    </div>
                </div>
            `;
        }
        }
    }

    function renderTutor(topicName) {
        const lessonData = appData.tutorLessons[topicName];
        const originalTopicIndex = currentUser.assignedTopics.findIndex(t => t.topicName === topicName);

        if (!lessonData) {
            alert('Lección no encontrada.');
            window.location.hash = '#temas';
            return;
        }
        
        // Buscar la materia que contiene este tema
        const subject = appData.subjects.find(s => s.topics.includes(topicName));
        if (!subject) {
            alert('Materia no encontrada para este tema.');
            window.location.hash = '#temas';
            return;
        }
        
        // Guardar el índice del tema para uso posterior
        window.currentTopicIndex = originalTopicIndex;
        
        // Usar el nuevo sistema de chat para renderizar
        renderTutorSession(subject, lessonData);
    }

    // --- 6. LÓGICA DE QUIZ --- //
    let quizState = {};

    function startQuiz(subjectId) {
        quizState = {
            subject: subjectId,
            questions: appData.questions[subjectId],
            currentIndex: 0,
            score: 0,
            failedTopics: []
        };
        displayQuizQuestion();
    }

    function displayQuizQuestion() {
        if (quizState.currentIndex >= quizState.questions.length) {
            showQuizResults();
            return;
        }
        const question = quizState.questions[quizState.currentIndex];
        const answersHtml = question.a.map((answer, index) =>
            `<button data-index="${index}" class="answer-btn w-full text-left p-4 my-2 bg-slate-200 rounded-lg hover:bg-slate-300 transition-colors">${answer.text}</button>`
        ).join('');

        quizModalContainer.innerHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
                <div class="bg-white rounded-xl shadow-2xl w-full max-w-2xl">
                    <div class="p-8 relative">
                        <button id="close-quiz-btn" class="absolute top-4 right-5 text-slate-500 hover:text-slate-800 text-4xl font-light">&times;</button>
                        <h2 class="text-2xl font-bold mb-6 text-slate-800">${question.q}</h2>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${answersHtml}</div>
                        <p class="text-right text-sm text-slate-500 mt-6">Pregunta ${quizState.currentIndex + 1} de ${quizState.questions.length}</p>
                    </div>
                </div>
            </div>`;

        document.getElementById('close-quiz-btn').addEventListener('click', () => quizModalContainer.innerHTML = '');
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const selectedIndex = parseInt(e.currentTarget.dataset.index);
                const selectedAnswer = question.a[selectedIndex];
                
                if (selectedAnswer.correct) {
                    quizState.score++;
                    e.currentTarget.classList.add('bg-green-500', 'text-white');
                } else {
                    e.currentTarget.classList.add('bg-red-500', 'text-white');
                    quizState.failedTopics.push({ subject: quizState.subject, topicName: question.topicName, status: 'pendiente' });
                }

                document.querySelectorAll('.answer-btn').forEach((button, i) => {
                    button.disabled = true;
                    if (question.a[i].correct) {
                        button.classList.add('bg-green-500', 'text-white');
                    }
                });

                setTimeout(() => {
                    quizState.currentIndex++;
                    displayQuizQuestion();
                }, 1200);
            });
        });
    }

    function showQuizResults() {
        quizState.failedTopics.forEach(newTopic => {
            if (!currentUser.assignedTopics.some(existing => existing.topicName === newTopic.topicName && existing.subject === newTopic.subject)) {
                currentUser.assignedTopics.push(newTopic);
            }
        });
        saveCurrentUser();

        const percentage = Math.round((quizState.score / quizState.questions.length) * 100);
        const subject = appData.subjects.find(s => s.id === quizState.subject);
        const tutorProfile = appData.tutorProfiles[quizState.subject];
        
        let resultMessage = '';
        let buttonOptions = '';
        
        if (quizState.failedTopics.length > 0) {
            // Hay temas para repasar - mostrar tutor
            resultMessage = `
                <h2 class="text-3xl font-bold mb-4 text-slate-800">¡Examen completado!</h2>
                <p class="text-6xl font-bold text-blue-600 my-6">${percentage}%</p>
                <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-xl mb-6">
                    <h3 class="font-bold text-blue-800 mb-2">📚 ¡Tenemos temas para mejorar!</h3>
                    <p class="text-blue-700">Se identificaron ${quizState.failedTopics.length} tema(s) que necesitan refuerzo.</p>
                    ${tutorProfile ? `<p class="text-blue-700 mt-2">🎓 <strong>${tutorProfile.name}</strong> será tu tutor personal para ayudarte.</p>` : ''}
                </div>
            `;
            
            buttonOptions = `
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    ${tutorProfile ? `
                        <button id="meet-tutor-btn" class="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-3 px-6 rounded-xl hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105">
                            <span class="mr-2">👨‍🏫</span> Conocer a mi Tutor
                        </button>
                    ` : ''}
                    <button id="view-topics-btn" class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all transform hover:scale-105">
                        <span class="mr-2">📚</span> Ver Temas por Repasar
                    </button>
                </div>
            `;
        } else {
            // Examen perfecto
            resultMessage = `
                <h2 class="text-3xl font-bold mb-4 text-slate-800">¡Felicitaciones!</h2>
                <p class="text-6xl font-bold text-green-600 my-6">${percentage}%</p>
                <div class="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-xl mb-6">
                    <h3 class="font-bold text-green-800 mb-2">🎉 ¡Examen perfecto!</h3>
                    <p class="text-green-700">Dominaste todos los temas de ${subject?.name || 'esta materia'}. ¡Excelente trabajo!</p>
                </div>
            `;
            
            buttonOptions = `
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button id="try-another-btn" class="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-6 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105">
                        <span class="mr-2">🎯</span> Probar Otro Curso
                    </button>
                    <button id="view-progress-btn" class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all transform hover:scale-105">
                        <span class="mr-2">📊</span> Ver Mi Progreso
                    </button>
                </div>
            `;
        }
        
        quizModalContainer.innerHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
                <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-8 text-center border border-white/20">
                    ${resultMessage}
                    ${buttonOptions}
                </div>
            </div>`;
        
        // Event listeners
        const meetTutorBtn = document.getElementById('meet-tutor-btn');
        const viewTopicsBtn = document.getElementById('view-topics-btn');
        const tryAnotherBtn = document.getElementById('try-another-btn');
        const viewProgressBtn = document.getElementById('view-progress-btn');
        
        if (meetTutorBtn) {
            meetTutorBtn.addEventListener('click', () => {
                quizModalContainer.innerHTML = '';
                // Mostrar chat interactivo con el tutor en lugar del perfil estático
                showTutorChat(quizState.subject, quizState.failedTopics);
            });
        }
        
        if (viewTopicsBtn) {
            viewTopicsBtn.addEventListener('click', () => {
                quizModalContainer.innerHTML = '';
                window.location.hash = '#temas';
            });
        }
        
        if (tryAnotherBtn) {
            tryAnotherBtn.addEventListener('click', () => {
                quizModalContainer.innerHTML = '';
                window.location.hash = '#inicio';
            });
        }
        
        if (viewProgressBtn) {
            viewProgressBtn.addEventListener('click', () => {
                quizModalContainer.innerHTML = '';
                window.location.hash = '#perfil';
            });
        }
    }

    // --- 7. LÓGICA DE TUTOR --- //
    let typeWriterTimeout;
    let messageIndex = 0;
    
    function typeWriter(element, text, callback, speed = 30) {
        clearTimeout(typeWriterTimeout);
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                const char = text.charAt(i);
                element.innerHTML += char;
                i++;
                
                // Velocidad variable: más lenta en puntuación, normal en letras
                let delay = speed;
                if (char === '.' || char === ',' || char === '!' || char === '?') {
                    delay = speed * 3;
                } else if (char === ' ') {
                    delay = speed * 0.5;
                }
                
                typeWriterTimeout = setTimeout(type, delay);
            } else if (callback) {
                setTimeout(callback, 500); // Pausa después de completar el mensaje
            }
        }
        type();
    }
    
    function addTutorMessage(text, isFirst = false) {
        messageIndex++;
        const tutorProfile = appData.tutorProfiles[quizState?.subject] || {};
        const messagesContainer = document.getElementById('tutor-messages');
        const welcomeMessage = document.getElementById('welcome-message');
        
        // Si es el primer mensaje, usar el welcome-message, sino crear uno nuevo
        const targetElement = isFirst ? welcomeMessage : (() => {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'flex items-start space-x-3 animate-fade-in';
            messageDiv.style.animationDelay = '0.3s';
            messageDiv.innerHTML = `
                <div class="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                    ${tutorProfile.avatar || '🤖'}
                </div>
                <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 max-w-4xl shadow-sm">
                    <div class="flex items-center mb-2">
                        <span class="font-semibold text-slate-800 text-sm">${tutorProfile.name || 'Tutor IA'}</span>
                        <span class="ml-2 text-xs text-slate-500">Tutor IA</span>
                        <span class="ml-2 text-xs text-slate-400">${new Date().toLocaleTimeString('es', {hour: '2-digit', minute: '2-digit'})}</span>
                    </div>
                    <div class="message-content text-slate-700 leading-relaxed"></div>
                </div>
            `;
            messagesContainer.appendChild(messageDiv);
            return messageDiv.querySelector('.message-content');
        })();
        
        // Mostrar indicador de escritura si no es el primer mensaje
        if (!isFirst) {
            targetElement.innerHTML = `
                <div class="typing-indicator flex items-center space-x-1 text-slate-400">
                    <span>Escribiendo</span>
                    <div class="flex space-x-1">
                        <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></div>
                        <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                        <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                    </div>
                </div>
            `;
        }
        
        // Simular delay de pensamiento del LLM
        setTimeout(() => {
            if (isFirst) {
                // Remover el indicador de escritura del mensaje de bienvenida
                welcomeMessage.innerHTML = '';
            }
            typeWriter(targetElement, text, () => {
                // Scroll suave al último mensaje
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
        }, isFirst ? 1000 : Math.random() * 1000 + 500);
    }

    function displayTutorNode(topicName, nodeId, lessonData) {
        const node = lessonData.nodes[nodeId];
        if (!node) return;
        
        const optionsContainerEl = document.getElementById('tutor-options');
        const isFirstMessage = nodeId === 'start';
        
        // Limpiar opciones anteriores
        optionsContainerEl.innerHTML = '';
        
        // Mostrar mensaje del tutor con efecto typewriter
        addTutorMessage(node.text, isFirstMessage);
        
        // Después de mostrar el mensaje, mostrar las opciones
        setTimeout(() => {
            if (node.reference) {
                const referenceBtn = document.createElement('a');
                referenceBtn.href = node.reference;
                referenceBtn.target = '_blank';
                referenceBtn.className = 'inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors text-sm font-medium';
                referenceBtn.innerHTML = '🔗 Saber más...';
                optionsContainerEl.appendChild(referenceBtn);
            }

            if (node.options) {
                // Crear botones de opción estilo chat
                node.options.forEach((opt, index) => {
                    const btn = document.createElement('button');
                    btn.className = `w-full text-left p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl hover:from-blue-100 hover:to-indigo-100 hover:border-blue-300 transition-all duration-300 hover:scale-[1.02] animate-fade-in`;
                    btn.style.animationDelay = `${index * 0.1}s`;
                    btn.innerHTML = `
                        <div class="flex items-center">
                            <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">${index + 1}</span>
                            <span class="text-slate-700 font-medium">${opt.text}</span>
                        </div>
                    `;
                    btn.onclick = () => {
                        // Simular respuesta del usuario
                        addUserMessage(opt.text);
                        setTimeout(() => {
                            displayTutorNode(topicName, opt.next, lessonData);
                        }, 800);
                    };
                    optionsContainerEl.appendChild(btn);
                });
            } else {
                // Nodo final - botón para completar
                const btn = document.createElement('button');
                btn.className = "w-full mt-4 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in";
                btn.innerHTML = '<span class="mr-2">✅</span> Lección Completada - Continuar al Examen';
                btn.onclick = () => {
                    addUserMessage("Entendido, estoy listo para el examen.");
                    setTimeout(() => {
                        addTutorMessage("¡Excelente! Has completado la tutoría. Ahora estás preparado para demostrar lo que has aprendido. ¡Buena suerte en el examen! 🚀");
                        setTimeout(() => {
                            // Marcar como completado si hay topicIndex
                            if (window.currentTopicIndex !== undefined) {
                                currentUser.assignedTopics[window.currentTopicIndex].status = 'completado';
                                saveCurrentUser();
                            }
                            
                            // Mostrar botón para ir al examen
                            const examBtn = document.createElement('button');
                            examBtn.className = "w-full mt-4 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold rounded-xl hover:from-purple-600 hover:to-pink-700 transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in";
                            examBtn.innerHTML = '<span class="mr-2">🎯</span> Comenzar Examen Ahora';
                            examBtn.onclick = () => startExam(topicName);
                            optionsContainerEl.appendChild(examBtn);
                        }, 2000);
                    }, 1000);
                };
                optionsContainerEl.appendChild(btn);
            }
        }, isFirstMessage ? 2000 : 1500);
    }
    
    function addUserMessage(text) {
        const messagesContainer = document.getElementById('tutor-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'flex items-start space-x-3 justify-end animate-fade-in';
        messageDiv.innerHTML = `
            <div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl rounded-tr-sm p-4 max-w-3xl shadow-sm">
                <div class="flex items-center justify-end mb-1">
                    <span class="text-xs text-blue-100 mr-2">${new Date().toLocaleTimeString('es', {hour: '2-digit', minute: '2-digit'})}</span>
                    <span class="text-xs text-blue-100">Tú</span>
                </div>
                <div class="text-white leading-relaxed">${text}</div>
            </div>
            <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-sm flex-shrink-0 text-white font-bold">
                👤
            </div>
        `;
        messagesContainer.appendChild(messageDiv);
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // --- 8. FUNCIONES DE SELECCIÓN Y NAVEGACIÓN --- //
    
    // Función global para seleccionar curso desde las tarjetas
    window.selectSubject = function(subjectId) {
        const subject = appData.subjects.find(s => s.id === subjectId);
        if (!subject) return;
        
        showSubjectOptions(subject);
    };
    
    function showSubjectOptions(subject) {
        if (pageTitle) pageTitle.textContent = `${subject.name} - ${subject.icon}`;
        
        mainContent.innerHTML = `
            <div class="max-w-4xl mx-auto">
                <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
                    <div class="text-center mb-8">
                        <div class="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-4xl">
                            ${subject.icon}
                        </div>
                        <h1 class="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-4">
                            ${subject.name}
                        </h1>
                        <p class="text-lg text-slate-600 max-w-2xl mx-auto">
                            ${subject.description}
                        </p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-6 mb-8">
                        <div class="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200">
                            <div class="flex items-center mb-4">
                                <span class="text-3xl mr-3">👨‍🏫</span>
                                <h3 class="text-xl font-bold text-slate-800">Tutoría Personalizada</h3>
                            </div>
                            <p class="text-slate-600 mb-4">Recibe una explicación detallada de los conceptos clave antes del examen.</p>
                            <button onclick="startTutoring('${subject.id}')" 
                                    class="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105">
                                <span class="mr-2">🎓</span> Comenzar Tutoría
                            </button>
                        </div>
                        
                        <div class="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200">
                            <div class="flex items-center mb-4">
                                <span class="text-3xl mr-3">📝</span>
                                <h3 class="text-xl font-bold text-slate-800">Examen Directo</h3>
                            </div>
                            <p class="text-slate-600 mb-4">Evalúa directamente tus conocimientos con ${appData.questions[subject.id]?.length || 0} preguntas.</p>
                            <button onclick="startExam('${subject.id}')" 
                                    class="w-full py-3 px-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105">
                                <span class="mr-2">⚡</span> Ir al Examen
                            </button>
                        </div>
                    </div>
                    
                    <div class="text-center">
                        <button onclick="window.location.hash = '#inicio'" 
                                class="px-6 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors">
                            ← Volver a Cursos
                        </button>
                    </div>
                </div>
            </div>`;
    }
    
    // Función para iniciar tutoría
    window.startTutoring = function(subjectId) {
        const subject = appData.subjects.find(s => s.id === subjectId);
        if (!subject || !subject.topics.length) return;
        
        // Usaremos el primer tema como tutoría general
        const tutorTopic = subject.topics[0];
        const lessonData = appData.tutorLessons[tutorTopic];
        
        if (lessonData) {
            renderTutorSession(subject, lessonData);
        } else {
            // Si no hay lección específica, crear una genérica
            renderGenericTutoring(subject);
        }
    };
    
    // Función para iniciar examen directamente
    window.startExam = function(subjectId) {
        const questions = appData.questions[subjectId];
        if (!questions || questions.length === 0) {
            alert('No hay preguntas disponibles para este curso.');
            return;
        }
        
        // Inicializar el quiz
        quizState = {
            subject: subjectId,
            questions: [...questions],
            currentIndex: 0,
            score: 0,
            failedTopics: []
        };
        
        displayQuizQuestion();
    };
    
    // Función para mostrar chat interactivo con el tutor tras examen
    function showTutorChat(subjectId, failedTopics) {
        const subject = appData.subjects.find(s => s.id === subjectId);
        const tutorProfile = appData.tutorProfiles[subjectId];
        
        if (!tutorProfile || !subject) return;
        
        if (pageTitle) pageTitle.textContent = `Chat con tu Tutor - ${subject.name}`;
        
        if (mainContent) {
            mainContent.innerHTML = `
                <div class="max-w-5xl mx-auto">
                    <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden animate-fade-in">
                        <!-- Header del chat post-examen -->
                        <div class="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 p-4 text-white border-b border-slate-600">
                            <div class="flex items-center justify-between">
                                <div class="flex items-center">
                                    <div class="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-xl mr-4 border-2 border-white/20">
                                        ${tutorProfile.avatar}
                                    </div>
                                    <div>
                                        <h1 class="text-xl font-bold flex items-center">
                                            ${tutorProfile.name}
                                            <span class="ml-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                        </h1>
                                        <p class="text-slate-300 text-sm">Tu tutor personal de ${subject.name}</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <span class="text-xs text-slate-400">🤖 Tutor IA</span>
                                    <div class="text-xs text-green-400">● Análisis completo</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Área de chat específica post-examen -->
                        <div class="min-h-[500px] max-h-[600px] overflow-y-auto bg-gradient-to-b from-slate-50 to-white">
                            <div id="post-exam-chat" class="p-6 space-y-4">
                                <!-- Los mensajes aparecerán aquí -->
                            </div>
                        </div>
                        
                        <!-- Área de acciones post-examen -->
                        <div class="border-t border-slate-200 bg-slate-50 p-4">
                            <div id="post-exam-options" class="space-y-2">
                                <!-- Las opciones aparecerán aquí -->
                            </div>
                            
                            <div class="flex justify-between items-center mt-4 pt-4 border-t border-slate-300">
                                <button onclick="window.location.hash = '#inicio'" 
                                        class="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors flex items-center">
                                    <span class="mr-1">←</span> Volver a Cursos
                                </button>
                                <button onclick="window.location.hash = '#temas'" 
                                        class="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center">
                                    <span class="mr-2">📚</span> Ver Plan de Estudio
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Inicializar conversación post-examen
            initPostExamChat(tutorProfile, subject, failedTopics);
        }
    }
    
    // Función para inicializar chat post-examen
    function initPostExamChat(tutorProfile, subject, failedTopics) {
        const chatContainer = document.getElementById('post-exam-chat');
        let conversationStep = 0;
        
        // Mensajes secuenciales del tutor tras el examen
        const conversation = [
            {
                text: `¡Hola de nuevo! He revisado cuidadosamente tu examen de ${subject.name} y tengo algunos insights importantes para compartir contigo.`,
                delay: 1000
            },
            {
                text: failedTopics.length > 0 ? 
                    `He identificado ${failedTopics.length} área${failedTopics.length > 1 ? 's' : ''} donde podemos trabajar juntos para fortalecer tu comprensión. ¡No te preocupes, es completamente normal y es exactamente para lo que estoy aquí!` :
                    `¡Felicitaciones! Tu desempeño ha sido excelente en todas las áreas evaluadas. Aún así, siempre hay oportunidades para profundizar y expandir tu conocimiento.`,
                delay: 3000
            }
        ];
        
        if (failedTopics.length > 0) {
            conversation.push({
                text: `Los temas que repasaremos son: ${failedTopics.map(t => `"${t.topicName}"`).join(', ')}. Cada uno representa una oportunidad de crecimiento específica.`,
                delay: 2000
            });
        }
        
        conversation.push({
            text: `Mi enfoque es ${tutorProfile.approach.toLowerCase()}. ¿Te gustaría que comencemos con una sesión de tutoría personalizada, o prefieres revisar primero tu plan de estudio completo?`,
            delay: 2500,
            showOptions: true
        });
        
        // Mostrar mensajes secuencialmente
        function showNextMessage() {
            if (conversationStep < conversation.length) {
                const message = conversation[conversationStep];
                
                setTimeout(() => {
                    addPostExamMessage(message.text, tutorProfile);
                    
                    if (message.showOptions) {
                        setTimeout(() => {
                            showPostExamOptions(subject, failedTopics);
                        }, 2000);
                    } else {
                        conversationStep++;
                        showNextMessage();
                    }
                }, message.delay);
            }
        }
        
        // Iniciar conversación
        showNextMessage();
    }
    
    // Función para agregar mensajes específicos del chat post-examen
    function addPostExamMessage(text, tutorProfile) {
        const chatContainer = document.getElementById('post-exam-chat');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'flex items-start space-x-3 animate-fade-in';
        
        messageDiv.innerHTML = `
            <div class="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-lg flex-shrink-0">
                ${tutorProfile.avatar}
            </div>
            <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 max-w-4xl shadow-sm">
                <div class="flex items-center mb-2">
                    <span class="font-semibold text-slate-800">${tutorProfile.name}</span>
                    <span class="ml-2 text-xs text-slate-500">Tutor IA</span>
                    <span class="ml-2 text-xs text-slate-400">${new Date().toLocaleTimeString('es', {hour: '2-digit', minute: '2-digit'})}</span>
                </div>
                <div class="message-content text-slate-700 leading-relaxed">
                    <div class="typing-indicator flex items-center space-x-1 text-slate-400">
                        <span>Analizando resultados</span>
                        <div class="flex space-x-1">
                            <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></div>
                            <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                            <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        chatContainer.appendChild(messageDiv);
        const messageContent = messageDiv.querySelector('.message-content');
        
        // Simular pensamiento del tutor
        setTimeout(() => {
            typeWriter(messageContent, text, () => {
                messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 25);
        }, Math.random() * 800 + 400);
    }
    
    // Función para mostrar opciones post-examen
    function showPostExamOptions(subject, failedTopics) {
        const optionsContainer = document.getElementById('post-exam-options');
        
        if (failedTopics.length > 0) {
            const tutorBtn = document.createElement('button');
            tutorBtn.className = 'w-full text-left p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl hover:from-blue-100 hover:to-indigo-100 hover:border-blue-300 transition-all duration-300 hover:scale-[1.02] animate-fade-in';
            tutorBtn.innerHTML = `
                <div class="flex items-center">
                    <span class="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">🎓</span>
                    <div>
                        <div class="text-slate-800 font-semibold">Comenzar Tutoría Personalizada</div>
                        <div class="text-sm text-slate-600">Trabajemos juntos en los ${failedTopics.length} tema${failedTopics.length > 1 ? 's' : ''} identificado${failedTopics.length > 1 ? 's' : ''}</div>
                    </div>
                </div>
            `;
            tutorBtn.onclick = () => {
                // Aquí conectamos con el sistema de tutoría existente
                startTutoring(subject.id);
            };
            optionsContainer.appendChild(tutorBtn);
        }
        
        const profileBtn = document.createElement('button');
        profileBtn.className = 'w-full text-left p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl hover:from-purple-100 hover:to-pink-100 hover:border-purple-300 transition-all duration-300 hover:scale-[1.02] animate-fade-in';
        profileBtn.style.animationDelay = '0.1s';
        profileBtn.innerHTML = `
            <div class="flex items-center">
                <span class="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">👤</span>
                <div>
                    <div class="text-slate-800 font-semibold">Ver Perfil Completo del Tutor</div>
                    <div class="text-sm text-slate-600">Conoce más sobre mi metodología y experiencia</div>
                </div>
            </div>
        `;
        profileBtn.onclick = () => {
            showTutorProfile(subject.id, failedTopics);
        };
        optionsContainer.appendChild(profileBtn);
    }
    
    // Función para mostrar el perfil del tutor asignado
    function showTutorProfile(subjectId, failedTopics) {
        const subject = appData.subjects.find(s => s.id === subjectId);
        const tutorProfile = appData.tutorProfiles[subjectId];
        
        if (!tutorProfile || !subject) return;
        
        if (pageTitle) pageTitle.textContent = `Tu Tutor de ${subject.name}`;
        
        if (mainContent) {
            mainContent.innerHTML = `
                <div class="max-w-4xl mx-auto">
                    <!-- Header del perfil del tutor -->
                    <div class="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 overflow-hidden animate-fade-in">
                        <!-- Banner superior -->
                        <div class="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8 text-white relative overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                            <div class="relative z-10 text-center">
                                <div class="w-32 h-32 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-6xl border-4 border-white/30 animate-pulse">
                                    ${tutorProfile.avatar}
                                </div>
                                <h1 class="text-4xl font-bold mb-2">${tutorProfile.name}</h1>
                                <p class="text-xl text-white/90 mb-2">${tutorProfile.title}</p>
                                <div class="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm font-semibold">
                                    <span class="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                                    Tu Tutor Personal de ${subject.name}
                                </div>
                            </div>
                        </div>
                        
                        <!-- Contenido del perfil -->
                        <div class="p-8">
                            <!-- Información básica -->
                            <div class="grid md:grid-cols-2 gap-8 mb-8">
                                <div>
                                    <h3 class="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                        <span class="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mr-3">🎯</span>
                                        Especialidad
                                    </h3>
                                    <p class="text-slate-600 text-lg">${tutorProfile.specialty}</p>
                                </div>
                                <div>
                                    <h3 class="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                        <span class="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mr-3">⏱️</span>
                                        Experiencia
                                    </h3>
                                    <p class="text-slate-600 text-lg">${tutorProfile.experience}</p>
                                </div>
                            </div>
                            
                            <!-- Biografía -->
                            <div class="mb-8">
                                <h3 class="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                    <span class="w-8 h-8 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mr-3">📚</span>
                                    Acerca de tu tutor
                                </h3>
                                <p class="text-slate-600 text-lg leading-relaxed">${tutorProfile.bio}</p>
                            </div>
                            
                            <!-- Metodología -->
                            <div class="mb-8">
                                <h3 class="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                    <span class="w-8 h-8 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mr-3">🔬</span>
                                    Metodología de enseñanza
                                </h3>
                                <p class="text-slate-600 text-lg">${tutorProfile.approach}</p>
                            </div>
                            
                            <!-- Logros -->
                            <div class="mb-8">
                                <h3 class="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                    <span class="w-8 h-8 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600 mr-3">🏆</span>
                                    Logros destacados
                                </h3>
                                <div class="grid gap-2">
                                    ${tutorProfile.achievements.map(achievement => `
                                        <div class="flex items-center p-3 bg-slate-50 rounded-xl">
                                            <span class="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                            <span class="text-slate-700">${achievement}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <!-- Personalidad -->
                            <div class="mb-8">
                                <h3 class="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                    <span class="w-8 h-8 bg-pink-100 rounded-xl flex items-center justify-center text-pink-600 mr-3">💫</span>
                                    Personalidad
                                </h3>
                                <div class="flex flex-wrap gap-2">
                                    ${tutorProfile.personality.split(', ').map(trait => `
                                        <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">${trait}</span>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <!-- Cita inspiracional -->
                            <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border-l-4 border-blue-400 mb-8">
                                <h3 class="text-lg font-bold text-slate-800 mb-3">Mensaje de tu tutor:</h3>
                                <p class="text-slate-600 text-lg italic leading-relaxed">"${tutorProfile.quote}"</p>
                            </div>
                            
                            <!-- Temas a repasar -->
                            <div class="mb-8">
                                <h3 class="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                    <span class="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mr-3">📝</span>
                                    Temas que repasaremos juntos
                                </h3>
                                <div class="grid gap-3">
                                    ${failedTopics.map((topic, index) => `
                                        <div class="p-4 bg-slate-50 rounded-xl border-l-4 border-orange-400 animate-fade-in" style="animation-delay: ${index * 0.1}s">
                                            <h4 class="font-semibold text-slate-800">${topic.topicName}</h4>
                                            <p class="text-sm text-slate-600">Necesita refuerzo - Tu tutor te ayudará a dominarlo</p>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <!-- Botones de acción -->
                            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                                <button onclick="startTutoringSession('${subjectId}')" 
                                        class="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-lg rounded-2xl hover:from-blue-600 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                    <span class="mr-2">🎓</span> Comenzar Tutoría
                                </button>
                                <button onclick="window.location.hash = '#temas'" 
                                        class="px-8 py-4 bg-gradient-to-r from-slate-500 to-slate-600 text-white font-bold text-lg rounded-2xl hover:from-slate-600 hover:to-slate-700 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                    <span class="mr-2">📚</span> Ver Todos los Temas
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    // Función para iniciar sesión de tutoría desde el perfil
    window.startTutoringSession = function(subjectId) {
        const subject = appData.subjects.find(s => s.id === subjectId);
        if (subject && subject.topics.length > 0) {
            startTutoring(subjectId);
        } else {
            alert('No hay lecciones disponibles para esta materia.');
        }
    };
    
    // Función para renderizar sesión de tutoría específica
    function renderTutorSession(subject, lessonData) {
        if (pageTitle) pageTitle.textContent = `${subject.name} - Tutoría IA`;
        
        const tutorProfile = appData.tutorProfiles[subject.id];
        
        mainContent.innerHTML = `
            <div class="max-w-5xl mx-auto">
                <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden animate-fade-in">
                    <!-- Header del tutor estilo chat LLM -->
                    <div class="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 p-4 text-white border-b border-slate-600">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center">
                                <div class="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-xl mr-4 border-2 border-white/20">
                                    ${tutorProfile ? tutorProfile.avatar : subject.icon}
                                </div>
                                <div>
                                    <h1 class="text-xl font-bold flex items-center">
                                        ${tutorProfile ? tutorProfile.name : lessonData.name}
                                        <span class="ml-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                    </h1>
                                    <p class="text-slate-300 text-sm">${tutorProfile ? tutorProfile.title : `Tutor IA de ${subject.name}`}</p>
                                </div>
                            </div>
                            <div class="text-right">
                                <span class="text-xs text-slate-400">🤖 Tutor IA</span>
                                <div class="text-xs text-green-400">● En línea</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Área de chat estilo LLM -->
                    <div class="min-h-[500px] max-h-[600px] overflow-y-auto bg-gradient-to-b from-slate-50 to-white">
                        <!-- Contenedor de mensajes -->
                        <div id="chat-container" class="p-6 space-y-4">
                            <!-- Mensaje de bienvenida -->
                            <div class="flex items-start space-x-3 animate-fade-in">
                                <div class="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                                    ${tutorProfile ? tutorProfile.avatar : '🤖'}
                                </div>
                                <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 max-w-4xl shadow-sm">
                                    <div class="flex items-center mb-2">
                                        <span class="font-semibold text-slate-800 text-sm">${tutorProfile ? tutorProfile.name : lessonData.name}</span>
                                        <span class="ml-2 text-xs text-slate-500">Tutor IA</span>
                                    </div>
                                    <div id="welcome-message" class="text-slate-700 leading-relaxed">
                                        <div class="typing-indicator flex items-center space-x-1 text-slate-400">
                                            <span>Escribiendo</span>
                                            <div class="flex space-x-1">
                                                <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></div>
                                                <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                                                <div class="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Aquí aparecerán los mensajes del tutor -->
                            <div id="tutor-messages"></div>
                        </div>
                    </div>
                    
                    <!-- Área de opciones/respuestas -->
                    <div class="border-t border-slate-200 bg-slate-50 p-4">
                        <div id="tutor-options" class="space-y-2"></div>
                        
                        <!-- Controles de navegación -->
                        <div class="flex justify-between items-center mt-4 pt-4 border-t border-slate-300">
                            <button onclick="window.location.hash = '#inicio'" 
                                    class="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors flex items-center">
                                <span class="mr-1">←</span> Volver a Cursos
                            </button>
                            <button onclick="startExam('${subject.id}')" 
                                    class="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center">
                                <span class="mr-2">📝</span> Ir al Examen
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
            
        // Inicializar el nuevo chat interactivo del tutor
        setTimeout(() => {
            if (window.chatTutor) {
                // Usar el nuevo sistema interactivo
                window.chatTutor.renderChatInterface(subject, lessonData, tutorProfile);
                window.chatTutor.initializeInteractiveChat(subject, tutorProfile, lessonData);
            } else {
                // Fallback al sistema anterior
                messageIndex = 0;
                const welcomeText = tutorProfile ?
                    `¡Hola! Soy ${tutorProfile.name}, tu tutor personal de ${subject.name}. ${tutorProfile.quote}` :
                    `¡Bienvenido a la tutoría de ${subject.name}! Estoy aquí para ayudarte a comprender los conceptos clave antes del examen.`;

                addTutorMessage(welcomeText, true);

                setTimeout(() => {
                    displayTutorNode(subject.id, 'start', lessonData);
                }, 3000);
            }
        }, 500);
    }
    
    // Función para tutoría genérica cuando no hay lección específica
    function renderGenericTutoring(subject) {
        if (pageTitle) pageTitle.textContent = `${subject.name} - Tutoría`;
        
        const topicsHtml = subject.topics.map(topic => `
            <div class="bg-white p-4 rounded-xl border border-slate-200 hover:shadow-md transition-all">
                <h4 class="font-semibold text-slate-800 mb-2">${topic}</h4>
                <p class="text-sm text-slate-600">Tema incluido en el examen de ${subject.name}</p>
            </div>
        `).join('');
        
        mainContent.innerHTML = `
            <div class="max-w-4xl mx-auto">
                <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
                    <!-- Header del tutor -->
                    <div class="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
                        <div class="flex items-center">
                            <div class="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center text-2xl mr-4">
                                ${subject.icon}
                            </div>
                            <div>
                                <h1 class="text-2xl font-bold">Guía de Estudio - ${subject.name}</h1>
                                <p class="text-blue-100">Repaso de conceptos clave</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Contenido de la tutoría -->
                    <div class="p-8">
                        <div class="bg-slate-50 rounded-2xl p-6 mb-6">
                            <h3 class="text-xl font-bold text-slate-800 mb-4">📚 Temas que aparecerán en el examen:</h3>
                            <div class="grid gap-3 mb-6">
                                ${topicsHtml}
                            </div>
                            
                            <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-xl">
                                <h4 class="font-semibold text-blue-800 mb-2">💡 Consejos para el examen:</h4>
                                <ul class="text-blue-700 space-y-1 text-sm">
                                    <li>• Lee cada pregunta cuidadosamente antes de responder</li>
                                    <li>• Si no estás seguro, toma tu tiempo para pensar</li>
                                    <li>• Recuerda los conceptos básicos de cada tema</li>
                                    <li>• No te preocupes si no sabes alguna respuesta, es parte del aprendizaje</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="flex justify-between items-center">
                            <button onclick="window.location.hash = '#inicio'" 
                                    class="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors">
                                ← Volver a Cursos
                            </button>
                            <button onclick="startExam('${subject.id}')" 
                                    class="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105">
                                <span class="mr-2">📝</span> Comenzar Examen
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
    }
    
    // Función para mostrar nodos del tutor interactivo
    function displayTutorNode(subjectId, nodeKey, lessonData) {
        const node = lessonData.nodes[nodeKey];
        if (!node) return;
        
        const tutorTextEl = document.getElementById('tutor-text');
        const tutorOptionsEl = document.getElementById('tutor-options');
        
        if (tutorTextEl) {
            tutorTextEl.textContent = node.text;
        }
        
        if (tutorOptionsEl) {
            tutorOptionsEl.innerHTML = '';
            
            if (node.options) {
                node.options.forEach(option => {
                    const button = document.createElement('button');
                    button.className = 'w-full text-left p-4 bg-white border border-slate-200 rounded-xl hover:bg-blue-50 hover:border-blue-300 transition-all text-slate-700';
                    button.textContent = option.text;
                    button.onclick = () => displayTutorNode(subjectId, option.next, lessonData);
                    tutorOptionsEl.appendChild(button);
                });
            } else {
                // Nodo final - mostrar botón para ir al examen
                const finishButton = document.createElement('button');
                finishButton.className = 'w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all';
                finishButton.innerHTML = '<span class="mr-2">✅</span> Tutoría Completada - Ir al Examen';
                finishButton.onclick = () => startExam(subjectId);
                tutorOptionsEl.appendChild(finishButton);
            }
        }
    }

    // --- 9. HELPERS Y EVENTOS --- //
    
    // Función helper para actualizar elementos de forma segura
    function safeUpdateElement(element, property, value) {
        if (element && element[property] !== undefined) {
            element[property] = value;
        }
    }
    
    function updateActiveLink(hash) {
        document.querySelectorAll('.sidebar-link').forEach(link => {
            const linkPath = link.getAttribute('href').split('/')[0];
            link.classList.toggle('active', linkPath === hash);
        });
    }

    function handleLogout() {
        localStorage.removeItem('tutorAppSession');
        window.location.href = 'login.html';
    }

    // --- 10. INICIALIZACIÓN --- //
    // Validar elementos antes de usarlos
    safeUpdateElement(userInfoName, 'textContent', currentUser.name);
    safeUpdateElement(userInfoEmail, 'textContent', currentUser.email);
    
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    
    window.addEventListener('hashchange', router);
    router(); // Cargar la ruta inicial
});
