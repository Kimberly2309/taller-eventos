document.addEventListener("DOMContentLoaded", () => {
    const divBoton = document.getElementById("boton");

    divBoton.addEventListener("click", (event) => {
        event.stopPropagation();
        alert("¡Hola soy el div!");
    });
})