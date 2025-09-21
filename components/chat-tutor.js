// Sistema de Chat del Tutor con efecto typewriter
class ChatTutor {
    constructor() {
        this.typeWriterTimeout = null;
        this.messageIndex = 0;
    }

    // Efecto typewriter mejorado
    typeWriter(element, text, callback, speed = 30) {
        clearTimeout(this.typeWriterTimeout);
        let i = 0;
        element.innerHTML = '';
        
        const type = () => {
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
                
                this.typeWriterTimeout = setTimeout(type, delay);
            } else if (callback) {
                setTimeout(callback, 500);
            }
        };
        type();
    }

    // Agregar mensaje del tutor con efecto typewriter
    addTutorMessage(text, isFirst = false, tutorProfile = {}, options = null) {
        this.messageIndex++;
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
                    ${options ? '<div class="message-options mt-3"></div>' : ''}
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
                welcomeMessage.innerHTML = '';
            }
            this.typeWriter(targetElement, text, () => {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                // Mostrar opciones después del texto si las hay
                if (options) {
                    setTimeout(() => {
                        this.showInteractiveOptions(targetElement.parentElement.querySelector('.message-options'), options);
                    }, 500);
                }
            });
        }, isFirst ? 1000 : Math.random() * 1000 + 500);
    }

    // Agregar mensaje del usuario
    addUserMessage(text) {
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

    // Mostrar opciones interactivas dinámicas
    showInteractiveOptions(container, options) {
        if (!container || !options) return;

        container.innerHTML = '';

        options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = `w-full text-left p-3 my-2 bg-gradient-to-r ${option.style || 'from-slate-50 to-slate-100'}
                               border border-slate-200 rounded-xl hover:shadow-md hover:scale-[1.02]
                               transition-all duration-300 animate-fade-in text-slate-700 hover:text-slate-800`;
            button.style.animationDelay = `${index * 0.1}s`;

            button.innerHTML = `
                <div class="flex items-center">
                    <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">
                        ${option.icon || (index + 1)}
                    </span>
                    <div class="flex-1">
                        <div class="font-medium">${option.text}</div>
                        ${option.description ? `<div class="text-xs text-slate-500 mt-1">${option.description}</div>` : ''}
                    </div>
                </div>
            `;

            button.onclick = () => {
                this.handleOptionSelection(option, container);
            };

            container.appendChild(button);
        });
    }

    // Manejar selección de opciones con respuestas inteligentes
    handleOptionSelection(option, container) {
        // Agregar mensaje del usuario mostrando su selección
        this.addUserMessage(option.text);

        // Deshabilitar todas las opciones
        Array.from(container.children).forEach(btn => {
            btn.disabled = true;
            btn.classList.add('opacity-50', 'cursor-not-allowed');
        });

        // Responder según el tipo de opción
        setTimeout(() => {
            if (option.response) {
                // Respuesta personalizada
                this.addTutorMessage(option.response.text, false, option.tutorProfile || {}, option.response.nextOptions);
            } else if (option.action) {
                // Ejecutar acción específica
                this.executeAction(option.action, option.params);
            } else {
                // Respuesta inteligente basada en el contexto
                this.generateIntelligentResponse(option);
            }
        }, 800);
    }

    // Generar respuestas inteligentes basadas en el contexto
    generateIntelligentResponse(option) {
        const responses = {
            'continue_lesson': {
                text: "¡Perfecto! Continuemos con el siguiente tema. Basándome en tu progreso, creo que estás listo para conceptos más avanzados.",
                nextOptions: [
                    { text: "Ver explicación detallada", icon: "📖", style: "from-blue-50 to-blue-100" },
                    { text: "Ejemplos prácticos", icon: "💡", style: "from-yellow-50 to-yellow-100" },
                    { text: "Ejercicios interactivos", icon: "🎯", style: "from-green-50 to-green-100" }
                ]
            },
            'ask_question': {
                text: "¡Excelente pregunta! Como tutor, me encanta cuando muestras curiosidad. Permíteme explicarte esto de manera clara y concisa.",
                nextOptions: [
                    { text: "Entendido, continúa", icon: "✅", style: "from-green-50 to-green-100" },
                    { text: "Necesito más ejemplos", icon: "🔍", style: "from-blue-50 to-blue-100" },
                    { text: "¿Hay alguna fórmula?", icon: "📐", style: "from-purple-50 to-purple-100" }
                ]
            },
            'review_topic': {
                text: "Muy bien, vamos a repasar este tema paso a paso. Me aseguraré de que comprendas cada concepto antes de avanzar.",
                nextOptions: [
                    { text: "Comenzar desde lo básico", icon: "🏗️", style: "from-orange-50 to-orange-100" },
                    { text: "Ir directo a los ejemplos", icon: "⚡", style: "from-yellow-50 to-yellow-100" },
                    { text: "Mostrar relación con otros temas", icon: "🔗", style: "from-purple-50 to-purple-100" }
                ]
            },
            'test_knowledge': {
                text: "¡Perfecto! Vamos a poner a prueba lo que has aprendido. Te haré algunas preguntas para evaluar tu comprensión.",
                nextOptions: [
                    { text: "Preguntas de opción múltiple", icon: "✨", style: "from-blue-50 to-blue-100" },
                    { text: "Ejercicios prácticos", icon: "🛠️", style: "from-green-50 to-green-100" },
                    { text: "Casos de estudio", icon: "📊", style: "from-indigo-50 to-indigo-100" }
                ]
            }
        };

        const responseKey = option.type || 'continue_lesson';
        const response = responses[responseKey] || responses['continue_lesson'];

        this.addTutorMessage(response.text, false, {}, response.nextOptions);
    }

    // Ejecutar acciones específicas
    executeAction(action, params = {}) {
        switch (action) {
            case 'start_exam':
                this.addTutorMessage(
                    "¡Excelente! Has completado la tutoría. Ahora estás listo para el examen. ¡Confío en que lo harás muy bien!",
                    false,
                    {},
                    [{
                        text: "Ir al Examen",
                        icon: "🎯",
                        style: "from-green-50 to-green-100",
                        action: "redirect",
                        params: { url: `#exam/${params.subjectId}` }
                    }]
                );
                break;
            case 'show_progress':
                this.showLearningProgress(params);
                break;
            case 'redirect':
                if (params.url) {
                    setTimeout(() => {
                        window.location.hash = params.url;
                    }, 1000);
                }
                break;
            default:
                this.addTutorMessage("Acción no reconocida. ¿En qué más puedo ayudarte?");
        }
    }

    // Mostrar progreso de aprendizaje
    showLearningProgress(params = {}) {
        const progress = params.progress || 75; // Ejemplo
        const topicsCompleted = params.completed || 8;
        const totalTopics = params.total || 12;

        this.addTutorMessage(
            `¡Excelente progreso! Has completado ${topicsCompleted} de ${totalTopics} temas (${progress}%). Estás avanzando muy bien en tu aprendizaje.`,
            false,
            {},
            [
                { text: "Ver temas pendientes", icon: "📋", style: "from-blue-50 to-blue-100" },
                { text: "Repasar temas completados", icon: "🔄", style: "from-green-50 to-green-100" },
                { text: "Continuar con el siguiente tema", icon: "▶️", style: "from-purple-50 to-purple-100" }
            ]
        );
    }

    // Renderizar interfaz de chat del tutor
    renderChatInterface(subject, lessonData, tutorProfile) {
        const pageTitle = document.getElementById('page-title');
        const mainContent = document.getElementById('main-dashboard-content');
        
        if (pageTitle) pageTitle.textContent = `${subject.name} - Tutoría IA`;
        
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
                                    <p class="text-slate-300 text-sm">${tutorProfile ? tutorProfile.title : \`Tutor IA de \${subject.name}\`}</p>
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

                        <!-- Barra de progreso del chat -->
                        <div class="mt-4 p-3 bg-white rounded-xl border border-slate-200">
                            <div class="flex items-center justify-between text-xs text-slate-600 mb-2">
                                <span>Progreso de la tutoría</span>
                                <span id="chat-progress-text">0%</span>
                            </div>
                            <div class="w-full bg-slate-200 rounded-full h-2">
                                <div id="chat-progress-bar" class="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500" style="width: 0%"></div>
                            </div>
                        </div>
                        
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
            </div>
        `;
    }

    // Inicializar chat con opciones dinámicas
    initializeInteractiveChat(subject, tutorProfile, lessonData) {
        // Configurar estado inicial
        this.currentSubject = subject;
        this.currentTutorProfile = tutorProfile;
        this.chatProgress = 0;
        this.totalSteps = 5; // Total de pasos estimados

        // Mostrar mensaje de bienvenida con opciones
        const welcomeMessage = tutorProfile ?
            `¡Hola! Soy ${tutorProfile.name}, tu tutor personal de ${subject.name}. ${tutorProfile.quote}` :
            `¡Bienvenido a la tutoría de ${subject.name}! Estoy aquí para ayudarte a comprender los conceptos clave.`;

        // Opciones iniciales
        const initialOptions = [
            {
                text: "Comenzar con conceptos básicos",
                icon: "🏗️",
                type: "continue_lesson",
                style: "from-blue-50 to-blue-100",
                description: "Empezar desde los fundamentos"
            },
            {
                text: "Ir directo a ejercicios",
                icon: "🎯",
                type: "test_knowledge",
                style: "from-green-50 to-green-100",
                description: "Practicar con ejemplos"
            },
            {
                text: "Repasar temas específicos",
                icon: "🔍",
                type: "review_topic",
                style: "from-yellow-50 to-yellow-100",
                description: "Reforzar conceptos débiles"
            },
            {
                text: "Ver mi progreso",
                icon: "📊",
                action: "show_progress",
                style: "from-purple-50 to-purple-100",
                description: "Revisar avances",
                params: { subjectId: subject.id }
            }
        ];

        setTimeout(() => {
            this.addTutorMessage(welcomeMessage, true, tutorProfile, initialOptions);
            this.updateProgress(1);
        }, 1000);
    }

    // Actualizar progreso del chat
    updateProgress(step) {
        this.chatProgress = Math.min((step / this.totalSteps) * 100, 100);

        const progressBar = document.getElementById('chat-progress-bar');
        const progressText = document.getElementById('chat-progress-text');

        if (progressBar) {
            progressBar.style.width = `${this.chatProgress}%`;
        }

        if (progressText) {
            progressText.textContent = `${Math.round(this.chatProgress)}%`;
        }
    }

    // Agregar ejemplo de conversación inteligente
    startSmartConversation(topic) {
        const conversations = {
            'mathematics': [
                {
                    text: "Las matemáticas están en todas partes. ¿Sabías que cuando pagas con tarjeta, se usan algoritmos matemáticos para proteger tu información?",
                    options: [
                        { text: "Cuéntame más sobre eso", type: "continue_lesson", icon: "🔐" },
                        { text: "¿Qué otros ejemplos hay?", type: "ask_question", icon: "🤔" },
                        { text: "Prefiero ver fórmulas", type: "review_topic", icon: "📐" }
                    ]
                }
            ],
            'physics': [
                {
                    text: "La física explica desde por qué tu café se enfría hasta cómo funcionan los smartphones. ¡Es fascinante!",
                    options: [
                        { text: "Explícame sobre el café", type: "continue_lesson", icon: "☕" },
                        { text: "¿Cómo funciona un smartphone?", type: "ask_question", icon: "📱" },
                        { text: "Ver leyes físicas", type: "review_topic", icon: "⚖️" }
                    ]
                }
            ],
            'programming': [
                {
                    text: "Programar es como hablar con la computadora en un idioma que ambos entendemos. ¡Empecemos!",
                    options: [
                        { text: "¿Qué lenguaje es mejor?", type: "ask_question", icon: "💻" },
                        { text: "Quiero escribir código", type: "test_knowledge", icon: "🛠️" },
                        { text: "Ver ejemplos básicos", type: "continue_lesson", icon: "👶" }
                    ]
                }
            ]
        };

        const conversation = conversations[topic] || conversations['mathematics'];
        const message = conversation[0];

        this.addTutorMessage(message.text, false, this.currentTutorProfile, message.options);
        this.updateProgress(this.chatProgress + 20);
    }

    // Limpiar timeouts al destruir
    destroy() {
        if (this.typeWriterTimeout) {
            clearTimeout(this.typeWriterTimeout);
        }
    }
}

// Instancia global del chat tutor
window.chatTutor = new ChatTutor();

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChatTutor;
}