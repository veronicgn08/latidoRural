// Seleccionamos los elementos del DOM
let formulario = document.querySelector("#formularioSolicitud");
let selectorServicio = document.querySelector("#servicio");
let selectorModalidad = document.querySelector("#modalidad");
let mensajeConfirmacion = document.querySelector("#mensajeConfirmacion");
let detalleConfirmacion = document.querySelector("#detalleConfirmacion");
let botonNuevaSolicitud = document.querySelector("#botonNuevaSolicitud");
let botonesTarjeta = document.querySelectorAll(".boton-tarjeta");

// Función para actualizar las modalidades según el servicio seleccionado
function actualizarModalidades(servicioElegido) {
    if (servicioElegido === "Mayores Digitales") {
        selectorModalidad.innerHTML =
            '<option value="Sesiones individuales a domicilio">Sesiones individuales a domicilio</option>' +
            '<option value="Talleres grupales en el pueblo">Talleres grupales en el pueblo</option>' +
            '<option value="Bono de acompañamiento continuo">Bono de acompañamiento continuo</option>';
    } else if (servicioElegido === "Hogar Conectado") {
        selectorModalidad.innerHTML =
            '<option value="Pack Conectividad Esencial">Pack Conectividad Esencial</option>' +
            '<option value="Pack Tranquilidad y Confort">Pack Tranquilidad y Confort</option>';
    } else if (servicioElegido === "Casa Viva") {
        selectorModalidad.innerHTML =
            '<option value="Plan Mantenimiento Periódico">Plan Mantenimiento Periódico</option>' +
            '<option value="Plan Puesta a Punto Integral">Plan Puesta a Punto Integral</option>';
    }
}

// Al cambiar el desplegable de servicio, actualizamos sus modalidades
selectorServicio.onchange = function () {
    actualizarModalidades(selectorServicio.value);
};

// Al pulsar el botón de cualquiera de las 3 tarjetas, bajamos al formulario y marcamos ese servicio
botonesTarjeta.forEach(function (boton) {
    boton.onclick = function () {
        let servicioTarjeta = boton.getAttribute("data-servicio");
        selectorServicio.value = servicioTarjeta;
        actualizarModalidades(servicioTarjeta);
        document.querySelector("#contacto").scrollIntoView();
    };
});

// Al enviar el formulario, ocultamos el formulario y mostramos la confirmación
formulario.onsubmit = function () {
    let nombre = document.querySelector("#nombre").value;
    let pueblo = document.querySelector("#pueblo").value;
    let telefono = document.querySelector("#telefono").value;
    let servicio = selectorServicio.value;
    let modalidad = selectorModalidad.value;

    detalleConfirmacion.textContent =
        "Gracias, " + nombre + ". Hemos registrado tu interés en " + servicio +
        " (" + modalidad + ") para " + pueblo +
        ". Te llamaremos pronto al " + telefono + ".";

    formulario.style.display = "none";
    mensajeConfirmacion.style.display = "block";

    return false;
};

// Botón para volver a mostrar el formulario limpio
botonNuevaSolicitud.onclick = function () {
    formulario.reset();
    actualizarModalidades("Mayores Digitales");
    mensajeConfirmacion.style.display = "none";
    formulario.style.display = "block";
};