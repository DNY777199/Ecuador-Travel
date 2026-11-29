
/* =========================================
   ECUADOR TRAVEL
   Archivo principal de JavaScript
   Desarrollo de Aplicaciones Web
========================================= */


/* 1. SELECCIONAR ELEMENTOS DEL HTML */

const menu = document.getElementById("menu");
const menuMovil = document.getElementById("menuMovil");
const botonTema = document.getElementById("botonTema");
const anio = document.getElementById("anio");


/* 2. MENU DE NAVEGACION MOVIL */

if (menuMovil && menu) {

    menuMovil.addEventListener("click", function() {

        menu.classList.toggle("activo");

        const icono = menuMovil.querySelector("i");

        if (menu.classList.contains("activo")) {
            icono.classList.remove("fa-bars");
            icono.classList.add("fa-xmark");
            menuMovil.setAttribute("aria-label", "Cerrar menú");
        } else {
            icono.classList.remove("fa-xmark");
            icono.classList.add("fa-bars");
            menuMovil.setAttribute("aria-label", "Abrir menú");
        }

    });

}


/* 3. CERRAR MENU AL SELECCIONAR UNA OPCION */

if (menu) {

    const enlaces = menu.querySelectorAll("a");

    enlaces.forEach(function(enlace) {

        enlace.addEventListener("click", function() {

            menu.classList.remove("activo");

            if (menuMovil) {

                const icono = menuMovil.querySelector("i");

                if (icono) {
                    icono.classList.remove("fa-xmark");
                    icono.classList.add("fa-bars");
                }

                menuMovil.setAttribute("aria-label", "Abrir menú");

            }

        });

    });

}


/* 4. MODO OSCURO */

function actualizarIconoTema() {

    if (!botonTema) {
        return;
    }

    const icono = botonTema.querySelector("i");

    if (!icono) {
        return;
    }

    if (document.body.classList.contains("dark-mode")) {

        icono.classList.remove("fa-moon");
        icono.classList.add("fa-sun");

        botonTema.setAttribute("aria-label", "Activar tema claro");

    } else {

        icono.classList.remove("fa-sun");
        icono.classList.add("fa-moon");

        botonTema.setAttribute("aria-label", "Activar tema oscuro");

    }

}


/* 5. GUARDAR Y RECUPERAR EL TEMA */

const temaGuardado = localStorage.getItem("temaEcuador");

if (temaGuardado === "oscuro") {

    document.body.classList.add("dark-mode");

}

actualizarIconoTema();


/* 6. CAMBIAR ENTRE TEMA CLARO Y OSCURO */

if (botonTema) {

    botonTema.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("temaEcuador", "oscuro");

        } else {

            localStorage.setItem("temaEcuador", "claro");

        }

        actualizarIconoTema();

    });

}


/* 7. ACTUALIZAR EL AÑO AUTOMATICAMENTE */

if (anio) {

    anio.textContent = new Date().getFullYear();

}


/* 8. ANIMACION DE LAS TARJETAS */

const tarjetas = document.querySelectorAll(".destino-card");

if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(function(elementos) {

        elementos.forEach(function(elemento) {

            if (elemento.isIntersecting) {

                elemento.target.style.opacity = "1";
                elemento.target.style.transform = "translateY(0)";

                observador.unobserve(elemento.target);

            }

        });

    }, {
        threshold: 0.15
    });


    tarjetas.forEach(function(tarjeta) {

        tarjeta.style.opacity = "0";
        tarjeta.style.transform = "translateY(25px)";
        tarjeta.style.transition = "opacity 0.7s ease, transform 0.7s ease";

        observador.observe(tarjeta);

    });

}


/* 9. MENSAJE EN CONSOLA PARA COMPROBAR EL PROYECTO */

console.log("ECUADOR TRAVEL: JavaScript cargado correctamente.");
console.log("¡Bienvenido a descubrir Ecuador!");



