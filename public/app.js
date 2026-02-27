let usuarioActual = null;

function login() {
    fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: document.getElementById('username').value,
            password: document.getElementById('password').value
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            usuarioActual = data.user;
            localStorage.setItem("usuario", JSON.stringify(data.user));
            window.location.href = "dashboard.html";
        } else {
            alert("Credenciales incorrectas");
        }
    });
}

function registrarAsistencia() {
    fetch('/asistencia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: usuarioActual.id })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}

function verReportes() {
    fetch('/reportes')
    .then(res => res.json())
    .then(data => {
        document.getElementById("contenido").innerHTML =
            "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
    });
}

function enviarJustificacion() {
    const motivo = prompt("Ingrese el motivo:");
    fetch('/justificacion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId: usuarioActual.id,
            motivo
        })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}

window.onload = function() {
    usuarioActual = JSON.parse(localStorage.getItem("usuario"));
};