let libros = [
  {
    titulo: "El señor de los anillos: La comunidad del anillo",
    autor: "J.R.R. Tolkien",
    precio: 130000,
    categoria: "fantasia",
    imagen: "assets/img/lotr1.jpg",
    sinopsis: "Frodo Bolsón, un hobbit de la Comarca, hereda un anillo aparentemente común que en realidad posee un poder oscuro capaz de dominar toda la Tierra Media. Junto a una comunidad formada por humanos, elfos, enanos y otros hobbits, inicia un peligroso viaje para destruirlo antes de que caiga en manos del malvado Sauron.",
    paginas: 576,
    editorial: "Minotauro"
  },
  {
    titulo: "Harry Potter y la piedra filosofal",
    autor: "J.K. Rowling",
    precio: 95000,
    categoria: "fantasia",
    imagen: "assets/img/harry1.jpg",
    sinopsis: "Harry Potter descubre en su cumpleaños que es un mago y es invitado a estudiar en Hogwarts, una escuela de magia. Allí forma amistades, aprende hechizos y se enfrenta a misterios que lo conectan con su pasado, incluyendo el oscuro mago que marcó su destino desde pequeño.",
    paginas: 320,
    editorial: "Salamandra",
    destacado: true
  },
  {
    titulo: "Juego de tronos",
    autor: "George R.R. Martin",
    precio: 140000,
    categoria: "fantasia",
    imagen: "assets/img/got.jpg",
    sinopsis: "En un mundo donde los veranos pueden durar años y los inviernos toda una vida, varias familias nobles luchan por el poder del Trono de Hierro. Intrigas políticas, traiciones y alianzas marcan el destino de los personajes mientras una amenaza mucho más oscura se acerca desde el norte.",
    paginas: 800,
    editorial: "Plaza & Janés",
    destacado: true
  },
  {
    titulo: "Dune",
    autor: "Frank Herbert",
    precio: 180000,
    categoria: "ciencia_ficcion",
    imagen: "assets/img/dunn.jpg",
    sinopsis: "Paul Atreides llega al desértico planeta Arrakis, el único lugar donde se produce la especia más valiosa del universo. En medio de traiciones y luchas de poder, deberá adaptarse a un entorno hostil y asumir un destino que podría cambiar el equilibrio de todo el imperio.",
    paginas: 896,
    editorial: "Debolsillo",
    destacado: true
  },
  {
    titulo: "Fundación",
    autor: "Isaac Asimov",
    precio: 120000,
    categoria: "ciencia_ficcion",
    imagen: "assets/img/fundacion.jpg",
    sinopsis: "El científico Hari Seldon predice la caída del Imperio Galáctico y crea una fundación destinada a preservar el conocimiento humano. A lo largo de generaciones, diferentes personajes deberán enfrentar crisis políticas y sociales para evitar que la humanidad caiga en una edad oscura prolongada.",
    paginas: 255,
    editorial: "Debolsillo"
  },
  {
    titulo: "1984",
    autor: "George Orwell",
    precio: 85000,
    categoria: "clasicos",
    imagen: "assets/img/1984.jpg",
    sinopsis: "En una sociedad totalitaria dominada por el Gran Hermano, Winston Smith lucha por mantener su libertad individual en un mundo donde todo es vigilado y controlado. A medida que cuestiona el sistema, se enfrenta a las consecuencias de vivir en un régimen donde la verdad es manipulada.",
    paginas: 328,
    editorial: "Debolsillo"
  },
  {
    titulo: "Orgullo y prejuicio",
    autor: "Jane Austen",
    precio: 80000,
    categoria: "romance",
    imagen: "assets/img/orgullo.jpg",
    sinopsis: "Elizabeth Bennet y el señor Darcy se enfrentan a sus propios prejuicios y diferencias sociales en una historia que mezcla amor, orgullo y crítica a la sociedad de la época. A través de encuentros y malentendidos, ambos deberán aprender a conocerse realmente.",
    paginas: 432,
    editorial: "Penguin Clásicos"
  },
  {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    precio: 110000,
    categoria: "clasicos",
    imagen: "assets/img/cien.jpg",
    sinopsis: "La novela narra la historia de la familia Buendía a lo largo de varias generaciones en el pueblo ficticio de Macondo. A través de una mezcla de realidad y fantasía, se exploran temas como el amor, la soledad, el destino y el paso del tiempo.",
    paginas: 471,
    editorial: "Sudamericana"
  },
  {
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    precio: 60000,
    categoria: "infantil",
    imagen: "assets/img/principito.jpg",
    sinopsis: "Un aviador se encuentra con un pequeño príncipe proveniente de otro planeta, quien le relata sus viajes y encuentros. A través de su mirada inocente, se transmiten profundas reflexiones sobre la amistad, el amor y lo verdaderamente importante en la vida.",
    paginas: 96,
    editorial: "Salamandra"
  },
  {
    titulo: "El código Da Vinci",
    autor: "Dan Brown",
    precio: 90000,
    categoria: "thrillers",
    imagen: "assets/img/davinci.jpg",
    sinopsis: "El profesor Robert Langdon se ve envuelto en un misterio tras el asesinato de un conservador del Louvre. Junto a una criptóloga, sigue una serie de pistas ocultas en obras de arte que revelan secretos históricos y religiosos que podrían cambiar la historia.",
    paginas: 656,
    editorial: "Planeta"
  },
  {
    titulo: "Ángeles y demonios",
    autor: "Dan Brown",
    precio: 95000,
    categoria: "thrillers",
    imagen: "assets/img/angeles.jpg",
    sinopsis: "Robert Langdon investiga una conspiración relacionada con los Illuminati que amenaza al Vaticano. En una carrera contrarreloj, deberá descifrar símbolos y seguir pistas ocultas para evitar una catástrofe que podría afectar al mundo entero.",
    paginas: 616,
    editorial: "Planeta"
  },
  {
    titulo: "It",
    autor: "Stephen King",
    precio: 150000,
    categoria: "terror",
    imagen: "assets/img/it.jpg",
    sinopsis: "Un grupo de niños en el pueblo de Derry enfrenta a una entidad maligna que adopta la forma de un payaso para atraer a sus víctimas. Años después, ya adultos, deberán regresar para enfrentarlo nuevamente y cerrar el ciclo de terror que marcó sus vidas.",
    paginas: 1138,
    editorial: "Debolsillo"
  },
  {
    titulo: "El resplandor",
    autor: "Stephen King",
    precio: 130000,
    categoria: "terror",
    imagen: "assets/img/resplandor.jpg",
    sinopsis: "Jack Torrance acepta un trabajo como cuidador de un aislado hotel durante el invierno, esperando reconstruir su vida y su carrera como escritor. Sin embargo, el aislamiento, junto con la influencia sobrenatural del lugar, comienzan a afectar su mente, llevándolo a una espiral de locura que pone en peligro a su familia.",
    paginas: 447,
    editorial: "Debolsillo"
  },
  {
    titulo: "Hábitos atómicos",
    autor: "James Clear",
    precio: 125000,
    categoria: "desarrollo_personal",
    imagen: "assets/img/habitos.jpg",
    sinopsis: "El autor explica cómo los pequeños cambios diarios pueden generar resultados extraordinarios a largo plazo. A través de estrategias prácticas y ejemplos reales, enseña cómo construir buenos hábitos, eliminar los malos y diseñar un sistema que facilite el crecimiento personal constante.",
    paginas: 320,
    editorial: "Paidós",
    destacado: true
  },
  {
    titulo: "Padre rico, padre pobre",
    autor: "Robert Kiyosaki",
    precio: 100000,
    categoria: "desarrollo_personal",
    imagen: "assets/img/padrerico.jpg",
    sinopsis: "A través de la comparación entre las enseñanzas de dos figuras paternas, el autor presenta una nueva forma de entender el dinero, las inversiones y la educación financiera. El libro desafía las creencias tradicionales sobre el trabajo y el ahorro, promoviendo una mentalidad orientada a la generación de activos y la independencia económica.",
    paginas: 336,
    editorial: "Aguilar"
  },
  {
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes",
    precio: 90000,
    categoria: "clasicos",
    imagen: "assets/img/quijote.jpg",
    sinopsis: "Don Quijote, un hidalgo que pierde la razón por leer demasiados libros de caballería, decide convertirse en caballero andante y salir en busca de aventuras. Junto a su fiel escudero Sancho Panza, vive situaciones tan cómicas como profundas, que exploran temas como la realidad, la imaginación y la naturaleza humana.",
    paginas: 863,
    editorial: "Espasa"
  },
  {
    titulo: "Los juegos del hambre",
    autor: "Suzanne Collins",
    precio: 105000,
    categoria: "accion",
    imagen: "assets/img/hambre.jpg",
    sinopsis: "En un futuro distópico, Katniss Everdeen se ofrece como voluntaria para participar en un cruel espectáculo donde jóvenes luchan hasta la muerte. A lo largo de la competencia, deberá usar su ingenio, habilidades y valentía para sobrevivir, mientras cuestiona el sistema opresivo que controla su mundo.",
    paginas: 374,
    editorial: "Molino"
  },
  {
    titulo: "Percy Jackson y el ladrón del rayo",
    autor: "Rick Riordan",
    precio: 95000,
    categoria: "fantasia",
    imagen: "assets/img/percy.jpg",
    sinopsis: "Percy descubre que es hijo de un dios griego y que forma parte de un mundo oculto lleno de criaturas mitológicas. Cuando es acusado de robar el rayo de Zeus, inicia una peligrosa misión para demostrar su inocencia, enfrentándose a enemigos y descubriendo su verdadero destino.",
    paginas: 377,
    editorial: "Salamandra"
  },
  {
    titulo: "El alquimista",
    autor: "Paulo Coelho",
    precio: 70000,
    categoria: "desarrollo_personal",
    imagen: "assets/img/alquimista.jpg",
    sinopsis: "Santiago, un joven pastor andaluz, emprende un viaje en busca de un tesoro oculto. En el camino, aprende valiosas lecciones sobre escuchar su corazón, seguir sus sueños y reconocer las señales del destino, en una historia que inspira a perseguir la propia leyenda personal.",
    paginas: 208,
    editorial: "Planeta",
    destacado: true
  },
  {
    titulo: "Drácula",
    autor: "Bram Stoker",
    precio: 85000,
    categoria: "terror",
    imagen: "assets/img/dracula.jpg",
    sinopsis: "La novela sigue la historia del conde Drácula, un vampiro que viaja desde Transilvania a Inglaterra en busca de nuevas víctimas. A través de diarios y cartas, se narra la lucha de un grupo de personas por detener su amenaza, en una obra que mezcla horror, misterio y elementos góticos.",
    paginas: 418,
    editorial: "Penguin Clásicos"
  },
  {
    titulo: "Trono de Cristal",
    autor: "Sarah J. Maas",
    precio: 200000,
    categoria: "fantasia",
    imagen: "assets/img/tog1.jpg",
    sinopsis: "Celaena Sardothien, una asesina temida, es llevada a competir en un torneo para ganar su libertad y convertirse en campeona del rey. Sin embargo, mientras enfrenta pruebas mortales, descubre secretos oscuros en el castillo que podrían cambiar el destino del reino y el suyo propio.",
    paginas: 432,
    editorial: "Hidra"
  },
  //nuevos
  {
  titulo: "Cumbres Borrascosas",
  autor: "Emily Brontë",
  precio: 110000,
  categoria: "clasicos",
  imagen: "assets/img/cumbres.jpg",
  sinopsis: "Una intensa y oscura historia de amor, obsesión y venganza entre Heathcliff y Catherine, ambientada en los solitarios páramos ingleses. A lo largo de los años, sus decisiones afectan profundamente a las generaciones siguientes, mostrando cómo las pasiones descontroladas pueden destruir vidas y destinos.",
  paginas: 416,
  editorial: "Alianza",
  destacado: true
},

{
  titulo: "Cómo hacer que te pasen cosas buenas",
  autor: "Marian Rojas Estapé",
  precio: 98000,
  categoria: "desarrollo_personal",
  imagen: "assets/img/comohacerquetepasen.jpg",
  sinopsis: "La autora combina psicología, neurociencia y experiencias reales para explicar cómo nuestras emociones, pensamientos y hábitos influyen en nuestra vida. Ofrece herramientas prácticas para gestionar el estrés, mejorar las relaciones y alcanzar el bienestar personal, ayudando a las personas a entenderse mejor y tomar el control de su felicidad.",
  paginas: 240,
  editorial: "Espasa",
  destacado: true
},
{
  titulo: "El monje que vendió su Ferrari",
  autor: "Robin Sharma",
  precio: 90000,
  categoria: "desarrollo_personal",
  imagen: "assets/img/elmonje.jpg",
  sinopsis: "A través de una fábula inspiradora, narra la historia de un exitoso abogado que, tras una crisis personal, decide abandonar su vida materialista para buscar un propósito más profundo. En su viaje, aprende lecciones sobre disciplina, equilibrio, felicidad y crecimiento personal que luego comparte como guía para transformar la vida de otros.",
  paginas: 224,
  editorial: "Debolsillo",
  destacado: true
},
{
  titulo: "Ikigai",
  autor: "Héctor García y Francesc Miralles",
  precio: 97000,
  categoria: "desarrollo_personal",
  imagen: "assets/img/ikigai.jpg",
  sinopsis: "El libro explora el concepto japonés de 'ikigai', la razón que da sentido a la vida. A través de investigaciones y experiencias en comunidades longevas de Japón, muestra cómo encontrar un propósito personal, cultivar hábitos saludables y vivir con equilibrio para alcanzar una vida más plena y duradera.",
  paginas: 208,
  editorial: "Urano"
},
{
  titulo: "Sapiens: De animales a dioses",
  autor: "Yuval Noah Harari",
  precio: 130000,
  categoria: "historicos",
  imagen: "assets/img/sapiens.jpg",
  sinopsis: "Un recorrido fascinante por la historia de la humanidad, desde la aparición de los primeros Homo sapiens hasta la sociedad actual. Analiza cómo las revoluciones cognitivas, agrícolas y científicas moldearon el mundo, y reflexiona sobre el impacto de nuestras decisiones en el futuro de la humanidad.",
  paginas: 512,
  editorial: "Debate"
}
];