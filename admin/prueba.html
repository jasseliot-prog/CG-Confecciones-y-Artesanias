<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mi Taller | Prueba</title>
</head>

<body style="background:#f4e6d2;color:#69462f;text-align:center;padding:30px">

<h1>Mi Taller | C & G</h1>

<form id="login">

<input id="correo" type="email"
placeholder="Correo" required>

<br><br>

<input id="clave" type="password"
placeholder="Contraseña" required>

<br><br>

<button id="entrar" type="submit" disabled>
Entrar
</button>

</form>

<p id="estado">Conectando con Firebase...</p>

<script type="module">

const estado = document.getElementById("estado");
const formulario = document.getElementById("login");
const boton = document.getElementById("entrar");

try {

const {auth} = await import("../js/firebase.js");

const {signInWithEmailAndPassword} = await import(
"https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js"
);

estado.textContent = "Firebase conectado";
boton.disabled = false;

formulario.addEventListener("submit", async (e) => {

e.preventDefault();

boton.disabled = true;
estado.textContent = "Verificando cuenta...";

try {

await signInWithEmailAndPassword(
auth,
document.getElementById("correo").value.trim(),
document.getElementById("clave").value
);

estado.textContent = "Inicio de sesión correcto";

} catch(error) {

estado.textContent = "Error: " + error.code;

} finally {

boton.disabled = false;

}

});

} catch(error) {

estado.textContent = "Error de conexión: " + error.message;

}

</script>
</body>
</html>
