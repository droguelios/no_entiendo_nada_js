const productos = {
    producto1:{
        id:1,
        nombre:"laptop",
        precio:3500
    },
    producto2:{
        id:2,
        nombre:"mouse",
        precio:80
    },
    producto3:{
        id: 2,
        nombre:"teclado",
        precio:150  
    }
};
const validaerproductos = (producto) =>{
    return(
    producto.id!== undefined &&
    typeof producto.id === "number" &&
    producto.nombre &&
    typeof producto.nombre ==="string" &&
    producto.precio !== undefined &&
    typeof producto.precio === "number" &&
    producto.precio > 0   
    );
};
console.log("validacion de productos")
for (const key in productos){
    if(validaerproductos(productos[key])){
    console.log(`${productos[key].nombre} es válido`);
    }else{
        console.log(`Producto inválido: ${key}`);
    }
}
const numeros = new set([1,2,3,3,4,5,5,6]);

console.log("contenido inicial del set (sin duplicaciones):");
console.log(numeros);

numeros.add(7);
console.log(numeros);

console.log("set despues de agregar 7:");
console.log(numeros);

console.log("existe el numero 3?")
console.log (numeros.has(3));

numero.delete(2);
console.log("set despues de eliminar el 2:")
console.log(numeros);

console.log("reconocimiento el set:")
for( const numero of numeros){
    console.log(`numero: ${numero}`)
}
const categoriasproductos = new Map();

categoriasproductos.set("tecnologia" , "laptop");
categoriasproductos.set("accesorios" , "mouse");
categoriasproductos.set("perifericos", "teclado");

console.log("productos(for in):");
for (const key in productos){
    console.log(`${key}:`,productos[key]);
}
console.log("clave del objeto productos:")
console.log(Object.keys(productos));

console.log("valores del objeto productos:")
console.log(Object.values(productos));

console.log("valores del objeto productos:");
console.log(Object.values(productos));

console.log("categorias y productos (map)");
categoriasproductos.forEach((producto,categoria)=>{
console.log(`categoria: ${categoria} → Producto: ${producto}`)
}
)
console.log("prueba final")

console.log("lista completa de productos:")
console.log(productos);

console.log("lista de numeros unicos")
console.log(numeros);

console.log("categorias y nombres de productos")
console.log(categoriasproductos);   
