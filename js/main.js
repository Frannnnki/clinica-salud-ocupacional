const botonMenu = document.querySelector("#btn-menu");
const menuPrincipal = document.querySelector("#menu-principal");

if (botonMenu && menuPrincipal) {
    botonMenu.addEventListener("click", function() {
        menuPrincipal.classList.toggle("menu-activo");
    });
}

const formulario = document.querySelector("#form-contacto");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.querySelector("#nombre").value.trim();
    const correo = document.querySelector("#correo").value.trim();
    const telefono = document.querySelector("#telefono").value.trim();
    const servicio = document.querySelector("#servicio").value;
    const mensaje = document.querySelector("#mensaje").value.trim();
    const respuesta = document.querySelector("#respuesta-formulario");

    // -- VALIDAR NOMBRE
    if (nombre === "") {
        respuesta.textContent = "Ingresa tu nombre.";
        return;
    }
    // -- VALIDAR CORREO
    if (!correo.includes("@") || !correo.includes(".")) {
        respuesta.textContent = "Ingresa un correo válido."
        return;
    }
    // -- VALIDAR TELEFONO
    const telefonoLimpio = telefono.replace(/\D/g, "");

    if (telefonoLimpio.length !==9) {
        respuesta.textContent = "Ingresa un teléfono de 9 dígitos.";
        return;
    }
    // -- VALIDAR SERVICIO
    if (servicio === "") {
        respuesta.textContent = "Selecciona un servicio.";
        return;
    }
    // -- VALIDAR MENSAJE
    if (mensaje === "") {
        respuesta.textContent = "Escribe tu consulta.";
        return;
    }

    respuesta.textContent = "¡Gracias! Tus datos han sido validados.";
    respuesta.style.color = "green";
    formulario.reset();

});

const servicios = [

    {
        nombre: "Salud Ocupacional",
        descripcion: "Evaluaciones médicas ocupacionales y vigilancia de la salud."
    },
    {
        nombre: "Seguridad laboral",
        descripcion: "Asesoría y prevención de riesgos en el entorno laboral."
    },
    {
        nombre: "Gestión Empresarial",
        descripcion: "Soluciones para mejorar la gestión de seguridad y salud en el trabajo."
    },

];
const contenedor = document.querySelector("#servicios-grip");
servicios.forEach((servicio) => {
    contenedor.innerHTML += `
        <article class = "servicio-card">
            <h3>${servicio.nombre}</h3>
            <p>${servicio.descripcion}</p>
        </article>
    `;
});

// ELEMENTOS HTML

const botonCargar = document.querySelector("#btn-cargar");
const contenedorPublicaciones = document.querySelector("#lista-publicaciones");
const estadoPublicaciones = document.querySelector("#estado-publicaciones");

// FUNCION PARA CONSULTAR A LA API Y CARGAR PUBLICACIONES

async function cargarPublicaciones() {

    try {
        // Mostrar mensaje de carga
        estadoPublicaciones.textContent = "Cargando publicaciones...";
        contenedorPublicaciones.innerHTML = "";
        
        // Consultar a la API
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");

        // Verificar respuesta
        if (!respuesta.ok) {
            throw new Error("No se pudo obtener la información.");
        }

        // Convertir la respueta a JSON
        const publicaciones = await respuesta.json();

        // Crear las tarjetas
        publicaciones.forEach((publicacion) => {

            const tarjeta = document.createElement("article");
            tarjeta.classList.add("publicacion-card");
            const titulo = document.createElement("h3");
            titulo.textContent = publicacion.title;
            const descripcion = document.createElement("p");
            descripcion.textContent = publicacion.body;
            tarjeta.appendChild(titulo);
            tarjeta.appendChild(descripcion);
            contenedorPublicaciones.appendChild(tarjeta);
        });

        estadoPublicaciones.textContent = "Publicaciones cargadas correctamente.";

    } catch (error) {
        estadoPublicaciones.textContent = "Ocurrio un error: " + error.message;
        console.error(error);
    }
}

// EVENTO DEL BOTON CARGAR PUBLICACIONES

if (botonCargar) {
    botonCargar.addEventListener("click", cargarPublicaciones);
}