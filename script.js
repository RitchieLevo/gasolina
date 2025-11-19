function calcularLitros() {
    var elementoKM = document.getElementById("textoKM");
    var elementoRendimiento = document.getElementById("textoRendimiento");
    var resultado = document.getElementById("textoResultado");

    var km = parseFloat(elementoKM.value);
    var rendimiento = parseFloat(elementoRendimiento.value);
    
    var litros = km / rendimiento;
    
    resultado.textContent = "Necesitas " + litros.toFixed(2) + " litros para recorrer " + km + " km";
}