//Repaso condicionales y bucles

//if-else if-else
/*
const nota = parseFloat(prompt("Ingrese la nota de su examen del 0 al 10"));

console.log(nota)


if(nota < 4){
    console.log("Desaprobado")
}else if(nota <7){
    console.log("Aprobado")
}
else{
    console.log("Promocionado")
}

//switch

const diaSemana = "jueves";

switch(diaSemana){
    case "sabado":
    case "domingo":
        console.log("Es fin de semana");
            break;
    
    case "jueves":
        console.log("dia de semana");
        break;
       }     

//bucle for


for(let i=1; i<=10; i++){
    console.log(`esto es texto plano 4x${i}=${4*i}`);
}
   

//bucle while


console.log("Despegue de la NASA");

let contador = 10;

while(contador>=0){
    console.log(contador)
    contador--;
}

console.log("El despegue fue un exito!")



//Funciones!!!!

function holaMundo(){
    console.log("Hola mundo!")
}

holaMundo();


function suma(){
    console.log(4+2);
}

suma();


precioConIva(111111)

function precioConIva(precio){
    const precioConIva = precio*1.21; // precio+21%
    console.log("Precio sin IVA: $"+precio+ ", precio con Iva "+precioConIva);
}

precioConIva(50000);
precioConIva(10000)
precioConIva(100)


mostrarPropina(11111)
const mostrarPropina = function(cuenta){
    console.log("Propina Sugerida:$ "+cuenta*0.1) //Propinas de aprox el 10%
    console.log("Total con propina= $"+ cuenta*1.1)
};

mostrarPropina(30000);


//parametros y argumentos


function pedirPizza(variedad){ //Variedad es el parametro
console.log("Se recibio el pedido, sale una pizza de "+ variedad)

}

pedirPizza("muzzarela");  //Muzzarela es el argumento
pedirPizza("cantimpalo")
 

//valor devuelto con return

function triplicar(numero){
    return numero*3; //Envia el resultado hacia fuera de la funcion
}

let resultadoTriplicar = triplicar(25);
console.log(resultadoTriplicar)


function nombreUsuario(nombre,apellido){
    return nombre + " " + apellido; 
}

const nombreApellido = nombreUsuario("Lionel", "Messi");
console.log(nombreApellido)

console.log("Bienvenido "+ nombreApellido + " tu usuario fue registrado")


const multiplicar = (a,b) =>  a*b;

console.log(multiplicar(5,2));

const saludo = () => "Hola mundo, desde funcion flecha";

console.log(saludo())


//Scope Global
let variableGlobal = "Esta es mi variable global";
console.log("Esta es mi variable =>:", variableGlobal);



function mostrarVariable(){
    console.log("Esta es mi variable =>:", variableGlobal);
}

variableGlobal = "cambio1";

mostrarVariable();


variableGlobal = "cambio 2";
console.log(variableGlobal)


mostrarVariable();


//Variable local

console.log(descuento)

function calcularDescuento(precio){
    let descuento = 0.15; //VARIABLE LOCAL
    console.log(descuento)
    return precio*descuento; 
}

console.log(calcularDescuento(20000))

console.log(descuento)
*/






































































