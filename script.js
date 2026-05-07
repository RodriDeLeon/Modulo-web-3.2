document.addEventListener("DOMContentLoaded", () => {

    // MENÚ ACTIVO
    // Resalta automáticamente la sección actual

    const links = document.querySelectorAll("nav a");
    const currentPage = window.location.pathname.split("/").pop();

    links.forEach(link => {

        if (link.getAttribute("href") === currentPage) {

            link.style.color = "#ffffff";
            link.style.fontWeight = "bold";

        }

    });

    // VALIDACIÓN DEL FORMULARIO
    // Verifica que los campos estén completos

    const form = document.querySelector("form");

    if(form){

        form.addEventListener("submit", (e) => {

            // Evita que la página se recargue
            e.preventDefault();

            const nombre = document.querySelector("input[name='nombre']");
            const email = document.querySelector("input[name='email']");
            const mensaje = document.querySelector("textarea[name='mensaje']");

            // Validación del nombre
            if(nombre && !nombre.value.trim()){

                alert("Ingresa tu nombre");

                nombre.focus();

                return;
            }

            // Validación del correo
            if(email && !email.value.includes("@")){

                alert("Ingresa un correo válido");

                email.focus();

                return;
            }

            // Validación del mensaje
            if(mensaje && !mensaje.value.trim()){

                alert("Escribe un mensaje");

                mensaje.focus();

                return;
            }

            // Mensaje de éxito
            alert("Mensaje enviado correctamente 🚀");

            // Limpia el formulario
            form.reset();

        });

    }

    // ANIMACIÓN AL HACER SCROLL
    // Hace aparecer elementos suavemente

    const elementos = document.querySelectorAll(".animar");

    const mostrar = () => {

        elementos.forEach(el => {

            const top = el.getBoundingClientRect().top;

            if(top < window.innerHeight - 50){

                el.classList.add("visible");

            }

        });

    };

    // Detecta el scroll
    window.addEventListener("scroll", mostrar);

    // Ejecuta al cargar
    window.addEventListener("load", mostrar);

});