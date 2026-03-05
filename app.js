import express from 'express'

//crear una onstancia de Express
const app = express();

//configurar el puerto en el que el servidor escuchara
const PORT = 3000;

//ruta basica
app.get('/', (reg, res) => {
    res.send('¡Hola mundo!');
});

//iniciar el servidor
app.listen(PORT, () => {
    console.log ('Servidor corriendo attp://localhost:${PORT}');
});

//Ruta GET con parametro de ruta
// solicitud: hhtp://localhost:300/user/123
app.get ('/user/:id',(req, res) => {
    const userId = req.params.id;
    res.send('Perfil del usuario ID: ${userId}');
});

//ruta GET con multiples parametros
// solicitud: http://localhost:3000/product/electronics/456
app.get('/prodect/:category/:id',(req, res) => {
    const userId = req.params.id;
    res.send('Perfil del usuario con ID: ${userId}');
});

//ruta GET con multiples parametros
// solicitud: http://localhost:3000/product/electronics/456
app.get('/prodect/:category/:id',(req, res) => {
    const {category, id} = req.params;
    res.send('Categoria: ${category}, ID del producto: ${id}');
});

//ruta GET con parametros de consulta
//Solicitud: http://localhost:3000/search?q=javascript
app.get('/search',(req, res) => {
    const query = req.query.q;
    res.send('Resultados de busqueda para: ${query}');
});

//ruta GET con multiples parametros de consulta
//solicitud: http://localhost:3000/filter?type=book&minPrice=10&maxPrice=50
app.get ('/filter',(req, res) => {
    const {type, minPrince, maxPrice} = req.query;
    res.send('filtrar por tipo: ${type}, rango de precios: ${minPrice} - ${maxPrice}');
});
