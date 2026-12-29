const contenedor = document.querySelector(".contenido-novedades");
const feed = document.querySelector(".feed-novedades");
const imgPreview = document.getElementById("imagen-preview");

if (feed) {
    feed.addEventListener("click", (e) => {
        const btnLike = e.target.closest(".btn-like");
        if (btnLike) {
            e.stopPropagation();

            const corazon = btnLike.querySelector(".corazon");
            const contador = btnLike.querySelector(".contador-likes");
            let total = parseInt(contador.textContent, 10);

            if (btnLike.classList.contains("activo")) {
                btnLike.classList.remove("activo");
                corazon.textContent = "♡";
                contador.textContent = total - 1;
            } else {
                btnLike.classList.add("activo");
                corazon.textContent = "♥";
                contador.textContent = total + 1;
            }
            return;
        }

        const tarjeta = e.target.closest(".publicacion");
        if (!tarjeta) return;

        const rutaImagen = tarjeta.dataset.imagen;

        if (contenedor.classList.contains("con-imagen") && imgPreview.getAttribute("src") === rutaImagen) {
            contenedor.classList.remove("con-imagen");
            imgPreview.classList.add("oculto");
            return;
        }

        if (rutaImagen) {
            imgPreview.src = rutaImagen;
            imgPreview.classList.remove("oculto");
            contenedor.classList.add("con-imagen");
        } else {
            contenedor.classList.remove("con-imagen");
            imgPreview.classList.add("oculto");
        }
    });
}