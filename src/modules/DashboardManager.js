/**
 * DashboardManager - Módulo principal para gestionar el dashboard
 */
class DashboardManager {
    constructor() {
        this.currentView = 'inicio';
        this.tutorChat = null;
        this.lessonManager = null;
        this.currentUser = null;

        this.init();
    }

    async init() {
        // Esperar a que LessonManager esté listo
        if (window.lessonManager) {
            this.lessonManager = window.lessonManager;
            await this.waitForManagerReady();
        }

        this.setupEventListeners();
        this.handleHashChange();
    }

    async waitForManagerReady() {
        while (!this.lessonManager.isReady()) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    setupEventListeners() {
        // Escuchar cambios en el hash de la URL
        window.addEventListener('hashchange', () => this.handleHashChange());

        // Event delegation para enlaces del sidebar
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-route]')) {
                e.preventDefault();
                const route = e.target.getAttribute('data-route');
                this.navigateTo(route);
            }
        });

        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }
    }

    handleHashChange() {
        const hash = window.location.hash.slice(1); // Remover #
        this.routeHandler(hash);
    }

    routeHandler(route) {
        const [view, ...params] = route.split('/');

        // Verificar si el usuario necesita hacer la evaluación inicial
        if (!this.hasCompletedAssessment() && view !== 'evaluacion' && view !== '') {
            this.navigateTo('evaluacion');
            return;
        }

        // Actualizar sidebar activo
        this.updateActiveSidebar(view);

        switch (view) {
            case '':
            case 'inicio':
                // Si no ha completado evaluación, mostrar evaluación
                if (!this.hasCompletedAssessment()) {
                    this.showAssessment();
                } else {
                    this.showInicio();
                }
                break;
            case 'evaluacion':
                this.showAssessment();
                break;
            case 'tutor':
                if (params.length > 0) {
                    const topicName = decodeURIComponent(params[0]);
                    this.showTutor(topicName);
                }
                break;
            case 'perfil':
                this.showPerfil();
                break;
            case 'temas':
                this.showTemas();
                break;
            case 'exam':
                if (params.length > 0) {
                    this.showExam(params[0]);
                }
                break;
            default:
                this.show404();
        }
    }

    updateActiveSidebar(view) {
        // Remover clase activa de todos los enlaces
        document.querySelectorAll('.sidebar-link').forEach(link => {
            link.classList.remove('active');
        });

        // Agregar clase activa al enlace correspondiente
        const activeLink = document.querySelector(`[href="#${view}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    /**
     * Verificar si el usuario ha completado la evaluación inicial
     */
    hasCompletedAssessment() {
        return localStorage.getItem('hasCompletedAssessment') === 'true';
    }

    /**
     * Mostrar evaluación de nivel inicial
     */
    showAssessment() {
        this.currentView = 'evaluacion';
        this.updatePageTitle('Evaluación de Nivel');

        const mainContent = document.getElementById('main-dashboard-content');
        if (!mainContent) return;

        mainContent.innerHTML = `
            <div id="assessment-container" class="w-full animate-fade-in">
                <!-- El componente LevelAssessment se cargará aquí -->
            </div>
        `;

        // Inicializar evaluación
        setTimeout(() => {
            const container = document.getElementById('assessment-container');
            if (container && window.LevelAssessment) {
                this.levelAssessment = new window.LevelAssessment({
                    container: container,
                    onComplete: (results) => {
                        // Cuando se complete la evaluación, ir al inicio
                        setTimeout(() => {
                            this.navigateTo('inicio');
                        }, 3000);
                    }
                });
            }
        }, 100);
    }

    showInicio() {
        this.currentView = 'inicio';
        this.updatePageTitle('Cursos Disponibles');

        const mainContent = document.getElementById('main-dashboard-content');
        if (!mainContent) return;

        const subjects = Object.values(this.lessonManager.subjects);

        mainContent.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                ${subjects.map(subject => `
                    <div class="card hover:scale-105 transition-transform duration-300">
                        <div class="card-body">
                            <div class="text-center">
                                <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-${subject.color}-400 to-${subject.color}-600 rounded-2xl flex items-center justify-center text-3xl">
                                    ${subject.icon}
                                </div>
                                <h3 class="text-xl font-bold text-slate-800 mb-2">${subject.name}</h3>
                                <p class="text-slate-600 mb-4">Explora los temas de ${subject.name.toLowerCase()}</p>
                                <div class="space-y-2">
                                    <button onclick="dashboardManager.showSubjectOptions('${subject.id}')"
                                            class="btn-primary w-full">
                                        <span class="mr-2">📚</span>
                                        Ver Temas
                                    </button>
                                    <button onclick="dashboardManager.startSubjectAssessment('${subject.id}')"
                                            class="btn-secondary w-full text-sm">
                                        <span class="mr-2">🎯</span>
                                        Evaluación de Nivel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Iniciar evaluación específica de una materia
     */
    startSubjectAssessment(subjectId) {
        const subject = this.lessonManager.getSubjectById(subjectId);
        if (!subject) return;

        this.currentView = 'evaluacion-materia';
        this.updatePageTitle(`Evaluación de ${subject.name}`);

        const mainContent = document.getElementById('main-dashboard-content');
        if (!mainContent) return;

        mainContent.innerHTML = `
            <div id="subject-assessment-container" class="w-full animate-fade-in">
                <!-- El componente SubjectAssessment se cargará aquí -->
            </div>
        `;

        // Inicializar evaluación de materia
        setTimeout(() => {
            const container = document.getElementById('subject-assessment-container');
            if (container && window.LevelAssessment) {
                this.subjectAssessment = new window.LevelAssessment({
                    container: container,
                    subjectFilter: subjectId, // Filtrar solo preguntas de esta materia
                    onComplete: (results) => {
                        // Cuando se complete, mostrar resultados y regresar
                        setTimeout(() => {
                            this.showSubjectOptions(subjectId);
                        }, 3000);
                    }
                });
            }
        }, 100);
    }

    showSubjectOptions(subjectId) {
        const subject = this.lessonManager.getSubjectById(subjectId);
        if (!subject) return;

        this.updatePageTitle(`${subject.name} - ${subject.icon}`);

        const mainContent = document.getElementById('main-dashboard-content');
        mainContent.innerHTML = `
            <div class="max-w-4xl mx-auto animate-fade-in">
                <div class="card">
                    <div class="card-header text-center">
                        <div class="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-${subject.color}-500 to-${subject.color}-600 rounded-2xl flex items-center justify-center text-4xl">
                            ${subject.icon}
                        </div>
                        <h1 class="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                            ${subject.name}
                        </h1>
                        <p class="text-slate-600 mt-2">Selecciona un tema para comenzar tu tutoría personalizada</p>
                    </div>
                    <div class="card-body">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${subject.topics.map(topic => `
                                <div class="option-button" onclick="dashboardManager.navigateTo('tutor/${encodeURIComponent(topic)}')">
                                    <div class="flex items-center">
                                        <span class="w-8 h-8 bg-${subject.color}-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                                            📖
                                        </span>
                                        <div class="flex-1">
                                            <div class="font-medium text-slate-800">${topic}</div>
                                            <div class="text-sm text-slate-500">Lección interactiva con tutor IA</div>
                                        </div>
                                        <div class="ml-2 text-slate-400">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>

                        <div class="mt-8 text-center">
                            <button onclick="dashboardManager.showExam('${subject.id}')"
                                    class="btn-success">
                                <span class="mr-2">📝</span>
                                Ir Directamente al Examen
                            </button>
                        </div>

                        <div class="mt-6 pt-4 border-t border-slate-200">
                            <button onclick="dashboardManager.navigateTo('inicio')"
                                    class="btn-ghost">
                                <span class="mr-1">←</span> Volver a Cursos
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    showTutor(topicName) {
        this.currentView = 'tutor';
        this.updatePageTitle(`${topicName} - Tutoría IA`);

        const lessonData = this.lessonManager.getLessonByTopic(topicName);
        if (!lessonData) {
            this.showError(`Lección "${topicName}" no encontrada`);
            return;
        }

        const tutorProfile = this.lessonManager.getTutorBySubject(lessonData.subject);

        const mainContent = document.getElementById('main-dashboard-content');
        mainContent.innerHTML = `
            <div class="animate-fade-in">
                <!-- Breadcrumb -->
                <div class="mb-6">
                    <nav class="flex items-center space-x-2 text-sm text-slate-600">
                        <a href="#inicio" class="hover:text-slate-800">Cursos</a>
                        <span>›</span>
                        <a href="#inicio" class="hover:text-slate-800">${this.lessonManager.getSubjectById(lessonData.subject)?.name}</a>
                        <span>›</span>
                        <span class="text-slate-800 font-medium">${topicName}</span>
                    </nav>
                </div>

                <!-- Container del chat -->
                <div id="tutor-chat-container"></div>

                <!-- Controles de navegación -->
                <div class="mt-6 flex justify-between items-center">
                    <button onclick="history.back()" class="btn-ghost">
                        <span class="mr-1">←</span> Volver
                    </button>
                    <button onclick="dashboardManager.showExam('${lessonData.subject}')"
                            class="btn-success">
                        <span class="mr-2">📝</span> Ir al Examen
                    </button>
                </div>
            </div>
        `;

        // Inicializar el chat del tutor
        setTimeout(() => {
            const container = document.getElementById('tutor-chat-container');
            if (container && window.TutorChat) {
                this.tutorChat = new window.TutorChat({
                    container: container,
                    onComplete: () => {
                        // Redirigir al examen al completar la lección
                        this.showExam(lessonData.subject);
                    }
                });

                this.tutorChat.startLesson(lessonData, tutorProfile);
            }
        }, 100);
    }

    showPerfil() {
        this.currentView = 'perfil';
        this.updatePageTitle('Mi Perfil');

        const mainContent = document.getElementById('main-dashboard-content');

        // Calcular estadísticas del usuario
        const totalTopics = 0; // Por implementar con datos reales
        const completedTopics = 0; // Por implementar con datos reales
        const completionRate = 0; // Por implementar con datos reales
        const studiedSubjects = Object.values(this.lessonManager.subjects).slice(0, 3); // Ejemplo

        mainContent.innerHTML = `
            <div class="max-w-6xl mx-auto">
                <!-- Header del perfil -->
                <div class="text-center mb-10 animate-fade-in">
                    <div class="relative inline-block">
                        <div class="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-6xl shadow-2xl animate-pulse relative overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
                            <span class="relative z-10 text-white">👨‍🎓</span>
                        </div>
                        <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg animate-bounce">
                            ✓
                        </div>
                    </div>
                    <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                        ${this.currentUser?.name || 'Usuario'}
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
                    <div class="bg-gradient-to-r from-indigo-500/10 to-slate-500/10 p-6 rounded-2xl border border-indigo-200/30 text-center animate-fade-in" style="animation-delay: 0.3s">
                        <div class="text-3xl font-bold text-indigo-600">${completionRate}%</div>
                        <div class="text-sm text-slate-600 mt-1">Progreso</div>
                    </div>
                    <div class="bg-gradient-to-r from-slate-500/10 to-blue-500/10 p-6 rounded-2xl border border-slate-200/30 text-center animate-fade-in" style="animation-delay: 0.4s">
                        <div class="text-3xl font-bold text-slate-600">${studiedSubjects.length}</div>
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
                                    <div class="font-semibold text-slate-800">${this.currentUser?.name || 'Usuario'}</div>
                                </div>
                            </div>
                            <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                <div class="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mr-4">
                                    🆔
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">DNI</div>
                                    <div class="font-semibold text-slate-800">${this.currentUser?.dni || 'No especificado'}</div>
                                </div>
                            </div>
                            <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                <div class="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mr-4">
                                    📧
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">Correo electrónico</div>
                                    <div class="font-semibold text-slate-800">${this.currentUser?.email || 'usuario@ejemplo.com'}</div>
                                </div>
                            </div>
                            <div class="flex items-center p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                                <div class="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 mr-4">
                                    📅
                                </div>
                                <div>
                                    <div class="text-sm text-slate-500">Fecha de registro</div>
                                    <div class="font-semibold text-slate-800">${new Date().toLocaleDateString('es')}</div>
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
                        <div class="space-y-4">
                            ${studiedSubjects.map((subject, index) => `
                                <div class="p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors animate-fade-in" style="animation-delay: ${0.7 + index * 0.1}s">
                                    <div class="flex items-center justify-between mb-2">
                                        <div class="flex items-center">
                                            <span class="text-2xl mr-3">${subject.icon}</span>
                                            <div>
                                                <div class="font-semibold text-slate-800">${subject.name}</div>
                                                <div class="text-sm text-slate-500">0 de ${subject.topics.length} temas</div>
                                            </div>
                                        </div>
                                        <div class="text-right">
                                            <div class="text-lg font-bold text-slate-800">0%</div>
                                        </div>
                                    </div>
                                    <div class="w-full bg-slate-200 rounded-full h-2">
                                        <div class="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500" style="width: 0%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>

                        <!-- Botón de acción -->
                        <div class="mt-6 text-center">
                            <button onclick="dashboardManager.navigateTo('inicio')" class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105">
                                <span class="mr-2">🎯</span>
                                Comenzar Aprendizaje
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    showTemas() {
        this.currentView = 'temas';
        this.updatePageTitle('Temas por Repasar');

        const mainContent = document.getElementById('main-dashboard-content');
        mainContent.innerHTML = `
            <div class="max-w-4xl mx-auto animate-fade-in">
                <div class="card">
                    <div class="card-header text-center">
                        <h1 class="text-3xl font-bold text-slate-800">📚 Temas por Repasar</h1>
                        <p class="text-slate-600 mt-2">Repasa los temas que necesitas fortalecer</p>
                    </div>
                    <div class="card-body">
                        <div class="text-center py-12">
                            <div class="text-6xl mb-4">📖</div>
                            <h3 class="text-xl font-semibold text-slate-700 mb-2">¡Perfecto!</h3>
                            <p class="text-slate-600 mb-6">No tienes temas pendientes por repasar en este momento.</p>
                            <button onclick="dashboardManager.navigateTo('inicio')" class="btn-primary">
                                <span class="mr-2">🎯</span> Explorar Cursos
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    showExam(subjectId) {
        // Esta función sería implementada por el sistema de exámenes existente
        console.log(`Iniciando examen para: ${subjectId}`);
        alert(`Función de examen para ${subjectId} - Implementar con el sistema existente`);
    }

    showError(message) {
        const mainContent = document.getElementById('main-dashboard-content');
        mainContent.innerHTML = `
            <div class="max-w-lg mx-auto animate-fade-in">
                <div class="card text-center">
                    <div class="card-body">
                        <div class="text-6xl mb-4">😕</div>
                        <h2 class="text-2xl font-bold text-slate-800 mb-2">¡Oops!</h2>
                        <p class="text-slate-600 mb-6">${message}</p>
                        <button onclick="dashboardManager.navigateTo('inicio')" class="btn-primary">
                            <span class="mr-2">🏠</span> Volver al Inicio
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    show404() {
        this.showError('Página no encontrada');
    }

    navigateTo(route) {
        window.location.hash = `#${route}`;
    }

    updatePageTitle(title) {
        const pageTitle = document.getElementById('page-title');
        if (pageTitle) {
            pageTitle.textContent = title;
        }
        document.title = `${title} - Tutor Interactivo`;
    }

    logout() {
        if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        }
    }

    setCurrentUser(user) {
        this.currentUser = user;
    }
}

// Crear instancia global
window.dashboardManager = new DashboardManager();

// Exportar para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DashboardManager;
}