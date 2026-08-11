var selector = document.getElementById('deptoSelect');
var btnLimpiar = document.getElementById('btnLimpiar');
var tarjetaInfo = document.getElementById('infoCard')
var imagen = document.getElementById ('deptoImage')
var titulo = document.getElementById ('deptoTitulo')
var descripcion = document.getElementById('deptoDescripción');
var cabecera = document.getElementById('deptoCabecera');
var extension = document.getElementById('deptoExtencion');
var poblacion = document.getElementById('deptoPoblacion');
var clima = document.getElementById('deptoClima');
var turistico = document.getElementById('deptoTuristico');

tarjetaInfo.style.display= 'none';

selector.addEventListener('change', function(){

    var departamento = selector.value;

    if(departamento == "alta-verapaz"){

        tarjetaInfo.style.display = 'block';

        titulo.textContent = "Alta Verapaz";
        descripcion.textContent = "Descripción: Destaca por sus paisajes montañosos, abundante vegetación, ríos y riqueza natural";
        cabecera.textContent = "Cabecera: Cobán";
        extension.textContent = "Extensión territorial: 8,686 km²";
        poblacion.textContent = "Población aproximada:1.4 millones de habitantes ";
        clima.textContent = "Clima predominante:Templado y muy húmedo, rondando los 20°C ";
        turistico.textContent = "Lugar turístico destacado: Semuc Champey";

        imagen.src = "img/Semuc.jpg";
    }

    else if(departamento == "baja-verapaz"){

        tarjetaInfo.style.display = 'block';

        titulo.textContent = "Baja Verapaz";
        descripcion.textContent = "Descripción: Se caracteriza por sus montañas, bosques y diversidad de climas y paisajes naturales.";
        cabecera.textContent = "Cabecera: Cobán";
        extension.textContent = "Extensión territorial: 3,124 km²";
        poblacion.textContent = "Población aproximada: 327,000 a 350,000 habitantes ";
        clima.textContent = "Clima predominante: Clima semicálido y húmedo, entre los  17 °C y 27 °C";
        turistico.textContent = "Lugar turístico destacado: El Biotopo del Quetzal ";

        imagen.src = "img/Biotopo.jpg";

    }

      else if(departamento == "chimaltenango"){

        tarjetaInfo.style.display = 'block';

        titulo.textContent = "Chimaltenango";
        descripcion.textContent = "Descripción: Destaca por su importancia religiosa, especialmente por la ciudad de Esquipulas y su famosa basílica.";
        cabecera.textContent = "Cabecera: Chimaltenango";
        extension.textContent = "Extensión territorial: 1,979 km²";
        poblacion.textContent = "Población aproximada:  730,000 habitantes ";
        clima.textContent = "Clima predominante: Clima como tropical de sabana, entre  22 °C";
        turistico.textContent = " Lugar turístico destacado: Sitio arqueológico de Iximché";

        imagen.src = "img/Iximche.jpg";

    }

    else if(departamento == "chiquimula"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Chiquimula";
    descripcion.textContent = "Descripción: Departamento ubicado en el oriente de Guatemala.";
    cabecera.textContent = "Cabecera: Chiquimula";
    extension.textContent = "Extensión territorial: 2,376 km²";
    poblacion.textContent = "Población aproximada: 415,000 habitantes";
    clima.textContent = "Clima predominante: Cálido y seco, entre los 18 °C y 34 °C";
    turistico.textContent = "Lugar turístico destacado: Basílica de Esquipulas";

    imagen.src = "img/Chiqui.jpg";
}

else if(departamento == "el-progreso"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "El Progreso";
    descripcion.textContent = "Descripción: Se caracteriza por sus paisajes secos, clima cálido y ubicación estratégica en el oriente del país..";
    cabecera.textContent = "Cabecera: Guastatoya";
    extension.textContent = "Extensión territorial: 1,922 km²";
    poblacion.textContent = "Población aproximada: 176,000 habitantes";
    clima.textContent = "Clima predominante: Cálido y seco";
    turistico.textContent = "Lugar turístico destacado: Parque Acuático Guastatoya";

    imagen.src = "img/guasta.jpg";
}

else if(departamento == "escuintla"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Escuintla";
    descripcion.textContent = "Descripción: Es conocido por sus tierras cálidas, actividad agrícola, volcanes y cercanía con la costa del Pacífico.";
    cabecera.textContent = "Cabecera: Escuintla";
    extension.textContent = "Extensión territorial: 4,384 km²";
    poblacion.textContent = "Población aproximada: 733,000 habitantes";
    clima.textContent = "Clima predominante: Cálido tropical, entre los 22 °C y los 36 °C";
    turistico.textContent = "Lugar turístico destacado: Puerto San José";

    imagen.src = "img/escun.jpg";
}

else if(departamento == "guatemala"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Guatemala";
    descripcion.textContent = "Descripción: Es el principal centro urbano, económico y administrativo del país y alberga la Ciudad de Guatemala.";
    cabecera.textContent = "Cabecera: Ciudad de Guatemala";
    extension.textContent = "Extensión territorial: 2,126 km²";
    poblacion.textContent = "Población aproximada: 3.3 millones de habitantes";
    clima.textContent = "Clima predominante: Templado, varia mucho en la épocas del año";
    turistico.textContent = "Lugar turístico destacado: El palacio Nacional de la Cultura";

    imagen.src = "img/cultura.jpg";
}

else if(departamento == "huehuetenango"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Huehuetenango";
    descripcion.textContent = "Descripción: Destaca por sus montañas, diversidad cultural y numerosos pueblos de origen maya.";
    cabecera.textContent = "Cabecera: Huehuetenango";
    extension.textContent = "Extensión territorial: 7,403 km²";
    poblacion.textContent = "Población aproximada: 1.2 millones de habitantes";
    clima.textContent = "Clima predominante: Variado, de templado a frío, eentre los 10 °C y 23 °C";
    turistico.textContent = "Lugar turístico destacado: Mirador Juan Diéguez Olaverri";

    imagen.src = "img/mira.jpg";
}

else if(departamento == "izabal"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Izabal";
    descripcion.textContent = "Descripción: Se caracteriza por su costa caribeña, clima tropical, ríos, lagos y gran riqueza natural";
    cabecera.textContent = "Cabecera: Puerto Barrios";
    extension.textContent = "Extensión territorial: 9,038 km²";
    poblacion.textContent = "Población aproximada: 408,000 habitantes";
    clima.textContent = "Clima predominante: Cálido y húmedo";
    turistico.textContent = "Lugar turístico destacado: Río Dulce";

    imagen.src = "img/rio.jpg";
}

else if(departamento == "jalapa"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Jalapa";
    descripcion.textContent = "Descripción: Es conocido por sus montañas, producción agrícola y paisajes de clima principalmente templado.";
    cabecera.textContent = "Cabecera: Jalapa";
    extension.textContent = "Extensión territorial: 2,063 km²";
    poblacion.textContent = "Población aproximada: 342,000 habitantes";
    clima.textContent = "Clima predominante: Templado";
    turistico.textContent = "Lugar turístico destacado: Laguna del Hoyo";

    imagen.src = "img/hoyo.jpg";
}

else if(departamento == "jutiapa"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Jutiapa";
    descripcion.textContent = "Descripción: Destaca por su actividad agrícola y ganadera y por sus paisajes del suroriente guatemalteco.";
    cabecera.textContent = "Cabecera: Jutiapa";
    extension.textContent = "Extensión territorial: 3,219 km²";
    poblacion.textContent = "Población aproximada: 488,000 habitantes";
    clima.textContent = "Clima predominante: Cálido, entre los 15 °C y 31 °C";
    turistico.textContent = "Lugar turístico destacado: Lago de Güija";

    imagen.src = "img/guija.jpg";
}

else if(departamento == "peten"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Petén";
    descripcion.textContent = "Descripción: Es el departamento más extenso de Guatemala y destaca por sus selvas y sitios arqueológicos mayas.";
    cabecera.textContent = "Cabecera: Flores";
    extension.textContent = "Extensión territorial: 35,854 km²";
    poblacion.textContent = "Población aproximada: 545,000 habitantes";
    clima.textContent = "Clima predominante: Cálido tropical, entre 25 °C a 27 °C";
    turistico.textContent = "Lugar turístico destacado: Parque Nacional Tikal";

    imagen.src = "img/tikal.jpg";
}

else if(departamento == "quetzaltenango"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Quetzaltenango";
    descripcion.textContent = "Descripción:Es uno de los principales centros culturales y comerciales del occidente, conocido también por su clima frío.";
    cabecera.textContent = "Cabecera: Quetzaltenango";
    extension.textContent = "Extensión territorial: 1,951 km²";
    poblacion.textContent = "Población aproximada: 800,000 habitantes";
    clima.textContent = "Clima predominante: Frío y templado";
    turistico.textContent = "Lugar turístico destacado: Fuentes Georginas";

    imagen.src = "img/fuentes.jpg";
}

else if(departamento == "quiche"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Quiché";
    descripcion.textContent = "Descripción: Posee una importante herencia maya y destaca por sus tradiciones, mercados y paisajes montañosos.";
    cabecera.textContent = "Cabecera: Santa Cruz del Quiché";
    extension.textContent = "Extensión territorial: 8,378 km²";
    poblacion.textContent = "Población aproximada: 950,000 habitantes";
    clima.textContent = "Clima predominante: Templado y frío";
    turistico.textContent = "Lugar turístico destacado: Chichicastenango";

    imagen.src = "img/caste.jpg";
}

else if(departamento == "retalhuleu"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Retalhuleu";
    descripcion.textContent = "Descripción: Se caracteriza por su clima cálido, producción agrícola y sitios arqueológicos y recreativos.";
    cabecera.textContent = "Cabecera: Retalhuleu";
    extension.textContent = "Extensión territorial: 1,856 km²";
    poblacion.textContent = "Población aproximada: 326,000 habitantes";
    clima.textContent = "Clima predominante: Cálido, van de los 22 a los 34 °C ";
    turistico.textContent = "Lugar turístico destacado: Parque Arqueológico Tak'alik Ab'aj";

    imagen.src = "img/arque.jpg";
}

else if(departamento == "sacatepequez"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Sacatepéquez";
    descripcion.textContent = "Descripción: Destaca por su arquitectura colonial, tradiciones y riqueza histórica, especialmente en Antigua Guatemala.";
    cabecera.textContent = "Cabecera: Antigua Guatemala";
    extension.textContent = "Extensión territorial: 465 km²";
    poblacion.textContent = "Población aproximada: 330,000 habitantes";
    clima.textContent = "Clima predominante: Templado,  entre los 13 °C y 26 °C";
    turistico.textContent = "Lugar turístico destacado: Antigua Guatemala";

    imagen.src = "img/antigua.jpg";
}

else if(departamento == "san-marcos"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "San Marcos";
    descripcion.textContent = "Descripción: Se caracteriza por su diversidad de climas y por albergar el volcán Tajumulco, el punto más alto de Centroamérica.";
    cabecera.textContent = "Cabecera: San Marcos";
    extension.textContent = "Extensión territorial: 3,791 km²";
    poblacion.textContent = "Población aproximada: 1.0 millón de habitantes";
    clima.textContent = "Clima predominante: Variado, desde cálido hasta frío, suelen ir de los 4°C a los 22°C";
    turistico.textContent = "Lugar turístico destacado: Volcán Tajumulco";

    imagen.src = "img/taju.jpg";
}

else if(departamento == "santa-rosa"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Santa Rosa";
    descripcion.textContent = "Descripción: Destaca por sus lagunas, montañas, zonas agrícolas y paisajes cercanos a la costa del Pacífico.";
    cabecera.textContent = "Cabecera: Cuilapa";
    extension.textContent = "Extensión territorial: 2,955 km²";
    poblacion.textContent = "Población aproximada: 396,000 habitantes";
    clima.textContent = "Clima predominante: Cálido y templado";
    turistico.textContent = "Lugar turístico destacado: Laguna de Ayarza";

    imagen.src = "img/laguna.jpg";
}

else if(departamento == "solola"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Sololá";
    descripcion.textContent = "Descripción: Es reconocido por el Lago de Atitlán, sus volcanes y la riqueza cultural de sus comunidades mayas.";
    cabecera.textContent = "Cabecera: Sololá";
    extension.textContent = "Extensión territorial: 1,061 km²";
    poblacion.textContent = "Población aproximada: 421,000 habitantes";
    clima.textContent = "Clima predominante: Templado y frío";
    turistico.textContent = "Lugar turístico destacado: Lago de Atitlán";

    imagen.src = "img/sol.jpg";
}

else if(departamento == "suchitepequez"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Suchitepéquez";
    descripcion.textContent = "Descripción: Se caracteriza por sus tierras fértiles, clima cálido y una importante producción agrícola.";
    cabecera.textContent = "Cabecera: Mazatenango";
    extension.textContent = "Extensión territorial: 2,510 km²";
    poblacion.textContent = "Población aproximada: 555,000 habitantes";
    clima.textContent = "Clima predominante: Cálido y húmedo";
    turistico.textContent = "Lugar turístico destacado: Mazatenango";

    imagen.src = "img/maza.jpg";
}

else if(departamento == "totonicapan"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Totonicapán";
    descripcion.textContent = "Descripción: Destaca por sus bosques, clima frío, artesanías y fuerte presencia de la cultura maya k'iche'.";
    cabecera.textContent = "Cabecera: Totonicapán";
    extension.textContent = "Extensión territorial: 1,061 km²";
    poblacion.textContent = "Población aproximada: 418,000 habitantes";
    clima.textContent = "Clima predominante: Frío";
    turistico.textContent = "Lugar turístico destacado: Riscos de Momostenango";

    imagen.src = "img/riscos.jpg";
}

else if(departamento == "zacapa"){

    tarjetaInfo.style.display = 'block';

    titulo.textContent = "Zacapa";
    descripcion.textContent = "Descripción: Se caracteriza por su clima cálido y seco, sus paisajes del valle del Motagua y su actividad agrícola.";
    cabecera.textContent = "Cabecera: Zacapa";
    extension.textContent = "Extensión territorial: 2,690 km²";
    poblacion.textContent = "Población aproximada: 245,000 habitantes";
    clima.textContent = "Clima predominante: Cálido y seco";
    turistico.textContent = "Lugar turístico destacado: Museo de Paleontología de Estanzuela";

    imagen.src = "img/museo.jpg";
}

});

btnLimpiar.addEventListener('click', function(){

    selector.value = "";
    tarjetaInfo.style.display = "none";

});