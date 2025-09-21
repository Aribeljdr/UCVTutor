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