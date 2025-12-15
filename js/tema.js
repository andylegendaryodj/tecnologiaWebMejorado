// tema.js
// Script para cambiar entre tema claro y oscuro

// Espera a que la página cargue completamente
document.addEventListener("DOMContentLoaded", function () {

    // Referencia al cuerpo de la página
    const cuerpo = document.body;

    // Botón que cambia el tema
    const botonTema = document.querySelector(".boton-tema");

    // Ícono dentro del botón
    const icono = botonTema ? botonTema.querySelector("i") : null;

    // Obtiene el tema guardado
    const temaGuardado = localStorage.getItem("tema");

    // Si el tema guardado es oscuro
    if (temaGuardado === "oscuro") {
        cuerpo.classList.add("dark-theme");
        cuerpo.classList.remove("light-theme");

        if (icono) {
            icono.classList.add("fa-sun");
            icono.classList.remove("fa-moon");
        }

        botonTema.setAttribute("aria-label", "Cambiar a tema claro");

    } else {
        // Tema claro por defecto
        cuerpo.classList.add("light-theme");
        cuerpo.classList.remove("dark-theme");

        if (icono) {
            icono.classList.add("fa-moon");
            icono.classList.remove("fa-sun");
        }

        botonTema.setAttribute("aria-label", "Cambiar a tema oscuro");
    }

    // Detecta el clic en el botón
    if (botonTema) {
        botonTema.addEventListener("click", function () {

            // Verifica si el tema actual es oscuro
            if (cuerpo.classList.contains("dark-theme")) {

                // Cambiar a tema claro
                cuerpo.classList.remove("dark-theme");
                cuerpo.classList.add("light-theme");
                localStorage.setItem("tema", "claro");

                if (icono) {
                    icono.classList.add("fa-moon");
                    icono.classList.remove("fa-sun");
                }

                botonTema.setAttribute("aria-label", "Cambiar a tema oscuro");

            } else {
                // Cambiar a tema oscuro
                cuerpo.classList.remove("light-theme");
                cuerpo.classList.add("dark-theme");
                localStorage.setItem("tema", "oscuro");

                if (icono) {
                    icono.classList.add("fa-sun");
                    icono.classList.remove("fa-moon");
                }

                botonTema.setAttribute("aria-label", "Cambiar a tema claro");
            }
        });
    }
});