/* =========================================
   FILTROS INTERACTIVOS DE DESTINOS
========================================= */

const botonesFiltro = document.querySelectorAll(".filtro");
const tarjetasDestino = document.querySelectorAll(".catalogo-grid .destino-card");
const resultadoDestinos = document.getElementById("resultadoDestinos");

if (botonesFiltro.length > 0 && tarjetasDestino.length > 0) {

    function filtrarDestinos(regionSeleccionada) {

        let cantidadVisible = 0;

        tarjetasDestino.forEach(function(tarjeta) {

            const regionDestino = tarjeta.dataset.region;

            if (regionSeleccionada === "todos" ||
                regionDestino === regionSeleccionada) {

                tarjeta.style.display = "block";
                cantidadVisible++;

            } else {

                tarjeta.style.display = "none";

            }

        });

        botonesFiltro.forEach(function(boton) {

            if (boton.dataset.region === regionSeleccionada) {
                boton.classList.add("activo");
            } else {
                boton.classList.remove("activo");
            }

        });

        if (resultadoDestinos) {
            resultadoDestinos.textContent =
                "Se encontraron " + cantidadVisible + " destinos.";
        }

    }

    botonesFiltro.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const region = boton.dataset.region;

            filtrarDestinos(region);

        });

    });

    filtrarDestinos("todos");

}


/* =========================================
   VALIDACION DEL FORMULARIO DE CONTACTO
========================================= */

const formularioContacto = document.getElementById("formularioContacto");

