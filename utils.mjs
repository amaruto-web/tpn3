import fs from 'fs';

class Superheroe {
    constructor(id, nombreSuperheroe, nombreReal, nombreSociedad, edad, planetaOrigen, debilidad, poder, habilidadEspecial, aliado, enemigo) {
        this.id = id;
        this.nombreSuperheroe = nombreSuperheroe;
        this.nombreReal = nombreReal;
        this.nombreSociedad = nombreSociedad;
        this.edad = edad;
        this.planetaOrigen = planetaOrigen;
        this.debilidad = debilidad;
        this.poder = poder;
        this.habilidadEspecial = habilidadEspecial;
        this.aliado = aliado;
        this.enemigo = enemigo;
    }
}

export function leerSuperheroes(ruta) {
    const datos = fs.readFileSync(ruta, 'utf8');
    const superheroesArray = JSON.parse(datos);
    
    const superheroes = superheroesArray.map(hero => 
        new Superheroe(
            hero.id, 
            hero.nombreSuperhero || hero.nombreSuperheroe, // Esto arregla el problema del nombre
            hero.nombreReal, 
            hero.nombreSociedad, 
            hero.edad, 
            hero.planetaOrigen, 
            hero.debilidad, 
            hero.poder, 
            hero.habilidadEspecial, 
            hero.aliado, 
            hero.enemigo
        )
    );

    superheroes.sort((a, b) => a.nombreSuperheroe.localeCompare(b.nombreSuperheroe));
    return superheroes;
}

export function agregarSuperheroes(rutaOriginal, rutaNuevos) {
    const datosOriginales = fs.readFileSync(rutaOriginal, 'utf8');
    const datosNuevos = fs.readFileSync(rutaNuevos, 'utf8');
    
    const listaOriginal = JSON.parse(datosOriginales);
    const listaNuevos = JSON.parse(datosNuevos);

    // Combinamos las listas
    const listaCompleta = [...listaOriginal, ...listaNuevos];
    
    // Guardamos la unión de los 7 héroes en el archivo original
    fs.writeFileSync(rutaOriginal, JSON.stringify(listaCompleta, null, 2), 'utf8');
    console.log('--> ¡Base de datos actualizada con éxito!');
}