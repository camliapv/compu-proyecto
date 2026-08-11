function calcularConsumo(){

    let personas = parseFloat(document.getElementById("personas").value);
    let litros = parseFloat(document.getElementById("litros").value);
    let resultado = document.getElementById("resultado");

    let consumoDiario = personas * litros;
    let consumoSemanal = consumoDiario * 7;
    let consumoMensual = consumoDiario * 30;

    resultado.innerHTML = "";

    resultado.innerHTML += "Consumo diario: " 
        + consumoDiario.toFixed(2) + " litros <br>";

    resultado.innerHTML += "Consumo semanal: " 
        + consumoSemanal.toFixed(2) + " litros <br>";

    resultado.innerHTML += "Consumo mensual: " 
        + consumoMensual.toFixed(2) + " litros <br>";

    if(consumoDiario <= 100 * personas){
        resultado.innerHTML += "Recomendación: Su consumo de agua es adecuado.";
    }else{
        resultado.innerHTML += "Recomendación: Intente reducir su consumo de agua.";
    }
}

const boton = document.getElementById("btnCalcular");

boton.addEventListener("click", calcularConsumo);