if (formularioContacto) {

    const nombre = document.getElementById("nombre");
    const correo = document.getElementById("correo");
    const telefono = document.getElementById("telefono");
    const destino = document.getElementById("destino");
    const personas = document.getElementById("personas");
    const mensaje = document.getElementById("mensaje");
    const privacidad = document.getElementById("privacidad");

    const mensajeExito = document.getElementById("mensajeExito");

    function mostrarError(campo, idError, texto) {

        campo.classList.add("campo-error");
        campo.setAttribute("aria-invalid", "true");

        document.getElementById(idError).textContent = texto;

    }

    function limpiarError(campo, idError) {

        campo.classList.remove("campo-error");
        campo.removeAttribute("aria-invalid");

        document.getElementById(idError).textContent = "";

    }

    formularioContacto.addEventListener("submit", function(evento) {

        evento.preventDefault();

        let formularioValido = true;
        let primerCampoIncorrecto = null;

        mensajeExito.textContent = "";

        // VALIDAR NOMBRE

        const nombreValor = nombre.value.trim();

        limpiarError(nombre, "errorNombre");

        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]{3,60}$/.test(nombreValor)) {

            mostrarError(
                nombre,
                "errorNombre",
                "Ingresa un nombre válido de al menos 3 caracteres."
            );

            formularioValido = false;
            primerCampoIncorrecto = primerCampoIncorrecto || nombre;

        }

        // VALIDAR CORREO

        const correoValor = correo.value.trim();

        limpiarError(correo, "errorCorreo");

        const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!expresionCorreo.test(correoValor)) {

            mostrarError(
                correo,
                "errorCorreo",
                "Ingresa un correo electrónico válido."
            );

            formularioValido = false;
            primerCampoIncorrecto = primerCampoIncorrecto || correo;

        }

        // VALIDAR TELEFONO

        const telefonoValor = telefono.value.trim();
        const numeroLimpio = telefonoValor.replace(/[\s()-]/g, "");

        limpiarError(telefono, "errorTelefono");

        if (!/^(?:\+593|0)?\d{9,10}$/.test(numeroLimpio)) {

            mostrarError(
                telefono,
                "errorTelefono",
                "Ingresa un teléfono válido de Ecuador."
            );

            formularioValido = false;
            primerCampoIncorrecto = primerCampoIncorrecto || telefono;

        }

        // VALIDAR DESTINO

        limpiarError(destino, "errorDestino");

        if (destino.value === "") {

            mostrarError(
                destino,
                "errorDestino",
                "Selecciona un destino de interés."
            );

            formularioValido = false;
            primerCampoIncorrecto = primerCampoIncorrecto || destino;

        }

        // VALIDAR NUMERO DE VIAJEROS

        limpiarError(personas, "errorPersonas");

        if (personas.value === "") {

            mostrarError(
                personas,
                "errorPersonas",
                "Selecciona el número de viajeros."
            );

            formularioValido = false;
            primerCampoIncorrecto = primerCampoIncorrecto || personas;

        }

        // VALIDAR MENSAJE

        limpiarError(mensaje, "errorMensaje");

        if (mensaje.value.trim().length < 10) {

            mostrarError(
                mensaje,
                "errorMensaje",
                "Escribe un mensaje de al menos 10 caracteres."
            );

            formularioValido = false;
            primerCampoIncorrecto = primerCampoIncorrecto || mensaje;

        }

        // VALIDAR PRIVACIDAD

        const errorPrivacidad = document.getElementById("errorPrivacidad");

        errorPrivacidad.textContent = "";

        if (!privacidad.checked) {

            errorPrivacidad.textContent =
                "Debes aceptar el uso de tus datos para continuar.";

            formularioValido = false;
            primerCampoIncorrecto = primerCampoIncorrecto || privacidad;

        }

        // RESULTADO DE LA VALIDACION

        if (!formularioValido) {

            primerCampoIncorrecto.focus();

            return;

        }

        // CONFIRMACION DE SOLICITUD

        mensajeExito.textContent =
            "¡Solicitud validada correctamente! Gracias por confiar en Ecuador Travel.";

        formularioContacto.reset();

    });


    // LIMPIAR MENSAJES AL MODIFICAR LOS CAMPOS

    nombre.addEventListener("input", function() {
        limpiarError(nombre, "errorNombre");
    });

    correo.addEventListener("input", function() {
        limpiarError(correo, "errorCorreo");
    });

    telefono.addEventListener("input", function() {
        limpiarError(telefono, "errorTelefono");
    });

    destino.addEventListener("change", function() {
        limpiarError(destino, "errorDestino");
    });

    personas.addEventListener("change", function() {
        limpiarError(personas, "errorPersonas");
    });

    mensaje.addEventListener("input", function() {
        limpiarError(mensaje, "errorMensaje");
    });

    privacidad.addEventListener("change", function() {
        document.getElementById("errorPrivacidad").textContent = "";
    });

}

/* =========================================
   GALERIA INTERACTIVA DE DESTINOS
========================================= */

const imagenGaleria = document.getElementById("imagenGaleria");

