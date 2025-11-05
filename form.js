// formulario.js - Gestión del formulario de inscripción

class FormularioInscripcion {
    constructor() {
        this.pasoActual = 1;
        this.totalPasos = 4;
        this.datosFormulario = {};
        this.init();
    }

    init() {
        this.configurarEventos();
        this.cargarProgresoGuardado();
        console.log('📝 Formulario de Inscripción iniciado');
    }

    configurarEventos() {
        // Configurar envío del formulario
        const form = document.getElementById('formInscripcion');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.enviarFormulario();
        });

        // Configurar validaciones en tiempo real
        this.configurarValidaciones();
    }

    configurarValidaciones() {
        // Validación de campos numéricos
        document.querySelectorAll('input[type="text"]').forEach(input => {
            if (input.id === 'ci' || input.id === 'telefono') {
                input.addEventListener('input', (e) => {
                    e.target.value = e.target.value.replace(/[^0-9]/g, '');
                });
            }
        });
    }

    siguientePaso(paso) {
        if (!this.validarPasoActual()) {
            this.mostrarErroresPasoActual();
            return;
        }

        this.guardarPasoActual();
        this.pasoActual = paso;
        this.mostrarPaso();
        this.actualizarProgreso();
    }

    anteriorPaso(paso) {
        this.pasoActual = paso;
        this.mostrarPaso();
        this.actualizarProgreso();
    }

    mostrarPaso() {
        // Ocultar todos los pasos
        document.querySelectorAll('.paso-formulario').forEach(paso => {
            paso.classList.remove('activo');
        });

        // Mostrar paso actual
        const pasoActualElement = document.getElementById(`paso${this.pasoActual}`);
        if (pasoActualElement) {
            pasoActualElement.classList.add('activo');
        }

        // Actualizar barra de progreso visual
        this.actualizarPasosVisuales();
    }

    actualizarPasosVisuales() {
        document.querySelectorAll('.progreso-pasos .paso').forEach((paso, index) => {
            const pasoNumero = index + 1;
            if (pasoNumero < this.pasoActual) {
                paso.classList.add('completado');
                paso.classList.remove('activo');
            } else if (pasoNumero === this.pasoActual) {
                paso.classList.add('activo');
                paso.classList.remove('completado');
            } else {
                paso.classList.remove('activo', 'completado');
            }
        });
    }

    actualizarProgreso() {
        const porcentaje = ((this.pasoActual - 1) / (this.totalPasos - 1)) * 100;
        document.getElementById('progresoCompletado').style.width = `${porcentaje}%`;
    }

    validarPasoActual() {
        const pasoElement = document.getElementById(`paso${this.pasoActual}`);
        const camposRequeridos = pasoElement.querySelectorAll('[required]');
        let valido = true;

        camposRequeridos.forEach(campo => {
            if (!this.validarCampo(campo)) {
                valido = false;
            }
        });

        return valido;
    }

    validarCampo(campo) {
        const valor = campo.value.trim();
        const tipo = campo.type || campo.tagName.toLowerCase();
        const id = campo.id;

        // Limpiar errores previos
        this.limpiarError(id);

        // Validaciones específicas por tipo de campo
        switch (true) {
            case (id === 'nombres' || id === 'apellidos'):
                if (valor.length < 2) {
                    this.mostrarError(id, 'Debe tener al menos 2 caracteres');
                    return false;
                }
                if (/\d/.test(valor)) {
                    this.mostrarError(id, 'No puede contener números');
                    return false;
                }
                break;

            case (id === 'ci'):
                if (valor.length < 6 || valor.length > 10) {
                    this.mostrarError(id, 'Debe tener entre 6 y 10 dígitos');
                    return false;
                }
                break;

            case (id === 'email'):
                if (!this.validarEmail(valor)) {
                    this.mostrarError(id, 'Ingrese un email válido');
                    return false;
                }
                break;

            case (id === 'telefono'):
                if (valor.length < 7 || valor.length > 8) {
                    this.mostrarError(id, 'Ingrese un número válido (7-8 dígitos)');
                    return false;
                }
                break;

            case (id === 'fecha_nacimiento'):
                if (!this.validarEdad(valor)) {
                    this.mostrarError(id, 'Debe ser mayor de 16 años');
                    return false;
                }
                break;

            case (campo.type === 'file'):
                if (!campo.files || campo.files.length === 0) {
                    this.mostrarError(id, 'Debe seleccionar un archivo');
                    return false;
                }
                break;
        }

        return true;
    }

    validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    validarEdad(fecha) {
        const fechaNacimiento = new Date(fecha);
        const hoy = new Date();
        const edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
        const mes = hoy.getMonth() - fechaNacimiento.getMonth();
        
        if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
            return edad - 1 >= 16;
        }
        return edad >= 16;
    }

    mostrarError(campoId, mensaje) {
        const errorElement = document.getElementById(`error-${campoId}`);
        if (errorElement) {
            errorElement.textContent = mensaje;
            errorElement.style.display = 'block';
            
            // Resaltar campo con error
            const campo = document.getElementById(campoId);
            campo.style.borderColor = '#e74c3c';
        }
    }

    limpiarError(campoId) {
        const errorElement = document.getElementById(`error-${campoId}`);
        if (errorElement) {
            errorElement.style.display = 'none';
            
            const campo = document.getElementById(campoId);
            campo.style.borderColor = '#ecf0f1';
        }
    }

    mostrarErroresPasoActual() {
        const pasoElement = document.getElementById(`paso${this.pasoActual}`);
        const camposRequeridos = pasoElement.querySelectorAll('[required]');
        
        camposRequeridos.forEach(campo => {
            this.validarCampo(campo);
        });

        // Scroll al primer error
        const primerError = pasoElement.querySelector('.mensaje-error[style*="display: block"]');
        if (primerError) {
            primerError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    guardarPasoActual() {
        const pasoElement = document.getElementById(`paso${this.pasoActual}`);
        const datosPaso = this.obtenerDatosPaso(pasoElement);
        this.datosFormulario = { ...this.datosFormulario, ...datosPaso };
        
        // Guardar en localStorage
        localStorage.setItem('inscripcionParcial', JSON.stringify({
            datos: this.datosFormulario,
            pasoActual: this.pasoActual
        }));
    }

    obtenerDatosPaso(pasoElement) {
        const datos = {};
        const inputs = pasoElement.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            if (input.type === 'file') {
                if (input.files && input.files[0]) {
                    datos[input.name] = {
                        nombre: input.files[0].name,
                        tamaño: input.files[0].size,
                        tipo: input.files[0].type
                    };
                }
            } else {
                datos[input.name] = input.value;
            }
        });

        return datos;
    }

    cargarProgresoGuardado() {
        const progresoGuardado = localStorage.getItem('inscripcionParcial');
        if (progresoGuardado) {
            const { datos, pasoActual } = JSON.parse(progresoGuardado);
            this.datosFormulario = datos;
            this.pasoActual = pasoActual || 1;
            this.mostrarPaso();
            this.actualizarProgreso();
            this.rellenarCamposGuardados();
        }
    }

    rellenarCamposGuardados() {
        for (const [key, value] of Object.entries(this.datosFormulario)) {
            const campo = document.querySelector(`[name="${key}"]`);
            if (campo && value && typeof value === 'string') {
                campo.value = value;
            }
        }
    }

    async enviarFormulario() {
        if (!this.validarPasoActual()) {
            this.mostrarErroresPasoActual();
            return;
        }

        // Validar términos y condiciones
        const terminos = document.getElementById('acepto_terminos');
        if (!terminos.checked) {
            this.mostrarError('terminos', 'Debe aceptar los términos y condiciones');
            return;
        }

        // Mostrar loading
        const btnEnviar = document.getElementById('btnEnviar');
        const textoOriginal = btnEnviar.textContent;
        btnEnviar.textContent = 'Enviando...';
        btnEnviar.disabled = true;

        try {
            // Simular envío al servidor
            await this.simularEnvioServidor();
            
            // Mostrar confirmación
            this.mostrarConfirmacion();
            
            // Limpiar localStorage
            localStorage.removeItem('inscripcionParcial');
            
        } catch (error) {
            console.error('Error al enviar el formulario:', error);
            alert('❌ Error al enviar el formulario. Por favor, intente nuevamente.');
        } finally {
            btnEnviar.textContent = textoOriginal;
            btnEnviar.disabled = false;
        }
    }

    simularEnvioServidor() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simular éxito 90% del tiempo
                if (Math.random() > 0.1) {
                    resolve();
                } else {
                    reject(new Error('Error de conexión'));
                }
            }, 2000);
        });
    }

    mostrarConfirmacion() {
        const modal = document.getElementById('modalConfirmacion');
        const modalBody = document.getElementById('modalConfirmacionBody');
        
        // Generar número de seguimiento
        const numeroSeguimiento = 'INCOS-' + Date.now().toString().slice(-6);
        
        modalBody.innerHTML = `
            <div class="confirmacion-content">
                <div class="confirmacion-icon">✅</div>
                <h2>¡Inscripción Exitosa!</h2>
                <p>Tu inscripción ha sido procesada correctamente.</p>
                
                <div class="info-confirmacion">
                    <div class="info-item">
                        <strong>Número de Seguimiento:</strong>
                        <span>${numeroSeguimiento}</span>
                    </div>
                    <div class="info-item">
                        <strong>Próximo Paso:</strong>
                        <span>Revisa tu email para el código de pago</span>
                    </div>
                </div>
                
                <div class="acciones-confirmacion">
                    <button class="btn-secundario" onclick="cerrarModal()">Cerrar</button>
                    <button class="btn-principal" onclick="imprimirComprobante('${numeroSeguimiento}')">
                        📄 Imprimir Comprobante
                    </button>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    }
}

// Funciones globales
function siguientePaso(paso) {
    formularioInscripcion.siguientePaso(paso);
}

function anteriorPaso(paso) {
    formularioInscripcion.anteriorPaso(paso);
}

function validarCampo(campo, tipo) {
    return formularioInscripcion.validarCampo(campo);
}

function validarArchivo(archivoInput, maxSizeMB) {
    const archivo = archivoInput.files[0];
    if (!archivo) return true;

    const maxSize = maxSizeMB * 1024 * 1024; // Convertir a bytes
    const tiposPermitidos = ['image/jpeg', 'image/png', 'application/pdf'];

    if (archivo.size > maxSize) {
        formularioInscripcion.mostrarError(archivoInput.id, `El archivo debe ser menor a ${maxSizeMB}MB`);
        archivoInput.value = '';
        return false;
    }

    if (!tiposPermitidos.includes(archivo.type)) {
        formularioInscripcion.mostrarError(archivoInput.id, 'Solo se permiten archivos JPG, PNG o PDF');
        archivoInput.value = '';
        return false;
    }

    formularioInscripcion.limpiarError(archivoInput.id);
    return true;
}

function actualizarInfoCarrera() {
    const selectCarrera = document.getElementById('carrera');
    const infoCarrera = document.getElementById('info-carrera');
    const detallesCarrera = document.getElementById('detalles-carrera');
    
    if (selectCarrera.value) {
        const carrera = selectCarrera.options[selectCarrera.selectedIndex].text;
        
        // Información simulada de carreras
        const infoCarreras = {
            'informatica': {
                duracion: '3 años',
                turnos: 'Mañana, Tarde, Noche',
                perfil: 'Desarrollo de software y administración de sistemas'
            },
            'contabilidad': {
                duracion: '3 años',
                turnos: 'Mañana, Tarde',
                perfil: 'Gestión contable y financiera'
            },
            'administracion': {
                duracion: '3 años',
                turnos: 'Mañana, Noche',
                perfil: 'Gestión empresarial y administrativa'
            },
            'electronica': {
                duracion: '3 años',
                turnos: 'Tarde, Noche',
                perfil: 'Sistemas electrónicos y automatización'
            }
        };
        
        const info = infoCarreras[selectCarrera.value];
        if (info) {
            detallesCarrera.innerHTML = `
                <p><strong>Duración:</strong> ${info.duracion}</p>
                <p><strong>Turnos disponibles:</strong> ${info.turnos}</p>
                <p><strong>Perfil del egresado:</strong> ${info.perfil}</p>
            `;
            infoCarrera.style.display = 'block';
        }
    } else {
        infoCarrera.style.display = 'none';
    }
}

function cerrarModal() {
    document.getElementById('modalConfirmacion').style.display = 'none';
}

function imprimirComprobante(numeroSeguimiento) {
    alert(`🖨️ Comprobante ${numeroSeguimiento} listo para imprimir\n(En una implementación real, esto generaría un PDF)`);
}

// Inicializar el formulario cuando se cargue la página
let formularioInscripcion;
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('formInscripcion')) {
        formularioInscripcion = new FormularioInscripcion();
    }
});