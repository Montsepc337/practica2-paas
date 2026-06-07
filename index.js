const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Practica 2 - Computacion en la Nube');
});

app.get('/api/saludo', (req, res) => {
    res.json({
        mensaje: "Hola desde una aplicacion desplegada en PaaS",
        materia: "Computacion en la Nube",
        semestre: "Octavo"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en puerto ${PORT}`);
});