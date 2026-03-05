import express from 'express'

const app = express ();
const PORT = 3000

//ruta GET con parametros de consulta
//solicitud: htpp://localhost:profile?edad=30
app.get('/profile', (req, res) => {
    const edad = req.query.edad;
    console.log('Edad recibida: ${edad}');
    res.send('Edad del perfil: ${edad}');
});

app.listen(PORT, () => {
    console.log('Servidor corriendo http://localhost:${PORT}');
});