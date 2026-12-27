const listaCarrito =document.getElementById("lista-carrito");
const totalPrecio = document.getElementById("total-precio");
const contadorCarrito = document.getElementById("contador-carrito");
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
function mostrarCarrito(){
    listaCarrito.innerHTML="";
    if(carrito.length===0){
        listaCarrito.innerHTML=`
        <div class="carrito-vacio">
            <p>Ups!</p>
            <h3>Tu carrito está vacío</h3>
            <p>Todavía no agregaste ningún libro.</p>
            <a href="index.html"><button class="btn-seguir">Ver libros</button></a>
        </div>
    `;
        totalPrecio.textContent ="0";
        return;
    }
    //mostrando
carrito.forEach(function(item, indice){
    const div = document.createElement("div");
    div.className="item-carrito";
    div.innerHTML=`
    <img src="${item.imagen}" alt="${item.titulo}">
            <div class="item-info">
                <h3>${item.titulo}</h3>
                <p>${item.autor}</p>
                <p>${item.precio} Gs</p>
            </div>
            <div class="item-cantidad">
                <button class="btn-restar" data-indice="${indice}">-</button>
                <span>${item.cantidad}</span>
                <button class="btn-sumar" data-indice="${indice}">+</button>
            </div>
            <p class="item-subtotal">${item.precio * item.cantidad} Gs</p>
            <button class="btn-eliminar" data-indice="${indice}">X</button>
        `;
    listaCarrito.appendChild(div);
});
//total 
calcularTotal();
actualizarContador();
}
function calcularTotal(){
    const total = carrito.reduce(function(suma,item){
        return suma + (item.precio * item.cantidad);
    },0);
    totalPrecio.textContent =total;
    }
function actualizarContador() {
    const total = carrito.reduce(function(suma, item) {
        return suma + item.cantidad;
    }, 0);
    contadorCarrito.textContent = total;
}
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}
//evento de los botones 
listaCarrito.addEventListener("click",function(evento){
    const indice = evento.target.dataset.indice;

    if(evento.target.classList.contains("btn-sumar")){
        carrito[indice].cantidad+=1;
    }
    if(evento.target.classList.contains("btn-restar")){
        carrito[indice].cantidad-=1;
        if(carrito[indice].cantidad===0){
            carrito.splice(indice, 1);
        }
    }
    if(evento.target.classList.contains("btn-eliminar")){
        carrito.splice(indice,1);
    }
    
    guardarCarrito();
    actualizarContador();
    mostrarCarrito();
});
document.getElementById("btn-vaciar").addEventListener("click", function() {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
});
mostrarCarrito();
//mensaje de suscripcion
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-suscripcion");
    const mensaje = document.getElementById("mensaje-suscripcion");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        mensaje.textContent = "¡Gracias por suscribirte!";
    });

});