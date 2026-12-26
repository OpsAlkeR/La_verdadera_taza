const btnTema = document.getElementById("btn-tema");
const logo = document.getElementById("logo-principal");

// Ajusta estos dos nombres a los archivos reales de tu carpeta imagenes/
const logoOscuro = "Imagenes/logo1.jpeg";
const logoClaro = "Imagenes/logo2.jpeg";

// Al cargar la página, revisa si el usuario ya tenía el modo claro activo
if (localStorage.getItem("tema") === "claro") {
    document.body.classList.add("modo-claro");
    btnTema.textContent = "Modo oscuro";
    if (logo) logo.src = logoClaro;
}

// Al hacer clic en el botón, cambia el tema y el logo al mismo tiempo
btnTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-claro");

    const esClaro = document.body.classList.contains("modo-claro");
    btnTema.textContent = esClaro ? "Modo oscuro" : "Modo claro";
    if (logo) logo.src = esClaro ? logoClaro : logoOscuro;
    localStorage.setItem("tema", esClaro ? "claro" : "oscuro");
});
