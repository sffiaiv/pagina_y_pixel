//mensaje de suscripcion
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-suscripcion");
    const mensaje = document.getElementById("mensaje-suscripcion");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        mensaje.textContent = "¡Gracias por suscribirte!";
    });

});