if (imagenGaleria) {

    // FOTOGRAFIAS DE LA GALERIA

    const imagenesGaleria = [

        {
            imagen: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
            titulo: "La majestuosidad de los Andes",
            descripcion: "Montañas y paisajes naturales que te dejarán sin palabras.",
            alt: "Paisaje de montañas"
        },

        {
            imagen: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85",
            titulo: "Lagos llenos de encanto",
            descripcion: "Descubre la tranquilidad y belleza de los paisajes naturales.",
            alt: "Lago rodeado de montañas"
        },

        {
            imagen: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85",
            titulo: "Aventura y naturaleza",
            descripcion: "Explora escenarios extraordinarios y vive nuevas experiencias.",
            alt: "Paisaje natural y montañas"
        },

        {
            imagen: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=85",
            titulo: "La magia del océano",
            descripcion: "Déjate sorprender por la inmensidad y belleza del mar.",
            alt: "Olas del océano"
        },

        {
            imagen: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=85",
            titulo: "La vida de los bosques",
            descripcion: "Conecta con la naturaleza y descubre paisajes llenos de vida.",
            alt: "Bosque verde y natural"
        }

    ];


    // ELEMENTOS HTML DE LA GALERIA

    const tituloGaleria = document.getElementById("tituloGaleria");
    const descripcionGaleria = document.getElementById("descripcionGaleria");
    const numeroGaleria = document.getElementById("numeroGaleria");

    const botonAnterior = document.getElementById("galeriaAnterior");
    const botonSiguiente = document.getElementById("galeriaSiguiente");
    const botonPausa = document.getElementById("galeriaPausa");

    const indicadoresGaleria = document.querySelectorAll(
        "#galeriaIndicadores .indicador"
    );


    // VARIABLES DE CONTROL

    let indiceGaleria = 0;
    let intervaloGaleria = null;
    let reproduccionActiva = true;


    // MOSTRAR UNA FOTOGRAFIA

    function mostrarImagen(indice) {

        indiceGaleria = (indice + imagenesGaleria.length) %
            imagenesGaleria.length;

        const imagenActual = imagenesGaleria[indiceGaleria];

        imagenGaleria.src = imagenActual.imagen;
        imagenGaleria.alt = imagenActual.alt;

        tituloGaleria.textContent = imagenActual.titulo;
        descripcionGaleria.textContent = imagenActual.descripcion;

        numeroGaleria.textContent =
            String(indiceGaleria + 1).padStart(2, "0") +
            " / " +
            String(imagenesGaleria.length).padStart(2, "0");


        // ACTUALIZAR LOS INDICADORES

        indicadoresGaleria.forEach(function(indicador, posicion) {

            if (posicion === indiceGaleria) {

                indicador.classList.add("activo");

            } else {

                indicador.classList.remove("activo");

            }

        });

    }


    // INICIAR REPRODUCCION AUTOMATICA

    function iniciarGaleria() {

        clearInterval(intervaloGaleria);

        intervaloGaleria = setInterval(function() {

            mostrarImagen(indiceGaleria + 1);

        }, 5000);

    }


    // DETENER REPRODUCCION AUTOMATICA

    function detenerGaleria() {

        clearInterval(intervaloGaleria);

        intervaloGaleria = null;

    }


    // BOTON IMAGEN ANTERIOR

    botonAnterior.addEventListener("click", function() {

        mostrarImagen(indiceGaleria - 1);

        if (reproduccionActiva) {
            iniciarGaleria();
        }

    });


    // BOTON IMAGEN SIGUIENTE

    botonSiguiente.addEventListener("click", function() {

        mostrarImagen(indiceGaleria + 1);

        if (reproduccionActiva) {
            iniciarGaleria();
        }

    });


    // SELECCIONAR IMAGEN CON LOS INDICADORES

    indicadoresGaleria.forEach(function(indicador, posicion) {

        indicador.addEventListener("click", function() {

            mostrarImagen(posicion);

            if (reproduccionActiva) {
                iniciarGaleria();
            }

        });

    });


    // PAUSAR Y REANUDAR LA GALERIA

    botonPausa.addEventListener("click", function() {

        const iconoPausa = botonPausa.querySelector("i");
        const textoPausa = botonPausa.querySelector("span");

        if (reproduccionActiva) {

            detenerGaleria();

            reproduccionActiva = false;

            iconoPausa.classList.remove("fa-pause");
            iconoPausa.classList.add("fa-play");

            textoPausa.textContent = "Reanudar";

            botonPausa.setAttribute(
                "aria-label",
                "Reanudar reproducción automática"
            );

        } else {

            iniciarGaleria();

            reproduccionActiva = true;

            iconoPausa.classList.remove("fa-play");
            iconoPausa.classList.add("fa-pause");

            textoPausa.textContent = "Pausar";

            botonPausa.setAttribute(
                "aria-label",
                "Pausar reproducción automática"
            );

        }

    });


    // MOSTRAR LA PRIMERA IMAGEN E INICIAR LA GALERIA

    mostrarImagen(0);

    iniciarGaleria();

}