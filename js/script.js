// Algoritmos de Cifrado
class CifradoCesar {
    cifrar(texto, desplazamiento) {
        return this.procesarTexto(texto, desplazamiento);
    }

    descifrar(texto, desplazamiento) {
        return this.procesarTexto(texto, -desplazamiento);
    }

    procesarTexto(texto, desplazamiento) {
        let resultado = "";
        for (let i = 0; i < texto.length; i++) {
            let caracter = texto[i];
            if (caracter.match(/[a-z]/i)) {
                let base = caracter === caracter.toUpperCase() ? 65 : 97;
                let nuevoCaracter = String.fromCharCode(
                    ((caracter.charCodeAt(0) - base + desplazamiento + 26) % 26) + base
                );
                resultado += nuevoCaracter;
            } else {
                resultado += caracter;
            }
        }
        return resultado;
    }
}

class CifradoAtbash {
    cifrar(texto) {
        return this.procesarTexto(texto);
    }

    descifrar(texto) {
        return this.procesarTexto(texto);
    }

    procesarTexto(texto) {
        let resultado = "";
        for (let i = 0; i < texto.length; i++) {
            let caracter = texto[i];
            if (caracter.match(/[a-z]/i)) {
                let base = caracter === caracter.toUpperCase() ? 65 : 97;
                let nuevoCaracter = String.fromCharCode(
                    'Z'.charCodeAt(0) - (caracter.charCodeAt(0) - base)
                );
                if (!caracter.match(/[A-Z]/)) {
                    nuevoCaracter = nuevoCaracter.toLowerCase();
                }
                resultado += nuevoCaracter;
            } else {
                resultado += caracter;
            }
        }
        return resultado;
    }
}

class CifradoVigenere {
    cifrar(texto, clave) {
        return this.procesarTexto(texto, clave, true);
    }

    descifrar(texto, clave) {
        return this.procesarTexto(texto, clave, false);
    }

    procesarTexto(texto, clave, cifrar) {
        clave = clave.toUpperCase();
        let resultado = "";
        let claveIndex = 0;

        for (let i = 0; i < texto.length; i++) {
            let caracter = texto[i];
            if (caracter.match(/[a-z]/i)) {
                let base = caracter === caracter.toUpperCase() ? 65 : 97;
                let desplazamiento = clave[claveIndex % clave.length].charCodeAt(0) - 65;
                
                if (!cifrar) {
                    desplazamiento = 26 - desplazamiento;
                }

                let nuevoCaracter = String.fromCharCode(
                    ((caracter.charCodeAt(0) - base + desplazamiento + 26) % 26) + base
                );
                resultado += nuevoCaracter;
                claveIndex++;
            } else {
                resultado += caracter;
            }
        }
        return resultado;
    }
}

// Controladores de la interfaz
class CifradoApp {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.actualizarControles();
    }

    bindEvents() {
        // Selector de algoritmo
        document.getElementById('selectAlgoritmo').addEventListener('change', () => {
            this.actualizarControles();
        });

        // Botón procesar
        document.getElementById('btnProcesar').addEventListener('click', () => {
            this.procesarTexto();
        });

        // Botón limpiar
        document.getElementById('btnLimpiar').addEventListener('click', () => {
            this.limpiarTodo();
        });
    }

    actualizarControles() {
        const algoritmo = document.getElementById('selectAlgoritmo').value;
        const panelDesplazamiento = document.getElementById('panelDesplazamiento');
        const panelClave = document.getElementById('panelClave');

        // Mostrar/ocultar controles según el algoritmo
        if (algoritmo === 'cesar') {
            panelDesplazamiento.classList.remove('hidden');
            panelClave.classList.add('hidden');
        } else if (algoritmo === 'vigenere') {
            panelDesplazamiento.classList.add('hidden');
            panelClave.classList.remove('hidden');
        } else {
            panelDesplazamiento.classList.add('hidden');
            panelClave.classList.add('hidden');
        }
    }

    procesarTexto() {
        const texto = document.getElementById('inputTexto').value.trim();
        const algoritmo = document.getElementById('selectAlgoritmo').value;
        const accion = document.querySelector('input[name="accion"]:checked').value;

        // Validaciones
        if (!texto) {
            this.mostrarError('Por favor, ingresa un texto para procesar.');
            return;
        }

        try {
            let textoProcesado = '';
            let infoAlgoritmo = '';
            let infoAccion = '';

            switch (algoritmo) {
                case 'cesar':
                    const desplazamiento = parseInt(document.getElementById('inputDesplazamiento').value);
                    if (isNaN(desplazamiento) || desplazamiento < 1 || desplazamiento > 25) {
                        throw new Error('El desplazamiento debe ser un número entre 1 y 25');
                    }
                    const cesar = new CifradoCesar();
                    textoProcesado = accion === 'cifrar' 
                        ? cesar.cifrar(texto, desplazamiento) 
                        : cesar.descifrar(texto, desplazamiento);
                    infoAlgoritmo = `Algoritmo: César | Desplazamiento: ${desplazamiento}`;
                    break;

                case 'atbash':
                    const atbash = new CifradoAtbash();
                    textoProcesado = accion === 'cifrar' 
                        ? atbash.cifrar(texto) 
                        : atbash.descifrar(texto);
                    infoAlgoritmo = 'Algoritmo: Atbash | Método: Inversión alfabética';
                    break;

                case 'vigenere':
                    const clave = document.getElementById('inputClave').value.trim();
                    if (!clave) {
                        throw new Error('Por favor, ingresa una clave para Vigenère');
                    }
                    if (!clave.match(/^[a-zA-Z]+$/)) {
                        throw new Error('La clave debe contener solo letras');
                    }
                    const vigenere = new CifradoVigenere();
                    textoProcesado = accion === 'cifrar' 
                        ? vigenere.cifrar(texto, clave) 
                        : vigenere.descifrar(texto, clave);
                    infoAlgoritmo = `Algoritmo: Vigenère | Clave: ${clave}`;
                    break;
            }

            infoAccion = `Acción: ${accion === 'cifrar' ? 'Cifrado' : 'Descifrado'}`;

            // Mostrar resultados
            this.mostrarResultados(texto, textoProcesado, infoAlgoritmo, infoAccion);

        } catch (error) {
            this.mostrarError(error.message);
        }
    }

    mostrarResultados(original, procesado, infoAlgo, infoAccion) {
        document.getElementById('resultadoOriginal').textContent = original;
        document.getElementById('resultadoProcesado').textContent = procesado;
        document.getElementById('infoAlgoritmo').textContent = infoAlgo;
        document.getElementById('infoAccion').textContent = infoAccion;

        const panelResultado = document.getElementById('panelResultado');
        panelResultado.classList.remove('hidden');

        // Scroll suave a resultados
        panelResultado.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    mostrarError(mensaje) {
        alert('❌ Error: ' + mensaje);
    }

    limpiarTodo() {
        document.getElementById('inputTexto').value = '';
        document.getElementById('inputDesplazamiento').value = '3';
        document.getElementById('inputClave').value = '';
        document.querySelector('input[name="accion"][value="cifrar"]').checked = true;
        
        const panelResultado = document.getElementById('panelResultado');
        panelResultado.classList.add('hidden');
    }
}

// Inicializar la aplicación cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    new CifradoApp();
});