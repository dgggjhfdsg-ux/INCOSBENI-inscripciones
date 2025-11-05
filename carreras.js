// carreras.js - Gestión de la página de carreras

class GestorCarreras {
    constructor() {
        this.carreras = [];
        this.carrerasFiltradas = [];
        this.init();
    }

    init() {
        this.cargarCarreras();
        this.configurarFiltros();
        this.configurarEventos();
        console.log('📚 Gestor de Carreras iniciado');
    }

    // Datos de las carreras disponibles
    cargarCarreras() {
        this.carreras = [
            {
                id: 1,
                nombre: "Técnico Superior-Sistemas Informaticos",
                icono: "💻",
                descripcion: "Formación en desarrollo de software, redes y sistemas informáticos. Prepárate para el mundo digital.",
                duracion: "3 años",
                turnos: [
                    { nombre: "Mañana", disponible: true },
                    { nombre: "Tarde", disponible: true },
                    { nombre: "Noche", disponible: false }
                ],
                materias: ["Programación", "Redes", "Bases de Datos", "Sistemas Operativos"],
                cupos: 45,
                cuposDisponibles: 15,
                requisitos: ["Certificado de Bachiller", "Fotocopia de Carnet", "2 Fotografías"],
                perfil: "Capacidad para desarrollar software, administrar redes y dar soporte técnico.",
                campoLaboral: "Empresas de tecnología, desarrollo web, administración de sistemas."
            },
            {
                id: 2,
                nombre: "Técnico Superior-Contabilidad",
                icono: "📊",
                descripcion: "Especialización en gestión contable, fiscal y financiera para empresas modernas.",
                duracion: "3 años",
                turnos: [
                    { nombre: "Mañana", disponible: true },
                    { nombre: "Tarde", disponible: true }
                ],
                materias: ["Contabilidad General", "Auditoría", "Impuestos", "Costos"],
                cupos: 40,
                cuposDisponibles: 8,
                requisitos: ["Certificado de Bachiller", "Fotocopia de Carnet", "2 Fotografías"],
                perfil: "Habilidad para gestionar información financiera y cumplir obligaciones tributarias.",
                campoLaboral: "Contador en empresas, auditor, asesor fiscal."
            },
            {
                id: 3,
                nombre: "Técnico Superior - Gestion Municipal",
                icono: "🏢",
                descripcion: "Desarrollo de habilidades en gestión empresarial y administración de organizaciones.",
                duracion: "3 años",
                turnos: [
                    { nombre: "Mañana", disponible: true },
                    { nombre: "Noche", disponible: true }
                ],
                materias: ["Gestión Empresarial", "Recursos Humanos", "Marketing", "Finanzas"],
                cupos: 35,
                cuposDisponibles: 22,
                requisitos: ["Certificado de Bachiller", "Fotocopia de Carnet", "2 Fotografías"],
                perfil: "Capacidad para planificar, organizar y dirigir actividades empresariales.",
                campoLaboral: "Gerente, administrador, coordinador de proyectos."
            },
            {
                id: 4,
                nombre: "Técnico Superior-Secretario Ejecutivo",
                icono: "🔌",
                descripcion: "Formación en sistemas electrónicos, automatización y control industrial.",
                duracion: "3 años",
                turnos: [
                    { nombre: "Tarde", disponible: true },
                    { nombre: "Noche", disponible: true }
                ],
                materias: ["Circuitos Electrónicos", "Automatización", "Instrumentación", "Control"],
                cupos: 30,
                cuposDisponibles: 5,
                requisitos: ["Certificado de Bachiller", "Fotocopia de Carnet", "2 Fotografías"],
                perfil: "Habilidad para diseñar, instalar y mantener sistemas electrónicos.",
                campoLaboral: "Técnico en electrónica, mantenimiento industrial, automatización."
            }
        ];

        this.mostrarCarreras();
        this.actualizarEstadisticas();
        this.mostrarComparador();
    }

