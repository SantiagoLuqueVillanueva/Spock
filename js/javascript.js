let victorias = 0;
let derrotas = 0;
let empates = 0;

document.addEventListener('DOMContentLoaded', () => {
    inicializarJuego();
});

/**
 * @brief Inicializa el juego configurando los elementos, estados y eventos necesarios.
 *
 * Esta función prepara todo lo necesario para que el juego pueda comenzar,
 * incluyendo la configuración de la interfaz, los valores iniciales de los
 * jugadores y la vinculación de eventos a los controles.
 *
 * @return {void} No devuelve ningún valor.
 */
function inicializarJuego() {
    try {
        setTimeout(() => {
            const contenedor = document.querySelector('main');
            if (contenedor) contenedor.style.opacity = '1';
        }, 100);

        inicializarTooltips();

        const btnPiedra = document.getElementById('btn-piedra');
        
        btnPiedra.addEventListener('click', () => {
            jugar('piedra');
        });

        const btnPapel = document.getElementById('btn-papel');

        btnPapel.addEventListener('click', () => {
            jugar('papel');
        });

        const btnTijera = document.getElementById('btn-tijera');

        btnTijera.addEventListener('click', () => {
            jugar('tijera');
        });

        const btnLagarto = document.getElementById('btn-lagarto');

        btnLagarto.addEventListener('click', () => {
            jugar('lagarto');
        })

        const btnSpock = document.getElementById('btn-spock');

        btnSpock.addEventListener('click', () => {
            jugar('spock');
        });

        const btnReinicio = document.getElementById('btn-reiniciar');

        btnReinicio.addEventListener('click', () => {
            resetearJuego();
        });

        const btnReglas = document.getElementById('btn-reglas');

        btnReglas.addEventListener('click', () => {
            mostrarReglas();
        });

    } catch (error) {
        console.error("Hubo un error al inicializar el juego:", error);
    }
}

/**
* @brief Ejecuta una ronda del juego con la elección del usuario.
*
* Esta función realiza los siguientes pasos:
* 1. Reinicia los displays del juego.
* 2. Genera la elección de la CPU de forma aleatoria.
* 3. Muestra la elección del usuario y de la CPU con animaciones.
* 4. Calcula el resultado de la ronda.
* 5. Muestra el resultado y actualiza los contadores correspondientes.
*
* @param {string} eleccionUsuario - La elección realizada por el usuario (por ejemplo: "piedra", "papel",
"tijera"...).
* @return {void} No devuelve ningún valor.
*/
function jugar(eleccionUsuario) {
    try {
        reiniciarDisplays();

        const eleccionCPU = obtenerEleccionCPU();

        const cajaUsuario = document.getElementById('display-usuario');
        const cajaCpu = document.getElementById('display-cpu');

        mostrarEleccion(cajaUsuario, eleccionUsuario, 'JUGADOR');

        mostrarEleccion(cajaCpu, eleccionCPU, 'CPU');

        const resultadoBatalla = calcularResultadoJugada(eleccionUsuario, eleccionCPU);

        mostrarResultadoJugada(resultadoBatalla, eleccionUsuario, eleccionCPU);

    } catch (error) {
        console.error("Hubo un error durante la jugada: ", error);
    }
}

/**
* @brief Genera aleatoriamente la elección de la CPU.
*
* Esta función selecciona una opción al azar entre las disponibles y la devuelve.
*
* @return {string} La elección de la CPU (por ejemplo: "piedra", "papel" o "tijera"...).
*/
function obtenerEleccionCPU() {
    const opciones = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];

    const indiceAleatorio = Math.floor(Math.random() * opciones.length);

    return opciones[indiceAleatorio];
}

