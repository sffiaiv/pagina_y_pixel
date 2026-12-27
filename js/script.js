//mostrando
const contenedor = document.getElementById("contenedor_productos");
const modal = document.getElementById("modal");
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const contadorCarrito= document.getElementById("contador-carrito");
function obtenerPuntuacion(titulo) {
    const puntuaciones = JSON.parse(localStorage.getItem("puntuaciones")) || {};
    return puntuaciones[titulo] || { total: 0, cantidad: 0 };
}

function guardarPuntuacion(titulo, estrellas) {
    const puntuaciones = JSON.parse(localStorage.getItem("puntuaciones")) || {};

    if (!puntuaciones[titulo]) {
        puntuaciones[titulo] = { total: 0, cantidad: 0 };
    }

    puntuaciones[titulo].total += estrellas;
    puntuaciones[titulo].cantidad += 1;

    localStorage.setItem("puntuaciones", JSON.stringify(puntuaciones));
}

function crearEstrellas(libro, contenedorEstrellas) {
    const datos = obtenerPuntuacion(libro.titulo);
    const promedio = datos.cantidad > 0 
        ? (datos.total / datos.cantidad).toFixed(1) 
        : 0;
    const promedioRedondeado = Math.round(promedio);

    contenedorEstrellas.innerHTML = "";

    for (let i = 1; i <= 5; i++) {
        const estrella = document.createElement("span");
        estrella.className = "estrella";
        estrella.textContent = "★";

        if (i <= promedioRedondeado) {
            estrella.classList.add("activa");
        }

        estrella.addEventListener("click", function() {
            guardarPuntuacion(libro.titulo, i);
            crearEstrellas(libro, contenedorEstrellas);
        });

        contenedorEstrellas.appendChild(estrella);
    }

    const texto = document.createElement("span");
    texto.className = "promedio-texto";
    texto.textContent = datos.cantidad > 0 
        ? promedio + " (" + datos.cantidad + " votos)" 
        : "Sin puntuación";
    contenedorEstrellas.appendChild(texto);
}
function mostrarLibros(lista){
    contenedor.innerHTML=""
    lista.forEach(function (libro) {
        const article = document.createElement("article");
        article.className = "producto";
        article.innerHTML = `
       <img src="${libro.imagen}" alt="${libro.titulo}">
       <h3>${libro.titulo}</h3>
       <p>${libro.autor}</p>
       <p>${libro.precio} Gs</p>
      <span class="tooltip">
     <button class="btn-carrito">Agregar al Carrito</button>
     <span class="tooltip-texto">Agregá este libro a tu carrito</span>
     </span>
     <span class="tooltip">
     <button class="btn-detalle">Ver detalle</button>
     <span class="tooltip-texto">Ver sinopsis y más información</span>
     </span>
          `;
        const contenedorEstrellas = document.createElement("div");
        contenedorEstrellas.className = "estrellas";
        crearEstrellas(libro, contenedorEstrellas);
        article.appendChild(contenedorEstrellas);

            article.querySelector(".btn-detalle").addEventListener("click", function() {
            abrirModal(libro);
            });
            article.querySelector(".btn-carrito").addEventListener("click",function(){
              agregarCarrito(libro);
            });
    contenedor.appendChild(article);
    });
}
mostrarLibros(libros);

//conectamos el filtro
const selectCategoria = document.getElementById("filtro_categoria");
selectCategoria.addEventListener("change",function() {
  const categoriaElegida = selectCategoria.value
  if(categoriaElegida==="todos"){
    mostrarLibros(libros);
  }else{
    const librosFiltrados = libros.filter(function(libro){
      return libro.categoria === categoriaElegida;
    });
    mostrarLibros(librosFiltrados);
  }
});
//conectando buscador
let yaScrolleo = false;
const inputbuscador = document.querySelector(".buscador input");
inputbuscador.addEventListener("input",function(){
  const textoBuscado = inputbuscador.value.toLowerCase();
      if (textoBuscado === "") {
        mostrarLibros(libros);
        yaScrolleo = false;
        return;
    }

  const librosFiltrados = libros.filter(function(libro){
    
    return libro.titulo.toLowerCase().includes(textoBuscado) || libro.autor.toLowerCase().includes(textoBuscado);
  })
  mostrarLibros(librosFiltrados);
    if (!yaScrolleo) {
        document.getElementById("categorias").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        yaScrolleo = true;
    }
});
// abrimos el modal
let libroActual = null;
function abrirModal(libro) {
  libroActual = libro;
    document.getElementById("modal-imagen").src = libro.imagen;
    document.getElementById("modal-imagen").alt = libro.titulo;
    document.getElementById("modal-titulo").textContent = libro.titulo;
    document.getElementById("modal-autor").textContent = "Autor: " + libro.autor;
    document.getElementById("modal-paginas").textContent = "Páginas: " + libro.paginas;
    document.getElementById("modal-editorial").textContent = "Editorial: " + libro.editorial;
    document.getElementById("modal-sinopsis").textContent = libro.sinopsis;
    document.getElementById("modal-precio").textContent = libro.precio + " Gs";

    modal.classList.add("modal-activo");
}
document.getElementById("modal-carrito").addEventListener("click", function() {
    agregarCarrito(libroActual);
    });
