const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const app = express();


app.use(bodyParser.json());
app.use(express.static('public'));

let usuarios = [
  { id: 1, username: "aprendiz1", password: "1234", rol: "aprendiz", fallas: 0 },
  { id: 2, username: "instructor1", password: "1234", rol: "instructor" },
  { id: 3, username: "admin1", password: "1234", rol: "admin" }
];

let asistencias = [];
let justificaciones = [];
let notificaciones = [];

// LOGIN
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = usuarios.find(u => u.username === username && u.password === password);

  if (user) {
    res.json({ success: true, user });
  } else {
    res.json({ success: false });
  }
});

// REGISTRAR ASISTENCIA
app.post('/asistencia', (req, res) => {
  const { userId } = req.body;

  asistencias.push({
    id: uuidv4(),
    userId,
    fecha: new Date()
  });

  res.json({ message: "Asistencia registrada correctamente" });
});

// GENERAR ALERTA AUTOMÁTICA
function verificarAlertas() {
  usuarios.forEach(user => {
    if (user.fallas >= 3) {
      notificaciones.push({
        mensaje: `⚠ Alerta de deserción para ${user.username}`,
        fecha: new Date()
      });
    }
  });
}

// ENVIAR JUSTIFICACIÓN
app.post('/justificacion', (req, res) => {
  const { userId, motivo } = req.body;

  justificaciones.push({
    id: uuidv4(),
    userId,
    motivo,
    estado: "Pendiente"
  });

  res.json({ message: "Justificación enviada" });
});

// OBTENER REPORTES
app.get('/reportes', (req, res) => {
  res.json({
    usuarios,
    asistencias,
    justificaciones,
    notificaciones
  });
});
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});