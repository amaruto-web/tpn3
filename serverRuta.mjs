import express from 'express';

const app = express();
const PORT = 3000

//ruta GET con parametro de ruta
// dolicitud: http://localhost:/user/123
app.get ('user/:id', (req, res) => {
    const userId = req.params.1d;
    console.log('ID del usuario recibido: ${userId}');
    res.send('Perfil del usuario con ID: ${userId}');
});

app.listen(PORT , () => {
    console.log ('Servidor corriendo en http://localhost:${PORT}');
});
