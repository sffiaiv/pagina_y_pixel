document.querySelector("#contacto-main form").addEventListener("submit", function(e) {
    e.preventDefault();
    const mensaje = document.getElementById("mensaje-contacto");
    mensaje.style.display = "block";
    mensaje.textContent = "¡Mensaje enviado! Te responderemos pronto.";
    this.reset();
});
//mensaje de suscripcion
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-suscripcion");
    const mensaje = document.getElementById("mensaje-suscripcion");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        mensaje.textContent = "¡Gracias por suscribirte!";
    });

});