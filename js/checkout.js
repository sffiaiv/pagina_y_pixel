const carrito = JSON.parse(localStorage.getItem("carrito") || []);
const resumenItems = document.getElementById("resumen-items");
const resumenTotal = document.getElementById("resumen-total-precio");
const btnConfirmar = document.getElementById("btn-confirmar");
const mensajeExito = document.getElementById("mensaje-exito");
const formulario = document.getElementById("formulario-checkout");
const contadorCarrito = document.getElementById("contador-carrito");
function mostrarResumen(){
    if(carrito.length===0){
        resumenItems.innerHTMl ="<p>No hay libros en el carrito. </p>";
        return;
    }
    let total =0; 
    carrito.forEach(function(item){
        const div = document.createElement("div");
        div.className = "resumen-item";
        div.innerHTML = `
        <span>${item.titulo} x ${item.cantidad}</span>
        <span>${item.precio * item.cantidad} Gs</span>
        `;
        resumenItems.appendChild(div);
        total += item.precio * item.cantidad; 
    });
    resumenTotal.textContent = total;
}
function actualizarContador() {
    const total = carrito.reduce(function(suma, item) {
        return suma + item.cantidad;
    }, 0);
    contadorCarrito.textContent = total;
}
btnConfirmar.addEventListener("click", function() {
    const nombreValido = validarLetras(
        document.getElementById("nombre"), "error-nombre");
    const apellidoValido = validarLetras(
        document.getElementById("apellido"), "error-apellido");
    const emailValido = validarEmail(
        document.getElementById("email"), "error-email");
    const telefonoValido = validarTelefono(
        document.getElementById("telefono"), "error-telefono");

    if (!nombreValido || !apellidoValido || !emailValido || !telefonoValido) {
        return;
    }

    localStorage.removeItem("carrito");
    formulario.classList.add("oculto");
    mensajeExito.classList.remove("oculto");
});
mostrarResumen();
actualizarContador();
//mensaje de suscripcion
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-suscripcion");
    const mensaje = document.getElementById("mensaje-suscripcion");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        mensaje.textContent = "¡Gracias por suscribirte!";
    });

});
function validarLetras(input, errorId){
    const valor = input.value.trim();
    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor);
    const error = document.getElementById(errorId);
    if(valor === ""){
        mostrarError(input, error, "Este campo es obligatorio");
        return false;
    }
    if(!soloLetras){
        mostrarError(input, error, "Solo se permiten letras.");
        return false;
    }
    limpiarError(input,error);
    return true;
}

function validarEmail(input,errorId){
    const valor = input.value.trim();
    const formatoEmail= /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    const error = document.getElementById(errorId);
    if (valor === "") {
        mostrarError(input, error, "El email es obligatorio.");
        return false;
    }
    if (!formatoEmail) {
        mostrarError(input, error, "Ingresá un email válido. Ej: nombre@email.com");
        return false;
    }
    limpiarError(input, error);
    return true;
}
//validando telefono
function validarTelefono(input,errorId){
    const valor = input.value.trim()
    const soloNumeros = /^[0-9\s]+$/.test(valor);
    const error = document.getElementById(errorId);
    if (valor === "") {
        limpiarError(input, error);
        return true; // teléfono es opcional
    }
    if (!soloNumeros) {
        mostrarError(input, error, "Solo se permiten números.");
        return false;
    }
    if(valor.replace(/\s/g, "").length< 7){
        mostrarError(input,error, "El telefono debe tener al menos 7 digitos.");
        return false;
    }
    limpiarError(input, error);
    return true;
}

function mostrarError(input,errorSpan, mensaje){
    input.classList.add("invalido");
    input.classList.remove("valido");
    errorSpan.textContent = mensaje;
    errorSpan.classList.add("visible");
}
function limpiarError(input,errorSpan){
    input.classList.remove("invalido");
    input.classList.add("valido");
    errorSpan.textContent = "";
    errorSpan.classList.remove("visible");
}
document.getElementById("nombre").addEventListener("input", function() {
    validarLetras(this, "error-nombre");
});

document.getElementById("apellido").addEventListener("input", function() {
    validarLetras(this, "error-apellido");
});

document.getElementById("email").addEventListener("input", function() {
    validarEmail(this, "error-email");
});

document.getElementById("telefono").addEventListener("input", function() {
    validarTelefono(this, "error-telefono");
});