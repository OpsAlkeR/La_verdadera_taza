const form = document.getElementById("registroForm");

if (form) {
    form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const datosUsuario = {
        full_name: document.getElementById("usuario").value,
        email: document.getElementById("email").value,
        password_hash: document.getElementById("password").value,
        favoritos: [],
    };

    try {
        const respuesta = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(datosUsuario),
        });

        if (respuesta.ok) {
            alert("¡Usuario registrado exitosamente en La Verdadera Taza!");
            form.reset();
        } else {
            const errorMgs = await respuesta.text();
            alert("Error: " + errorMgs);
        }
    } catch (error) {
        console.error("Eroor de conexión:", error);
        alert("No se pudo conectar al servidor.");
    }
});
}

const formLogin = document.getElementById("formLogin");

if (formLogin) {
    formLogin.addEventListener("submit", async (e) => {
        e.preventDefault(); 

        const usuario = document.getElementById("usuario").value;
        const password = document.getElementById("password").value;

        try {
            const respuesta = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: usuario, password_hash: password }),
            });

            if (respuesta.ok) {
                localStorage.setItem("usuarioLogueado", usuario);
                window.location.href = "home.html";
            } else {
                alert("Correo o contraseña incorrectos");
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            alert("No se pudo conectar con el servidor");
        }
    });
}