//cerramos
function cerrarModal() {
    modal.classList.remove("modal-activo");
    document.getElementById("modal-sinopsis").classList.remove("expandido");
    document.getElementById("btn-ver-mas").textContent = "Ver más";
}

document.getElementById("cerrar-modal").addEventListener("click", cerrarModal);

modal.addEventListener("click", function(evento) {
    if (evento.target === modal) {
        cerrarModal();
    }
});
//carrito-logica
function agregarCarrito(libro){
  const libroExistente = carrito.find(function(item){
    return item.titulo===libro.titulo;
  });
  if(libroExistente){
    libroExistente.cantidad += 1;
  }else{
    carrito.push({
      titulo : libro.titulo,
      autor : libro.autor,
      precio :libro.precio,
      imagen : libro.imagen,
      cantidad : 1
    });
  }
  guardarCarrito();
  actualizarContador();
}

function actualizarContador(){
  const totalLibros = carrito.reduce(function(total, item) {
        return total + item.cantidad;
    }, 0);

    contadorCarrito.textContent = totalLibros;
}
actualizarContador();
function guardarCarrito(){
  localStorage.setItem("carrito",JSON.stringify(carrito));
}
//destacados
const contenedorDestacados = document.getElementById("contenedor-destacados");
function mostrarDestacados(){
  const destacados= libros.filter(function(libro){
    return libro.destacado === true;
  });
  destacados.forEach(function(libro){
    const div = document.createElement("div");
    div.className="producto";
    div.innerHTML = `
    <img src="${libro.imagen}" alt = "${libro.titulo}">
    <p>${libro.titulo}</p>
    <p>${libro.autor}</p>
    <p>${libro.precio}</p>
     `;
        const contenedorEstrellas = document.createElement("div");
        contenedorEstrellas.className = "estrellas";
        crearEstrellas(libro, contenedorEstrellas);
        div.appendChild(contenedorEstrellas);
       const botonesDiv = document.createElement("div");
        botonesDiv.innerHTML = `
    <span class="tooltip">
        <button class="btn-carrito">Agregar al Carrito</button>
        <span class="tooltip-texto">Agregá este libro a tu carrito</span>
    </span>
    <span class="tooltip">
        <button class="btn-detalle">Ver detalle</button>
        <span class="tooltip-texto">Ver sinopsis y más información</span>
    </span>
    `;
     div.appendChild(botonesDiv);
    div.querySelector(".btn-detalle").addEventListener("click",function(){
      abrirModal(libro);
    });
    div.querySelector(".btn-carrito").addEventListener("click",function(){
      agregarCarrito(libro);
    });
    contenedorDestacados.appendChild(div);
  });
}
mostrarDestacados();
//mensaje de suscripcion
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-suscripcion");
    const mensaje = document.getElementById("mensaje-suscripcion");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        mensaje.textContent = "¡Gracias por suscribirte!";
    });

});
//ver mas del modal
document.getElementById("btn-ver-mas").addEventListener("click", function() {
    const sinopsis = document.getElementById("modal-sinopsis");
    const btn = document.getElementById("btn-ver-mas");

    sinopsis.classList.toggle("expandido");

    if (sinopsis.classList.contains("expandido")) {
        btn.textContent = "Ver menos";
    } else {
        btn.textContent = "Ver más";
    }
});