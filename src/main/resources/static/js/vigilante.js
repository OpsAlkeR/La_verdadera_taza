const sesion = localStorage.getItem("usuarioLogueado");
if  (!sesion){
    window.location.replace("index.html")
}
document.addEventListener("DOMContentLoaded", () => {
    const btnCerrarSesion = document.querySelector(".salir");

    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {
            localStorage.removeItem("usuarioLogueado");
            window.location.replace("index.html");
        });
    }
});