/** 
* @brief Muestra la elección de un jugador (jugador humano o CPU) en un display con icono y texto.
*
* Esta función limpia el contenido del display, aplica la clase
* para animación/estilo y agrega los elementos que representan
* la jugada seleccionada (emoji y texto) del jugador indicado.
*
* @param {HTMLElement} display - El contenedor donde se mostrará la elección.
* @param {string} eleccion - La clave de la elección (por ejemplo: "piedra", "papel", "tijera"...).
* @param {string} jugador - Nombre del jugador que realizó la elección (por ejemplo: "JUGADOR" o "CPU").
* @return {void} No devuelve ningún valor.
*/
function mostrarEleccion(display, eleccion, jugador) {
    const emojis = {
        piedra: '🪨',
        papel: '📄',
        tijera: '✂️',
        lagarto: '🦎',
        spock: '🖖'
    };

    display.classList.add('active');

    display.innerHTML = `
        <div class="icono-jugada-grande">${emojis[eleccion]}</div>
        <div class="texto-jugada">${eleccion.toUpperCase()}</div>
    `;
}

/**
* @brief Reinicia los displays del juego a su estado inicial.
*
* Esta función restablece el contenido de los displays del usuario y de la CPU,
* elimina cualquier clase de animación activa y restablece el mensaje de resultado
* al texto predeterminado "¡Batalla!".
*
* @return {void} No devuelve ningún valor.
*/
function reiniciarDisplays() {
    document.getElementById('mensaje-batalla').textContent = '¡Batalla!';

    const displayUsuario = document.getElementById('display-usuario');

    displayUsuario.innerHTML = '<span class="placeholder">?</span>';
    displayUsuario.className = 'mostrar-jugada';

    const displayCpu = document.getElementById('display-cpu');

    displayCpu.innerHTML = '<span class="placeholder">?</span>';
    displayCpu.className = 'mostrar-jugada';
}

/**
* @brief Calcula el resultado de una ronda entre el usuario y la CPU.
*
* Esta función compara la elección del usuario con la elección de la CPU
* y determina si la ronda termina en victoria, derrota o empate según
* las reglas del juego.
*
* @param {string} usuario - La elección del usuario (por ejemplo: "piedra", "papel", "tijera"...).
* @param {string} cpu - La elección de la CPU (por ejemplo: "piedra", "papel", "tijera"...).
* @return {string} El resultado de la ronda: "victoria", "derrota" o "empate".
*/
function calcularResultadoJugada(usuario, cpu) {
    const reglas = {
    piedra: ['tijera', 'lagarto'],
    papel: ['piedra', 'spock'],
    tijera: ['papel', 'lagarto'],
    lagarto: ['papel', 'spock'],
    spock: ['tijera', 'piedra']
    };

    if (usuario === cpu) {
        return 'empate';
    } else if (reglas[usuario].includes(cpu)) {
        return 'victoria';
    } else {
        return 'derrota';
    }
}

/**
* @brief Muestra el resultado de una ronda en la interfaz del juego.
*
* Esta función actualiza el mensaje de resultado según si el usuario ganó,
* perdió o empató, aplica la clase correspondiente para estilos y
* actualiza los contadores de victorias, derrotas o empates.
*
* @param {string} resultado - Resultado de la ronda: "victoria", "derrota" o "empate".
* @param {string} usuario - Elección del usuario (por ejemplo: "piedra", "papel", "tijera"...).
* @param {string} cpu - Elección de la CPU (por ejemplo: "piedra", "papel", "tijera"...).
* @return {void} No devuelve ningún valor.
 */
function mostrarResultadoJugada(resultado, usuario, cpu) {
    const cajaMensaje = document.getElementById('mensaje-batalla');

    cajaMensaje.className = 'mensaje-resultado';

    if (resultado === 'victoria') {
        cajaMensaje.textContent = `¡Ganaste! ${usuario.toUpperCase()} vence a ${cpu.toUpperCase()}`;
        cajaMensaje.classList.add('ganador');
        victorias++;

    } else if (resultado === 'derrota') {
        cajaMensaje.textContent = `¡Perdiste! ${cpu.toUpperCase()} vence a ${usuario.toUpperCase()}`;
        cajaMensaje.classList.add('perdedor');
        derrotas++;
    } else {
        cajaMensaje.textContent = `¡Empate!`;
        cajaMensaje.classList.add('empate');
        empates++;
    }

    actualizarContadores();
}

