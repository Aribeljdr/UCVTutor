/**
 * TutorChat - Componente modular para el chat del tutor
 * Maneja el flujo: Preguntas → Selección usuario → Respuesta tutor
 */
class TutorChat {
    constructor(options = {}) {
        this.container = options.container || document.getElementById('tutor-chat-container');
        this.lessonData = null;
        this.currentNode = 'start';
        this.tutorProfile = null;
        this.messageHistory = [];
        this.onComplete = options.onComplete || (() => {});

        this.init();
    }

    init() {
        if (!this.container) {
            console.error('TutorChat: Container not found');
            return;
        }
        this.render();
    }

    /**
     * Inicializar chat con una lección específica
     */
    startLesson(lessonData, tutorProfile) {
        this.lessonData = lessonData;
        this.tutorProfile = tutorProfile;
        this.currentNode = 'start';
        this.messageHistory = [];

        this.render();
        this.showTutorMessage();
    }

    /**
     * Renderizar la estructura del chat
     */
    render() {
        this.container.innerHTML = `
            <div class="tutor-chat-wrapper bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
                <!-- Header del tutor -->
                <div class="tutor-header bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 p-4 text-white">
                    <div class="flex items-center">
                        <div class="tutor-avatar w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-xl mr-4">
                            ${this.tutorProfile?.avatar || '🤖'}
                        </div>
                        <div>
                            <h3 class="text-xl font-bold">${this.tutorProfile?.name || 'Tutor IA'}</h3>
                            <p class="text-slate-300 text-sm">${this.tutorProfile?.title || 'Tutor Interactivo'}</p>
                        </div>
                        <div class="ml-auto">
                            <span class="text-xs text-green-400 flex items-center">
                                <span class="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
                                En línea
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Área de mensajes -->
                <div class="messages-area min-h-[400px] max-h-[500px] overflow-y-auto bg-gradient-to-b from-slate-50 to-white p-6">
                    <div id="messages-container" class="space-y-4">
                        <!-- Los mensajes aparecerán aquí -->
                    </div>
                </div>

                <!-- Área de opciones -->
                <div class="options-area border-t border-slate-200 bg-slate-50 p-4">
                    <div id="options-container" class="space-y-3">
                        <!-- Las opciones aparecerán aquí -->
                    </div>

                    <!-- Progreso de la lección -->
                    <div class="lesson-progress mt-4 p-3 bg-white rounded-xl border border-slate-200">
                        <div class="flex items-center justify-between text-xs text-slate-600 mb-2">
                            <span>Progreso de la lección</span>
                            <span id="progress-text">0%</span>
                        </div>
                        <div class="w-full bg-slate-200 rounded-full h-2">
                            <div id="progress-bar" class="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500" style="width: 0%"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Mostrar mensaje del tutor
     */
    showTutorMessage() {
        if (!this.lessonData || !this.currentNode) return;

        const node = this.lessonData.nodes[this.currentNode];
        if (!node) return;

        const messagesContainer = document.getElementById('messages-container');

        // Crear mensaje del tutor
        const messageEl = document.createElement('div');
        messageEl.className = 'tutor-message flex items-start space-x-3 animate-fade-in';
        messageEl.innerHTML = `
            <div class="tutor-avatar w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                ${this.tutorProfile?.avatar || '🤖'}
            </div>
            <div class="message-bubble bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 max-w-4xl shadow-sm">
                <div class="message-header flex items-center mb-2">
                    <span class="font-semibold text-slate-800 text-sm">${this.tutorProfile?.name || 'Tutor'}</span>
                    <span class="ml-2 text-xs text-slate-500">Tutor IA</span>
                    <span class="ml-2 text-xs text-slate-400">${new Date().toLocaleTimeString('es', {hour: '2-digit', minute: '2-digit'})}</span>
                </div>
                <div class="message-content text-slate-700 leading-relaxed">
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
        `;

        messagesContainer.appendChild(messageEl);

        // Efecto typewriter
        setTimeout(() => {
            this.typeWriter(messageEl.querySelector('.message-content'), node.text, () => {
                this.showOptions(node.options);
                this.scrollToBottom();
            });
        }, 1000);

        this.messageHistory.push({
            type: 'tutor',
            text: node.text,
            timestamp: new Date()
        });
    }

    /**
     * Mostrar opciones de respuesta
     */
    showOptions(options) {
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';

        if (!options || options.length === 0) {
            // Lección completada
            this.showCompletionButton();
            return;
        }

        options.forEach((option, index) => {
            const optionEl = document.createElement('button');
            optionEl.className = `option-button w-full text-left p-4 bg-gradient-to-r from-slate-50 to-slate-100
                                 border border-slate-200 rounded-xl hover:shadow-md hover:scale-[1.02]
                                 transition-all duration-300 animate-fade-in text-slate-700 hover:text-slate-800`;
            optionEl.style.animationDelay = `${index * 0.1}s`;

            optionEl.innerHTML = `
                <div class="flex items-center">
                    <span class="option-icon w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">
                        ${index + 1}
                    </span>
                    <div class="flex-1">
                        <div class="font-medium">${option.text}</div>
                    </div>
                    <div class="ml-2 text-slate-400">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </div>
                </div>
            `;

            optionEl.onclick = () => this.selectOption(option);
            optionsContainer.appendChild(optionEl);
        });
    }

    /**
     * Manejar selección de opción
     */
    selectOption(option) {
        // Mostrar mensaje del usuario
        this.showUserMessage(option.text);

        // Deshabilitar opciones
        const optionButtons = document.querySelectorAll('.option-button');
        optionButtons.forEach(btn => {
            btn.disabled = true;
            btn.classList.add('opacity-50', 'cursor-not-allowed');
        });

        // Avanzar al siguiente nodo
        setTimeout(() => {
            this.currentNode = option.next;
            this.showTutorMessage();
            this.updateProgress();
        }, 1000);

        this.messageHistory.push({
            type: 'user',
            text: option.text,
            timestamp: new Date()
        });
    }

    /**
     * Mostrar mensaje del usuario
     */
    showUserMessage(text) {
        const messagesContainer = document.getElementById('messages-container');

        const messageEl = document.createElement('div');
        messageEl.className = 'user-message flex items-start space-x-3 justify-end animate-fade-in';
        messageEl.innerHTML = `
            <div class="message-bubble bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl rounded-tr-sm p-4 max-w-3xl shadow-sm">
                <div class="message-header flex items-center justify-end mb-1">
                    <span class="text-xs text-blue-100 mr-2">${new Date().toLocaleTimeString('es', {hour: '2-digit', minute: '2-digit'})}</span>
                    <span class="text-xs text-blue-100">Tú</span>
                </div>
                <div class="message-content text-white leading-relaxed">${text}</div>
            </div>
            <div class="user-avatar w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-sm flex-shrink-0 text-white font-bold">
                👤
            </div>
        `;

        messagesContainer.appendChild(messageEl);
        this.scrollToBottom();
    }

    /**
     * Botón de completar lección
     */
    showCompletionButton() {
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = `
            <button onclick="this.onComplete()"
                    class="completion-button w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white
                           font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105
                           flex items-center justify-center">
                <span class="mr-2">✅</span>
                ¡Lección Completada! - Ir al Examen
            </button>
        `;

        const button = optionsContainer.querySelector('.completion-button');
        button.onclick = () => this.onComplete();

        this.updateProgress(100);
    }

    /**
     * Efecto typewriter
     */
    typeWriter(element, text, callback, speed = 30) {
        let i = 0;
        element.innerHTML = '';

        const type = () => {
            if (i < text.length) {
                const char = text.charAt(i);
                element.innerHTML += char;
                i++;

                let delay = speed;
                if (char === '.' || char === ',' || char === '!' || char === '?') {
                    delay = speed * 3;
                } else if (char === ' ') {
                    delay = speed * 0.5;
                }

                setTimeout(type, delay);
            } else if (callback) {
                setTimeout(callback, 500);
            }
        };
        type();
    }

    /**
     * Scroll al final del chat
     */
    scrollToBottom() {
        const messagesArea = this.container.querySelector('.messages-area');
        if (messagesArea) {
            messagesArea.scrollTop = messagesArea.scrollHeight;
        }
    }

    /**
     * Actualizar progreso
     */
    updateProgress(percentage = null) {
        if (!this.lessonData) return;

        const totalNodes = Object.keys(this.lessonData.nodes).length;
        const completedNodes = this.messageHistory.filter(m => m.type === 'tutor').length;

        const progress = percentage || Math.min((completedNodes / totalNodes) * 100, 100);

        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');

        if (progressBar) progressBar.style.width = `${progress}%`;
        if (progressText) progressText.textContent = `${Math.round(progress)}%`;
    }

    /**
     * Limpiar chat
     */
    clear() {
        this.messageHistory = [];
        this.currentNode = 'start';
        this.render();
    }

    /**
     * Destruir componente
     */
    destroy() {
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
}

// Exportar para uso global
window.TutorChat = TutorChat;

// Exportar para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TutorChat;
}