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
:root{--bg:#fffafc;--surf:#fff;--tint:#fdeef4;--ink:#2e1238;--mute:#5d4a66;--plum:#4a1259;--pink:#c4245f;--orchid:#8a2fa6;--line:#ecd3e0;--fs:18px;
box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#1b0f21;--surf:#271430;--tint:#33173d;--ink:#f8ecf5;--mute:#cbb5d3;--plum:#f1c9ff;--pink:#ff7aa8;--orchid:#d79af0;--line:#4a2a57;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#1b0f21;--surf:#271430;--tint:#33173d;--ink:#f8ecf5;--mute:#cbb5d3;--plum:#f1c9ff;--pink:#ff7aa8;--orchid:#d79af0;--line:#4a2a57;color-scheme:dark}
html{scroll-padding-top:env(safe-area-inset-top,0px);scroll-behavior:smooth}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 var(--fs)/1.6 "Nunito Sans",system-ui,sans-serif}
h1,h2,h3{font-family:Fraunces,Georgia,serif;color:var(--plum);line-height:1.15;margin:0 0 .5em}
h1{font-size:clamp(2.2rem,6vw,3.6rem);font-weight:800}
h2{font-size:clamp(1.6rem,4vw,2.3rem);font-weight:800}
h3{font-size:1.3rem;font-weight:600}
p{margin:0 0 1em;max-width:62ch}
a{color:var(--pink)}
:focus-visible{outline:3px solid var(--pink);outline-offset:3px}
.wrap{max-width:1040px;margin:0 auto;padding:0 20px}
header{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line);padding-top:env(safe-area-inset-top,0px)}
header .wrap{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding-top:10px;padding-bottom:10px}
.brand{display:flex;align-items:center;gap:8px;font:800 1.35rem Fraunces,Georgia,serif;color:var(--plum);text-decoration:none}
nav{display:flex;gap:4px 16px;flex-wrap:wrap;margin-left:auto;align-items:center}
nav a{color:var(--ink);text-decoration:none;font-weight:600;padding:6px 2px}
nav a:hover{color:var(--pink)}
.btn{display:inline-block;background:var(--pink);color:#fff;border:0;border-radius:999px;padding:12px 24px;font:800 1rem "Nunito Sans",sans-serif;cursor:pointer;text-decoration:none}
.btn:hover{filter:brightness(1.08)}
.btn.alt{background:transparent;color:var(--plum);border:2px solid var(--plum)}
.tools button{background:var(--tint);color:var(--plum);border:1px solid var(--line);border-radius:8px;padding:4px 10px;font:800 .9rem "Nunito Sans",sans-serif;cursor:pointer}
.hero{padding:56px 0 24px}
.hero p.lead{font-size:1.25rem;color:var(--mute)}
.cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}
.pulse{display:block;width:100%;height:70px;margin:28px 0 0}
.pulse path{stroke:var(--pink);stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1400;stroke-dashoffset:1400;animation:draw 3s ease-out .3s forwards}
@keyframes draw{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.pulse path{animation:none;stroke-dashoffset:0}html{scroll-behavior:auto}}
section{padding:48px 0}
.grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.card{background:var(--surf);border:1px solid var(--line);border-radius:18px;padding:24px;display:flex;flex-direction:column}
.card .tag{font-weight:800;color:var(--orchid);font-size:.9rem}
.card ul{padding-left:1.2em;margin:0 0 1em}
.price{margin-top:auto;font:800 1.5rem Fraunces,Georgia,serif;color:var(--plum)}
.price small{font:600 .9rem "Nunito Sans",sans-serif;color:var(--mute)}
.band{background:var(--tint);border-block:1px solid var(--line)}
.steps{counter-reset:s;list-style:none;padding:0;margin:0;display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.steps li{counter-increment:s;background:var(--surf);border:1px solid var(--line);border-radius:14px;padding:18px 18px 18px 64px;position:relative}
.steps li::before{content:counter(s);position:absolute;left:16px;top:14px;width:36px;height:36px;border-radius:50%;background:var(--plum);color:var(--bg);display:grid;place-items:center;font:800 1.1rem Fraunces,serif}
.calc{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));align-items:start}
.opt{display:flex;gap:12px;align-items:flex-start;background:var(--surf);border:2px solid var(--line);border-radius:14px;padding:14px 16px;margin-bottom:12px;cursor:pointer}
.opt:has(input:checked){border-color:var(--pink)}
.opt input{width:24px;height:24px;margin-top:3px;accent-color:var(--pink)}
.total{background:var(--plum);color:var(--bg);border-radius:18px;padding:24px}
.total .n{font:800 2.2rem Fraunces,serif}
details{background:var(--surf);border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin-bottom:10px}
summary{cursor:pointer;font-weight:800;color:var(--plum)}
form{display:grid;gap:14px;max-width:560px}
label{font-weight:800;display:grid;gap:4px}
input[type=text],input[type=tel],select,textarea{font:inherit;padding:12px;border:2px solid var(--line);border-radius:10px;background:var(--surf);color:var(--ink);width:100%}
.ok{background:var(--tint);border:2px solid var(--pink);border-radius:12px;padding:14px 18px;font-weight:800}
footer{padding:32px 0 40px;border-top:1px solid var(--line);color:var(--mute);font-size:.9rem}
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