/**
* @brief Actualiza los contadores de victorias, derrotas y empates en la interfaz.
*
* Esta función refleja los valores actuales de las variables globales
* `victorias`, `derrotas` y `empates` en los elementos del DOM correspondientes.
*
* @return {void} No devuelve ningún valor.
 */
function actualizarContadores() {
    document.getElementById('contador-victorias').textContent = victorias;
    document.getElementById('contador-derrotas').textContent = derrotas;
    document.getElementById('contador-empates').textContent = empates;
}


/**
* @brief Inicializa los tooltips de los botones de elección.
*
* Esta función recorre todos los botones de elección, obtiene la jugada
* asociada a cada uno y configura el atributo `title` para mostrar
* un tooltip indicando qué opciones vence esa jugada.
*
* @return {void} No devuelve ningún valor.
 */
function inicializarTooltips() {
    const mensajesAyuda = {
        piedra: 'Piedra aplasta Tijera y aplasta Lagarto',
        papel: 'Papel envuelve Piedra y desautoriza Spock',
        tijera: 'Tijera corta Papel y decapita Lagarto',
        lagarto: 'Lagarto envenena Spock y devora Papel',
        spock: 'Spock rompe Tijera y vaporiza Piedra'
    };

    const botones = document.querySelectorAll('.boton-eleccion-jugada');

    botones.forEach(boton => {
        const jugada = boton.id.replace('btn-', '');
        
        boton.title = mensajesAyuda[jugada];
    });
}

/**
* @brief Muestra las reglas completas del juego en la consola.
*
* Esta función imprime un resumen de todas las reglas del juego,
* indicando qué jugada vence a cuáles otras.
*
* @return {void} No devuelve ningún valor.
*/
function mostrarReglas() {
    console.log("--- REGLAS DEL JUEGO ---");
    console.log("Piedra aplasta Tijera y aplasta Lagarto");
    console.log("Papel envuelve Piedra y desautoriza Spock");
    console.log("Tijera corta Papel y decapita Lagarto");
    console.log("Lagarto envenena Spock y devora Papel");
    console.log("Spock rompe Tijera y vaporiza Piedra");
    console.log("------------------------");
}

/**
* @brief Reinicia el juego a su estado inicial.
*
* Esta función realiza las siguientes acciones:
* - Restablece los contadores de victorias, derrotas y empates a cero.
* - Reinicia los displays del juego.
* - Actualiza los contadores en la interfaz.
* - Muestra un mensaje temporal indicando que el juego ha sido reiniciado.
*
* @return {void} No devuelve ningún valor.
*/
function resetearJuego() {
    victorias = 0;
    derrotas = 0;
    empates = 0;

    reiniciarDisplays();
    actualizarContadores();

    const cajaMensaje = document.getElementById('mensaje-batalla');
    cajaMensaje.textContent = '¡Juego reiniciado!';
    cajaMensaje.className = 'mensaje-resultado';
}

/**
* @brief Maneja las pulsaciones de teclas para jugar o reiniciar el juego.
*
* Este listener escucha los eventos de teclado (`keydown`) y realiza las siguientes acciones:
* - Asocia las teclas numéricas '1' a '5' a las elecciones del juego: "piedra", "papel", "tijera", "lagarto"
* - La tecla 'r' reinicia el juego.
* - La tecla 's' muestra las reglas del juego.
*
* @param {KeyboardEvent} event - El evento de pulsación de tecla.
 */
document.addEventListener('keydown', (event) => {
    const tecla = event.key.toLowerCase();

    if (tecla === '1') {
        jugar('piedra');
    } else if (tecla === '2') {
        jugar('papel');
    } else if (tecla === '3') {
        jugar('tijera');
    } else if (tecla === '4') {
        jugar('lagarto');
    } else if (tecla === '5') {
        jugar('spock');
    } else if (tecla === 'r') {
        resetearJuego();
    } else if (tecla === 's') {
        mostrarReglas();
    }
});