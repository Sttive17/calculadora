var valorActual = "";
var valorAnterior = "";
var operacion = "";
var operacionTerminada = false;

function actualizarPantalla() {
    var display = document.getElementById("display");
    var historial = document.getElementById("historial");

    // Actualizar el historial superior (la operacion que se está haciendo)
    if (operacion !== "") {
        historial.innerText = valorAnterior + " " + operacion;
    } else {
        historial.innerText = "";
    }

    // Actualizar pantalla principal
    if (valorActual === "") {
        if (valorAnterior === "") {
            display.value = "0";
        } else {
            display.value = valorAnterior;
        }
    } else {
        display.value = valorActual;
    }
}

function agregarNumero(numero) {
    if (operacionTerminada) {
        valorActual = "";
        operacionTerminada = false;
        document.getElementById("historial").innerText = "";
    }
    if (numero === "." && valorActual.includes(".")) {
        return;
    }
    valorActual = valorActual + numero;
    actualizarPantalla();
}

function seleccionarOperacion(op) {
    if (valorActual === "" && valorAnterior === "") return;
    
    // Si ya hay una operación y se cambia por otra sin poner un número
    if (valorActual === "" && valorAnterior !== "") {
        operacion = op;
        actualizarPantalla();
        return;
    }
    
    if (valorAnterior !== "") {
        calcularInterno();
    }
    operacion = op;
    valorAnterior = valorActual;
    valorActual = "";
    operacionTerminada = false;
    actualizarPantalla();
}

function calcularInterno() {
    var resultado;
    var anterior = parseFloat(valorAnterior);
    var actual = parseFloat(valorActual);
    
    if (isNaN(anterior) || isNaN(actual)) return;

    if (operacion === "+") {
        resultado = anterior + actual;
    } else if (operacion === "-") {
        resultado = anterior - actual;
    } else if (operacion === "×") {
        resultado = anterior * actual;
    } else if (operacion === "÷") {
        if (actual === 0) {
            resultado = "Error";
        } else {
            resultado = anterior / actual;
        }
    } else if (operacion === "^") {
        resultado = Math.pow(anterior, actual);
    } else {
        return;
    }

    valorActual = resultado.toString();
    operacion = "";
    valorAnterior = "";
}

function calcular() {
    if (valorActual === "" || valorAnterior === "" || operacion === "") return;
    
    // Mostrar la operación final en el historial pequeñito
    var historial = document.getElementById("historial");
    historial.innerText = valorAnterior + " " + operacion + " " + valorActual + " =";
    
    calcularInterno();
    
    operacionTerminada = true;
    
    // Solo actualizamos el display principal
    var display = document.getElementById("display");
    display.value = valorActual;
}

function limpiar() {
    valorActual = "";
    valorAnterior = "";
    operacion = "";
    operacionTerminada = false;
    actualizarPantalla();
}

function calcularRaiz() {
    if (valorActual === "") return;
    var actual = parseFloat(valorActual);
    var historial = document.getElementById("historial");
    historial.innerText = "√(" + actual + ") =";
    
    if (actual < 0) {
        valorActual = "Error";
    } else {
        valorActual = Math.sqrt(actual).toString();
    }
    operacionTerminada = true;
    
    var display = document.getElementById("display");
    display.value = valorActual;
}

function calcularPorcentaje() {
    if (valorActual === "") return;
    var actual = parseFloat(valorActual);
    var historial = document.getElementById("historial");
    historial.innerText = actual + "% =";
    
    valorActual = (actual / 100).toString();
    operacionTerminada = true;
    
    var display = document.getElementById("display");
    display.value = valorActual;
}

// Eventos de los botones
window.onload = function() {
    document.getElementById("cero").onclick = function() { agregarNumero("0"); };
    document.getElementById("uno").onclick = function() { agregarNumero("1"); };
    document.getElementById("dos").onclick = function() { agregarNumero("2"); };
    document.getElementById("tres").onclick = function() { agregarNumero("3"); };
    document.getElementById("cuatro").onclick = function() { agregarNumero("4"); };
    document.getElementById("cinco").onclick = function() { agregarNumero("5"); };
    document.getElementById("seis").onclick = function() { agregarNumero("6"); };
    document.getElementById("siete").onclick = function() { agregarNumero("7"); };
    document.getElementById("ocho").onclick = function() { agregarNumero("8"); };
    document.getElementById("nueve").onclick = function() { agregarNumero("9"); };
    document.getElementById("punto").onclick = function() { agregarNumero("."); };

    document.getElementById("suma").onclick = function() { seleccionarOperacion("+"); };
    document.getElementById("resta").onclick = function() { seleccionarOperacion("-"); };
    document.getElementById("multiplicacion").onclick = function() { seleccionarOperacion("×"); };
    document.getElementById("division").onclick = function() { seleccionarOperacion("÷"); };
    document.getElementById("potencia").onclick = function() { seleccionarOperacion("^"); };

    document.getElementById("igual").onclick = function() { calcular(); };
    document.getElementById("reset").onclick = function() { limpiar(); };
    document.getElementById("radicacion").onclick = function() { calcularRaiz(); };
    document.getElementById("porcentaje").onclick = function() { calcularPorcentaje(); };
};