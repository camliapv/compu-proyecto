function simularSiembra(){

    let voluntarios = parseInt(document.getElementById("voluntarios").value);
    let resultado = document.getElementById("resultado");

    let totalArboles = 0;
    let contador = 0;

    resultado.innerHTML = "";

    for(let i = 1; i <= voluntarios; i++){

        let arboles = parseInt(
            prompt("¿Cuántos árboles sembró el voluntario " + i + "?")
        );

        totalArboles = totalArboles + arboles;
        contador = contador + 1;

        resultado.innerHTML +=
            "Voluntario " + i +
            " sembró " + arboles +
            " árboles <br>";
    }

    let promedio = totalArboles / contador;

    resultado.innerHTML += "<br>";

    resultado.innerHTML +=
        "Total de árboles sembrados: " +
        totalArboles + "<br>";

    resultado.innerHTML +=
        "Promedio por voluntario: " +
        promedio.toFixed(2) +
        " árboles <br>";

    resultado.innerHTML +=
        "<br> Una comunidad que siembra árboles, siembra esperanza.";
}


const boton = document.getElementById("btnCalcular");

boton.addEventListener("click", simularSiembra);