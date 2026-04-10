import usuarios from "./usuarios.js"


//1. Obtener los usuarios activos
const usuariosActivos = (usuarios) => {
    let usuariosEncontrados = []
    usuarios.forEach(usuario => {
        if (usuario.activo) {
            usuariosEncontrados.push(usuario)
        }
    });
    return usuariosEncontrados
}

console.log(usuariosActivos(usuarios))

//2. Listar nombres y ciudades
const listarNombresCiudades = (usuarios) => {
    let arr = []
    usuarios.forEach(usuario => {
        arr.push(`${usuario.nombre} - ${usuario.domicilio.ciudad}`)
    });
    return arr;
}

console.log(listarNombresCiudades(usuarios))

//3. Agrupar usuarios por ciudad
const agrupar = (usuarios) => {
    return usuarios.reduce((acumulador, usuario) => {
        const nombre = usuario.nombre;
        const ciudad = usuario.domicilio.ciudad;

        if (!acumulador[ciudad]) {
            acumulador[ciudad] = [];
        }

        acumulador[ciudad].push(nombre);

        return acumulador;
    }, {});
}

console.log(agrupar(usuarios))

//4. Calcular el promedio de edad de los usuarios activos
const calcularPromedioEdad = (usuarios) => {
    let suma = 0
    let contador = 0
    usuarios.forEach(usuario => {
        if (usuario.activo) {
            contador++
            suma += usuario.edad
        }
    });
    return `Edad promedio: ${(Math.round(suma / contador))}`
}

console.log(calcularPromedioEdad(usuarios))