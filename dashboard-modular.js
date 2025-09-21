// Dashboard Modular - Sistema de Tutor Interactivo
document.addEventListener('DOMContentLoaded', function() {
    // --- ELEMENTOS DEL DOM --- //
    const pageTitle = document.getElementById('page-title');
    const mainContent = document.getElementById('main-dashboard-content');
    const userInfoName = document.querySelector('#user-info p.font-semibold');
    const userInfoEmail = document.querySelector('#user-info p.text-sm');
    
    // --- DATOS GLOBALES --- //
    let currentUser = null;
    let quizState = {};
    
    // Perfiles de tutores (integrado desde el dashboard original)
    const tutorProfiles = {
        matematicas: {
            name: "Dr. Alan Turing",
            title: "Experto en Matemáticas & Computación",
            avatar: "👨‍💼",
            specialty: "Lógica Matemática y Algoritmos",
            experience: "15+ años en educación matemática",
            bio: "Pionero en ciencias de la computación y matemáticas aplicadas. Mi pasión es hacer que los conceptos más complejos sean accesibles para todos.",
            approach: "utilizo ejemplos prácticos y paso a paso para que puedas dominar cada concepto",
            achievements: ["PhD en Matemáticas de Cambridge", "Autor de 'Fundamentos de la Computación'", "Mentor de 1000+ estudiantes"],
            personality: "analítico, paciente, innovador",
            quote: "Las matemáticas son el lenguaje universal que conecta todas las ciencias."
        },
        fisica: {
            name: "Dra. Marie Curie",
            title: "Especialista en Física & Química",
            avatar: "👩‍🔬",
            specialty: "Física Nuclear y Experimental",
            experience: "20+ años en investigación física",
            bio: "Doble Premio Nobel y pionera en el estudio de la radioactividad. Creo en el poder de la experimentación para entender el universo.",
            approach: "combino teoría con experimentos mentales para hacer tangible lo abstracto",
            achievements: ["Premio Nobel en Física y Química", "Descubridora del Radio y Polonio", "Primera mujer profesora en la Sorbona"],
            personality: "determinada, curiosa, meticulosa",
            quote: "En la ciencia debemos interesarnos por las cosas, no por las personas."
        },
        ingles: {
            name: "Prof. Carl Sagan",
            title: "Comunicador Científico & Lingüista",
            avatar: "🌟",
            specialty: "Comunicación en Inglés Científico",
            experience: "25+ años enseñando inglés",
            bio: "Astrofísico y divulgador científico que domina el arte de comunicar ideas complejas en inglés claro y elegante.",
            approach: "uso la curiosidad natural y ejemplos del cosmos para hacer el inglés memorable",
            achievements: ["Autor de 'Cosmos'", "Comunicador científico de NASA", "Maestro en 4 idiomas"],
            personality: "inspirador, elocuente, visionario",
            quote: "The cosmos is within us. We are made of star-stuff, and so is our capacity to learn."
        },
        historia: {
            name: "Prof. Yuval Harari",
            title: "Historiador & Filósofo",
            avatar: "📚",
            specialty: "Historia Universal y Civilizaciones",
            experience: "18+ años estudiando civilizaciones",
            bio: "Historiador especializado en macrohistoria y procesos históricos de larga duración. Me fascina conectar el pasado con el presente.",
            approach: "conecto eventos históricos con tu vida actual para que veas la relevancia de cada época",
            achievements: ["Autor de 'Sapiens'", "Profesor en Universidad Hebrea", "Conferenciante internacional"],
            personality: "reflexivo, conectivo, universal",
            quote: "El estudio de la historia no nos dice qué elegir, sino qué podemos elegir."
        },
        comunicacion: {
            name: "Dra. Maya Angelou",
            title: "Maestra de Literatura & Comunicación",
            avatar: "✍️",
            specialty: "Expresión Escrita y Oral",
            experience: "30+ años en literatura y comunicación",
            bio: "Poetisa, escritora y activista que entiende el poder transformador de las palabras y la comunicación efectiva.",
            approach: "cultivo tu voz única mientras dominas las reglas fundamentales del lenguaje",
            achievements: ["Autora de 'I Know Why the Caged Bird Sings'", "50+ títulos honoríficos", "Mentora de generaciones"],
            personality: "empática, poderosa, sabia",
            quote: "Las palabras significan más de lo que está escrito en papel. Se necesita la voz humana para infundirles un significado más profundo."
        },
        civica: {
            name: "Nelson Mandela",
            title: "Líder en Derechos Civiles & Justicia",
            avatar: "⚖️",
            specialty: "Estructura del Estado y Derechos",
            experience: "Toda una vida dedicada a la justicia",
            bio: "Líder histórico que luchó por la justicia y los derechos civiles. Entiendo profundamente cómo funcionan los sistemas de gobierno.",
            approach: "te enseño sobre el Estado y tus derechos desde la experiencia real de quien luchó por cambiar sistemas",
            achievements: ["Libertador de 3 países", "Estratega militar", "Visionario político"],
            personality: "noble, estratégico, patriótico",
            quote: "El primer deber del ciudadano es conocer sus derechos para ejercerlos con responsabilidad."
        }
    };

    // --- INICIALIZACIÓN --- //
    function init() {
        // Verificar autenticación
        if (!storageManager.isAuthenticated()) {
            window.location.href = 'login.html';
            return;
        }

        // Obtener usuario actual
        currentUser = storageManager.getCurrentUser();
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }

        // Actualizar UI con datos del usuario
        updateUserInfo();
        
        // Configurar navegación
        setupEventListeners();
        
        // Cargar página inicial
        router();
    }

    // --- FUNCIONES DE USUARIO --- //
    function updateUserInfo() {
        if (userInfoName) userInfoName.textContent = currentUser.name;
        if (userInfoEmail) userInfoEmail.textContent = currentUser.email;
    }

    function saveCurrentUser() {
        storageManager.saveCurrentUser(currentUser);
    }

    function handleLogout() {
        storageManager.clearSession();
        window.location.href = 'login.html';
    }

    // --- SISTEMA DE RUTAS --- //
    const routes = {
        '#inicio': renderInicio,
        '#perfil': renderPerfil,
        '#temas': renderTemas
    };

    function router() {
        const hash = window.location.hash || '#inicio';
        const [path, param] = hash.split('/');
        
        updateActiveLink(hash);
        
        if (path.startsWith('#tutor')) {
            renderTutor(decodeURIComponent(param));
        } else if (routes[path]) {
            routes[path]();
        } else {
            renderInicio();
        }
    }

    function updateActiveLink(hash) {
        document.querySelectorAll('.sidebar-link').forEach(link => {
            const linkPath = link.getAttribute('href').split('/')[0];
            link.classList.toggle('active', linkPath === hash);
        });
    }

    // --- RENDERIZADO DE PÁGINAS --- //
    function renderInicio() {
        if (pageTitle) pageTitle.textContent = 'Cursos Disponibles';
        
        const subjects = getSubjects();
        const subjectsHtml = subjects.map((subject, index) => `
            <div class="subject-card ${subject.id} cursor-pointer transition-all duration-300 hover:scale-105 animate-delay-${index + 1}" 
                 onclick="selectSubject('${subject.id}')">
                <div class="subject-icon">${subject.icon}</div>
                <h3 class="subject-title">${subject.name}</h3>
                <p class="subject-description">${subject.description}</p>
            </div>
        `).join('');

        mainContent.innerHTML = `
            <div class="main-container">
                <div class="header">
                    <h1 class="main-title">Bienvenido al Sistema de Tutoría Inteligente</h1>
                    <p class="subtitle">Selecciona el curso que deseas estudiar. Primero tendrás una tutoría y luego un examen.</p>
                </div>
                
                <div class="subjects-grid">
                    ${subjectsHtml}
                </div>
                
                <div class="start-hint">
                    <p class="hint-text">💡 Tip: Cada curso incluye una sesión de tutoría personalizada antes del examen.</p>
                </div>
            </div>
        `;
    }

    function renderPerfil() {
        if (pageTitle) pageTitle.textContent = 'Mi Perfil';
        
        const totalTopics = currentUser.assignedTopics.length;
        const completedTopics = currentUser.assignedTopics.filter(t => t.status === 'completado').length;
        const pendingTopics = totalTopics - completedTopics;
        const completionPercentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

        // Agrupar temas por materia
        const groupedTopics = {};
        currentUser.assignedTopics.forEach(topic => {
            const subject = getSubjectById(topic.subject);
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

        const subjectsHtml = Object.keys(groupedTopics).map(subjectId => {
            const subjectData = groupedTopics[subjectId];
            const completedCount = subjectData.topics.filter(t => t.status === 'completado').length;
            const totalCount = subjectData.topics.length;
            const percentage = Math.round((completedCount / totalCount) * 100);

            return `
                <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/30 shadow-lg animate-fade-in">
                    <div class="flex items-center mb-4">
                        <div class="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-2xl mr-4">
                            ${subjectData.icon}
                        </div>
                        <div class="flex-1">
                            <h3 class="text-xl font-bold text-slate-800">${subjectData.name}</h3>
                            <p class="text-slate-600">${totalCount} tema${totalCount > 1 ? 's' : ''}</p>
                        </div>
                        <div class="text-right">
                            <div class="text-2xl font-bold text-blue-600">${percentage}%</div>
                            <div class="text-sm text-slate-500">Completado</div>
                        </div>
                    </div>
                    <div class="w-full bg-slate-200 rounded-full h-3">
                        <div class="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000" style="width: ${percentage}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        mainContent.innerHTML = `
            <div class="max-w-4xl mx-auto">
                <!-- Header del perfil -->
                <div class="text-center mb-8 animate-fade-in">
                    <div class="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-4xl shadow-2xl">
                        👤
                    </div>
                    <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                        ${currentUser.name}
                    </h1>
                    <p class="text-lg text-slate-600">${currentUser.email}</p>
                </div>

                <!-- Estadísticas principales -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div class="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 p-6 rounded-2xl border border-blue-200/30 text-center animate-fade-in" style="animation-delay: 0.1s">
                        <div class="text-3xl font-bold text-blue-600">${totalTopics}</div>
                        <div class="text-sm text-slate-600 mt-1">Temas Totales</div>
                    </div>
                    <div class="bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-6 rounded-2xl border border-green-200/30 text-center animate-fade-in" style="animation-delay: 0.2s">
                        <div class="text-3xl font-bold text-green-600">${completedTopics}</div>
                        <div class="text-sm text-slate-600 mt-1">Completados</div>
                    </div>
                    <div class="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-6 rounded-2xl border border-orange-200/30 text-center animate-fade-in" style="animation-delay: 0.3s">
                        <div class="text-3xl font-bold text-orange-600">${pendingTopics}</div>
                        <div class="text-sm text-slate-600 mt-1">Pendientes</div>
                    </div>
                </div>

                <!-- Progreso por materia -->
                ${totalTopics > 0 ? `
                    <div class="mb-8">
                        <h2 class="text-2xl font-bold text-slate-800 mb-6 text-center">📊 Progreso por Materia</h2>
                        <div class="grid gap-6">
                            ${subjectsHtml}
                        </div>
                    </div>
                ` : `
                    <div class="text-center py-12 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/30">
                        <div class="text-6xl mb-4">🎯</div>
                        <h2 class="text-2xl font-bold text-slate-800 mb-4">¡Comienza tu aventura de aprendizaje!</h2>
                        <p class="text-slate-600 mb-6">Realiza tu primer examen para generar tu plan de estudio personalizado</p>
                        <a href="#inicio" class="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-2xl hover:shadow-lg transition-all duration-300 hover:scale-105">
                            Ver Cursos Disponibles
                        </a>
                    </div>
                `}
            </div>
        `;
    }

    function renderTemas() {
        // Usar el código del archivo new_render_temas.js
        if (pageTitle) pageTitle.textContent = 'Temas por Repasar';
        
        if (mainContent) {
            if (currentUser.assignedTopics && currentUser.assignedTopics.length > 0) {
                // Agrupar temas por materia
                const groupedTopics = {};
                currentUser.assignedTopics.forEach(topic => {
                    const subject = getSubjectById(topic.subject);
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
                            matematicas: { from: 'blue-500', to: 'indigo-600', hover: 'blue', text: 'blue-700' },
                            fisica: { from: 'purple-500', to: 'violet-600', hover: 'purple', text: 'purple-700' },
                            ingles: { from: 'teal-500', to: 'cyan-600', hover: 'teal', text: 'teal-700' },
                            historia: { from: 'orange-500', to: 'amber-600', hover: 'orange', text: 'orange-700' },
                            comunicacion: { from: 'pink-500', to: 'rose-600', hover: 'pink', text: 'pink-700' },
                            civica: { from: 'red-500', to: 'pink-600', hover: 'red', text: 'red-700' }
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
                                <!-- Header de la materia -->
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
                                
                                <!-- Lista de temas -->
                                <div class="p-6 space-y-4">
                                    ${topicsHtml}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');

                mainContent.innerHTML = `
                    <div class="max-w-6xl mx-auto">
                        <!-- Header principal -->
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

                        <!-- Estadísticas generales -->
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

                        <!-- Materias y temas -->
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
        const lessonData = getLessonByTopic(topicName);
        const originalTopicIndex = currentUser.assignedTopics.findIndex(t => t.topicName === topicName);

        if (!lessonData) {
            alert('Lección no encontrada.');
            window.location.hash = '#temas';
            return;
        }
        
        // Buscar la materia que contiene este tema
        const subject = getSubjectByTopic(topicName);
        if (!subject) {
            alert('Materia no encontrada para este tema.');
            window.location.hash = '#temas';
            return;
        }
        
        // Guardar el índice del tema para uso posterior
        window.currentTopicIndex = originalTopicIndex;
        
        // Usar el sistema de chat del tutor
        const tutorProfile = tutorProfiles[subject.id];
        chatTutor.renderChatInterface(subject, lessonData, tutorProfile);
        
        // Inicializar el chat después de un breve delay
        setTimeout(() => {
            const welcomeText = tutorProfile ? 
                `¡Hola! Soy ${tutorProfile.name}, tu tutor personal de ${subject.name}. ${tutorProfile.quote}` :
                `¡Bienvenido a la tutoría de ${subject.name}! Estoy aquí para ayudarte a comprender los conceptos clave antes del examen.`;
            
            chatTutor.addTutorMessage(welcomeText, true, tutorProfile);
            
            // Después del mensaje de bienvenida, mostrar el primer mensaje de la lección y continuar
            setTimeout(() => {
                const startNode = lessonData.nodes['start'];
                if (startNode) {
                    // Agregar el mensaje inicial de la lección
                    chatTutor.addTutorMessage(startNode.text, false, tutorProfile);
                    
                    // Después de que termine de escribir, mostrar las opciones
                    setTimeout(() => {
                        const optionsContainerEl = document.getElementById('tutor-options');
                        
                        if (startNode.options) {
                            startNode.options.forEach((opt, index) => {
                                const btn = document.createElement('button');
                                btn.className = `w-full text-left p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl hover:from-blue-100 hover:to-indigo-100 hover:border-blue-300 transition-all duration-300 hover:scale-[1.02] animate-fade-in mb-2`;
                                btn.style.animationDelay = `${index * 0.1}s`;
                                btn.innerHTML = `
                                    <div class="flex items-center">
                                        <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">${index + 1}</span>
                                        <span class="text-slate-700 font-medium">${opt.text}</span>
                                    </div>
                                `;
                                btn.onclick = () => {
                                    // Iniciar el flujo de conversación
                                    chatTutor.addUserMessage(opt.text);
                                    optionsContainerEl.innerHTML = '';
                                    
                                    setTimeout(() => {
                                        continueTutorConversation(topicName, opt.next, lessonData);
                                    }, 600);
                                };
                                optionsContainerEl.appendChild(btn);
                            });
                        }
                    }, 2500);
                }
            }, 3000);
        }, 500);
    }

    // --- FUNCIONES DE TUTOR --- //
    function displayTutorNode(topicName, nodeId, lessonData) {
        const node = lessonData.nodes[nodeId];
        if (!node) return;
        
        const optionsContainerEl = document.getElementById('tutor-options');
        const isFirstMessage = nodeId === 'start';
        const subject = getSubjectByTopic(topicName) || getSubjectById(topicName);
        const tutorProfile = tutorProfiles[subject?.id];
        
        // Limpiar opciones anteriores
        optionsContainerEl.innerHTML = '';
        
        // Mostrar mensaje del tutor con efecto typewriter (solo si no es el primer mensaje)
        if (!isFirstMessage) {
            chatTutor.addTutorMessage(node.text, false, tutorProfile);
        }
        
        // Después de mostrar el mensaje del tutor, mostrar las opciones
        setTimeout(() => {
            if (node.reference) {
                const referenceBtn = document.createElement('a');
                referenceBtn.href = node.reference;
                referenceBtn.target = '_blank';
                referenceBtn.className = 'inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors text-sm font-medium mb-4';
                referenceBtn.innerHTML = '🔗 Saber más...';
                optionsContainerEl.appendChild(referenceBtn);
            }

            if (node.options) {
                // Crear botones de opción estilo chat
                node.options.forEach((opt, index) => {
                    const btn = document.createElement('button');
                    btn.className = `w-full text-left p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl hover:from-blue-100 hover:to-indigo-100 hover:border-blue-300 transition-all duration-300 hover:scale-[1.02] animate-fade-in mb-2`;
                    btn.style.animationDelay = `${index * 0.1}s`;
                    btn.innerHTML = `
                        <div class="flex items-center">
                            <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">${index + 1}</span>
                            <span class="text-slate-700 font-medium">${opt.text}</span>
                        </div>
                    `;
                    btn.onclick = () => {
                        // 1. Agregar mensaje del usuario inmediatamente
                        chatTutor.addUserMessage(opt.text);
                        
                        // 2. Limpiar opciones para que no se puedan hacer múltiples clics
                        optionsContainerEl.innerHTML = '';
                        
                        // 3. Después de un pequeño delay, continuar con la respuesta del tutor
                        setTimeout(() => {
                            continueTutorConversation(topicName, opt.next, lessonData);
                        }, 600);
                    };
                    optionsContainerEl.appendChild(btn);
                });
            } else {
                // Nodo final - botón para completar
                const btn = document.createElement('button');
                btn.className = "w-full mt-4 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in";
                btn.innerHTML = '<span class="mr-2">✅</span> Lección Completada - Continuar al Examen';
                btn.onclick = () => {
                    chatTutor.addUserMessage("Entendido, estoy listo para el examen.");
                    optionsContainerEl.innerHTML = '';
                    
                    setTimeout(() => {
                        chatTutor.addTutorMessage("¡Excelente! Has completado la tutoría. Ahora estás preparado para demostrar lo que has aprendido. ¡Buena suerte en el examen! 🚀", false, tutorProfile);
                        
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
                            examBtn.onclick = () => startExam(subject.id);
                            optionsContainerEl.appendChild(examBtn);
                        }, 2000);
                    }, 800);
                };
                optionsContainerEl.appendChild(btn);
            }
        }, isFirstMessage ? 2000 : 1500);
    }
    
    // Nueva función para continuar la conversación de forma fluida
    function continueTutorConversation(topicName, nextNodeId, lessonData) {
        const nextNode = lessonData.nodes[nextNodeId];
        if (!nextNode) return;
        
        const subject = getSubjectByTopic(topicName) || getSubjectById(topicName);
        const tutorProfile = tutorProfiles[subject?.id];
        const optionsContainerEl = document.getElementById('tutor-options');
        
        // Mostrar la respuesta del tutor con typewriter
        chatTutor.addTutorMessage(nextNode.text, false, tutorProfile);
        
        // Después de que termine de "escribir", mostrar las siguientes opciones
        setTimeout(() => {
            if (nextNode.reference) {
                const referenceBtn = document.createElement('a');
                referenceBtn.href = nextNode.reference;
                referenceBtn.target = '_blank';
                referenceBtn.className = 'inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors text-sm font-medium mb-4';
                referenceBtn.innerHTML = '🔗 Saber más...';
                optionsContainerEl.appendChild(referenceBtn);
            }
            
            if (nextNode.options) {
                // Mostrar las siguientes opciones
                nextNode.options.forEach((opt, index) => {
                    const btn = document.createElement('button');
                    btn.className = `w-full text-left p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl hover:from-blue-100 hover:to-indigo-100 hover:border-blue-300 transition-all duration-300 hover:scale-[1.02] animate-fade-in mb-2`;
                    btn.style.animationDelay = `${index * 0.1}s`;
                    btn.innerHTML = `
                        <div class="flex items-center">
                            <span class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">${index + 1}</span>
                            <span class="text-slate-700 font-medium">${opt.text}</span>
                        </div>
                    `;
                    btn.onclick = () => {
                        // Continuar el flujo de conversación
                        chatTutor.addUserMessage(opt.text);
                        optionsContainerEl.innerHTML = '';
                        
                        setTimeout(() => {
                            continueTutorConversation(topicName, opt.next, lessonData);
                        }, 600);
                    };
                    optionsContainerEl.appendChild(btn);
                });
            } else {
                // Nodo final - la conversación ha terminado
                const btn = document.createElement('button');
                btn.className = "w-full mt-4 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in";
                btn.innerHTML = '<span class="mr-2">✅</span> Lección Completada - Continuar al Examen';
                btn.onclick = () => {
                    chatTutor.addUserMessage("Entendido, estoy listo para el examen.");
                    optionsContainerEl.innerHTML = '';
                    
                    setTimeout(() => {
                        chatTutor.addTutorMessage("¡Excelente! Has completado la tutoría. Ahora estás preparado para demostrar lo que has aprendido. ¡Buena suerte en el examen! 🚀", false, tutorProfile);
                        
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
                            examBtn.onclick = () => startExam(subject.id);
                            optionsContainerEl.appendChild(examBtn);
                        }, 2000);
                    }, 800);
                };
                optionsContainerEl.appendChild(btn);
            }
        }, 2500); // Dar tiempo para que termine el efecto typewriter
    }

    // --- FUNCIONES GLOBALES PARA INTERACCIÓN --- //
    window.selectSubject = function(subjectId) {
        const subject = getSubjectById(subjectId);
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
                            <p class="text-slate-600 mb-4">Evalúa directamente tus conocimientos con ${getQuestionsBySubject(subject.id).length || 0} preguntas.</p>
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

    window.startTutoring = function(subjectId) {
        const subject = getSubjectById(subjectId);
        if (!subject || !subject.topics.length) return;
        
        // Usaremos el primer tema como tutoría general
        const tutorTopic = subject.topics[0];
        const lessonData = getLessonByTopic(tutorTopic);
        
        if (lessonData) {
            renderTutor(tutorTopic);
        } else {
            // Si no hay lección específica, mostrar mensaje
            alert('No hay tutoría específica disponible para esta materia. Puedes ir directamente al examen.');
        }
    };

    window.startExam = function(subjectId) {
        const questions = getQuestionsBySubject(subjectId);
        if (!questions || questions.length === 0) {
            alert('No hay preguntas disponibles para este curso.');
            return;
        }
        
        quizSystem.startQuiz(subjectId, questions);
    };

    // Función para chat post-examen
    window.showTutorChat = function(subjectId, failedTopics) {
        const subject = getSubjectById(subjectId);
        const tutorProfile = tutorProfiles[subjectId];
        
        if (!tutorProfile || !subject) return;
        
        if (pageTitle) pageTitle.textContent = `Chat con tu Tutor - ${subject.name}`;
        
        // Implementar aquí el chat post-examen similar al original...
        // Por brevedad, redirijo a temas por ahora
        window.location.hash = '#temas';
    };

    // --- CONFIGURACIÓN DE EVENTOS --- //
    function setupEventListeners() {
        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleLogout);
        }
        
        // Router
        window.addEventListener('hashchange', router);
    }

    // --- INICIALIZAR LA APLICACIÓN --- //
    init();
});