    // Mostrar carreras en el grid
    mostrarCarreras() {
        const grid = document.getElementById('gridCarreras');
        const carrerasAMostrar = this.carrerasFiltradas.length > 0 ? this.carrerasFiltradas : this.carreras;

        if (carrerasAMostrar.length === 0) {
            grid.innerHTML = `
                <div class="no-resultados">
                    <h3>No se encontraron carreras</h3>
                    <p>Intenta con otros términos de búsqueda</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = carrerasAMostrar.map(carrera => `
            <div class="carrera-card" data-carrera-id="${carrera.id}">
                <div class="carrera-icon">${carrera.icono}</div>
                <div class="carrera-header">
                    <h3 class="carrera-titulo">${carrera.nombre}</h3>
                    <span class="carrera-duracion">${carrera.duracion}</span>
                </div>
                <p class="carrera-descripcion">${carrera.descripcion}</p>
                
                <div class="carrera-detalles">
                    <div class="detalle">
                        <span class="detalle-icon">👥</span>
                        <span>${carrera.cupos} cupos totales</span>
                    </div>
                    <div class="detalle">
                        <span class="detalle-icon">✅</span>
                        <span>${carrera.cuposDisponibles} disponibles</span>
                    </div>
                </div>

                <div class="carrera-turnos">
                    ${carrera.turnos.map(turno => `
                        <span class="turno-tag ${turno.disponible ? 'disponible' : ''}">
                            ${turno.nombre} ${turno.disponible ? '✓' : '✗'}
                        </span>
                    `).join('')}
                </div>

                <div class="carrera-cupo">
                    <span class="cupo-info">Cupos disponibles:</span>
                    <span class="${carrera.cuposDisponibles > 0 ? 'cupo-disponible' : 'cupo-lleno'}">
                        ${carrera.cuposDisponibles > 0 ? `${carrera.cuposDisponibles} disponibles` : 'CUPOS LLENOS'}
                    </span>
                </div>

                <button class="btn-carrera ${carrera.cuposDisponibles > 0 ? 'inscribirse' : ''}" 
                        onclick="gestorCarreras.verDetallesCarrera(${carrera.id})"
                        ${carrera.cuposDisponibles === 0 ? 'disabled' : ''}>
                    ${carrera.cuposDisponibles > 0 ? 'Ver Detalles e Inscribirse' : 'Cupos Agotados'}
                </button>
            </div>
        `).join('');
    }

    // Configurar sistema de filtros
    configurarFiltros() {
        const buscador = document.getElementById('buscadorCarreras');
        const filtroTurno = document.getElementById('filtroTurno');

        buscador.addEventListener('input', (e) => {
            this.filtrarCarreras(e.target.value, filtroTurno.value);
        });

        filtroTurno.addEventListener('change', (e) => {
            this.filtrarCarreras(buscador.value, e.target.value);
        });
    }

    // Filtrar carreras según búsqueda
    filtrarCarreras(textoBusqueda, turnoSeleccionado) {
        this.carrerasFiltradas = this.carreras.filter(carrera => {
            const coincideTexto = carrera.nombre.toLowerCase().includes(textoBusqueda.toLowerCase()) ||
                                carrera.descripcion.toLowerCase().includes(textoBusqueda.toLowerCase());
            
            const coincideTurno = !turnoSeleccionado || 
                                carrera.turnos.some(turno => 
                                    turno.nombre.toLowerCase() === turnoSeleccionado.toLowerCase() && 
                                    turno.disponible
                                );

            return coincideTexto && coincideTurno;
        });

        this.mostrarCarreras();
    }

    // Ver detalles de una carrera específica
    verDetallesCarrera(id) {
        const carrera = this.carreras.find(c => c.id === id);
        if (!carrera) return;

        const modal = document.getElementById('modalCarrera');
        const modalBody = document.getElementById('modalBody');

        modalBody.innerHTML = `
            <div class="modal-header">
                <div class="carrera-icon-modal">${carrera.icono}</div>
                <h2>${carrera.nombre}</h2>
                <span class="carrera-duracion-modal">${carrera.duracion}</span>
            </div>

            <div class="modal-section">
                <h3>📖 Descripción</h3>
                <p>${carrera.descripcion}</p>
            </div>

            <div class="modal-section">
                <h3>🎯 Perfil del Egresado</h3>
                <p>${carrera.perfil}</p>
            </div>

            <div class="modal-section">
                <h3>💼 Campo Laboral</h3>
                <p>${carrera.campoLaboral}</p>
            </div>

            <div class="modal-section">
                <h3>📚 Materias Principales</h3>
                <ul>
                    ${carrera.materias.map(materia => `<li>${materia}</li>`).join('')}
                </ul>
            </div>

            <div class="modal-section">
                <h3>🕐 Turnos Disponibles</h3>
                <div class="turnos-modal">
                    ${carrera.turnos.map(turno => `
                        <div class="turno-modal ${turno.disponible ? 'disponible' : 'no-disponible'}">
                            <span>${turno.nombre}</span>
                            <span>${turno.disponible ? 'Disponible ✓' : 'No disponible ✗'}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="modal-section">
                <h3>📋 Requisitos de Inscripción</h3>
                <ul>
                    ${carrera.requisitos.map(requisito => `<li>${requisito}</li>`).join('')}
                </ul>
            </div>

            <div class="modal-actions">
                <button class="btn-secundario" onclick="cerrarModal()">Cerrar</button>
                ${carrera.cuposDisponibles > 0 ? `
                    <button class="btn-principal" onclick="irAInscripcion(${carrera.id})">
                        Inscribirme en esta Carrera
                    </button>
                ` : ''}
            </div>
        `;

        modal.style.display = 'block';
    }

    // Mostrar comparador de carreras
    mostrarComparador() {
        const comparadorGrid = document.getElementById('comparadorGrid');
        const carrerasComparacion = this.carreras.slice(0, 3); // Mostrar primeras 3 para comparar

        comparadorGrid.innerHTML = carrerasComparacion.map(carrera => `
            <div class="carrera-comparacion">
                <h4>${carrera.nombre}</h4>
                <ul>
                    <li><strong>Duración:</strong> ${carrera.duracion}</li>
                    <li><strong>Cupos disponibles:</strong> ${carrera.cuposDisponibles}</li>
                    <li><strong>Turnos:</strong> ${carrera.turnos.filter(t => t.disponible).map(t => t.nombre).join(', ')}</li>
                    <li><strong>Enfoque:</strong> ${carrera.descripcion.split('.')[0]}.</li>
                </ul>
            </div>
        `).join('');
    }

    // Actualizar estadísticas
    actualizarEstadisticas() {
        document.getElementById('totalCarreras').textContent = this.carreras.length;
        
        const totalEstudiantes = this.carreras.reduce((sum, carrera) => 
            sum + (carrera.cupos - carrera.cuposDisponibles), 0
        );
        document.getElementById('estudiantesActivos').textContent = totalEstudiantes;
    }

    configurarEventos() {
        // Cerrar modal al hacer click fuera
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('modalCarrera');
            if (e.target === modal) {
                this.cerrarModal();
            }
        });

        // Cerrar modal con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.cerrarModal();
            }
        });
    }

    cerrarModal() {
        document.getElementById('modalCarrera').style.display = 'none';
    }
}

// Funciones globales para usar en los eventos del HTML
function cerrarModal() {
    gestorCarreras.cerrarModal();
}

function irAInscripcion(idCarrera) {
    // Guardar la carrera seleccionada para el proceso de inscripción
    localStorage.setItem('carreraSeleccionada', idCarrera);
    window.location.href = 'inscripcion.html';
}

function abrirAsesoramiento() {
    alert('🚧 Esta funcionalidad estará disponible pronto. Mientras tanto, puedes contactarnos en la página de Contacto.');
}

// Inicializar el gestor de carreras cuando se cargue la página
let gestorCarreras;
document.addEventListener('DOMContentLoaded', () => {
    gestorCarreras = new GestorCarreras();
});