const { createElement } = require("react");

// Apartado A: Inicializar Página
function inicializar_datos(){
    atletas = [
        new Atleta(14,"Manolo","Rodríguez","Senior","100 metros",48,12.2),
        new Atleta(28,"Elena","Fernández","Sub-20","Salto de Longitud",21,10),
        new Atleta(30,"Sara","Díaz","Sub-16","400 metros",13,10.1),
        new Atleta(99,"Rodrigo","Mendoza","Máster","1500 metros",32,30.8),
        new Atleta(1,"Rubén","Roldán","Sub-20","100 metros",48,12.2),
        new Atleta(64,"Alejandro","Galipienso","Sub-20","400 metros",19,9.4),
        new Atleta(91,"Marcos","Rueda","Sub-18","1500 metros",17,29.2),
        new Atleta(133,"Miguel","Díaz","Sub-20","100 metros",19,4.2)
    ];
}

function imprimir_tabla(atletas){
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    vaciar_tabla();
    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
        cuerpo_tabla.appendChild(tr);

        Object.values(atleta).forEach((datos) => {
            const td = document.createElement("td");
            td.textContent = datos;
            tr.appendChild(td);
        });
    });
    mostrar_info(atletas,atletas);
}

function vaciar_tabla(){
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}

function filtrar_atletas(atletas){
    const nombre = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.nombre.trim().toUpperCase().includes(nombre.toUpperCase()));
    imprimir_tabla(filtro);
    mostrar_info(filtro,atletas);
    if(filtro.length == 0){
        const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
        const span = document.createElement("span");
        span.classList.add("mensaje-vacio");
        span.textContent = "No hay datos";
        cuerpo_tabla.appendChild(span);
    }
}

// Apartado B: Buscar atletas por Categoría
function atletas_categoria(atletas){
    const categoria = window.prompt("Introduzca la categoría: ");
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase() == categoria.toUpperCase());
    imprimir_tabla(filtro);
    mostrar_info(filtro,atletas);
}

// Apartado C: Mostrar todos los Atletas
function limpiar_filtro(){
    imprimir_tabla(atletas);
    let inputBusqueda = document.getElementById("input-busqueda");
    inputBusqueda.value = "";
}

// Apartado D: Calcular estadísticas del Club
function calcular_estadisticas(atletas){
    let totalEdades = atletas.map(atleta => atleta.edad).reduce((edad,acum)=>acum+edad);
    let mas_viejo = [];
    let mas_joven = [];
    mas_viejo = atletas.slice().sort((a1,a2) => a2.edad - a1.edad);
    mas_joven = atletas.slice().sort((a1,a2) => a1.edad - a2.edad);

    let msgEstadisticas = document.getElementById("msg-estadisticas");
    let mensaje1 = document.createElement("p");
    mensaje1.textContent = `La edad media de los atletas es ${totalEdades/atletas.length}`;
    let mensaje2 = document.createElement("p");
    mensaje2.textContent = `El atleta más Viejo es: ${mas_viejo[0].toString()}`;
    let mensaje3 = document.createElement("p");
    mensaje3.textContent = `El atleta más joven es: ${mas_joven[0].toString()}`;
    msgEstadisticas.appendChild(mensaje1);
    msgEstadisticas.appendChild(mensaje2);
    msgEstadisticas.appendChild(mensaje3);
}

// Apartado E: Incorporar un nuevo Atleta
function inscribir_atleta(atletas){
    let dorsal = parseInt(window.prompt("Introduzca el dorsal del Atleta: "));
    let nombre = window.prompt("Introduzca el Nombre del Atleta: ");
    let apellidos = window.prompt("Introduzca los Apellidos del Atleta: ");
    let categoria = window.prompt("Introduzca la Categoría del Atleta: ");
    let especialidad = window.prompt("Introduzca la Especialidad del Atleta: ");
    let edad = window.prompt("Introduzca la Edad del Atleta: ");
    let mejor_marca = window.prompt("Introduzca la Mejor Marca del Atleta: ");
    atletas.push(new Atleta(dorsal,nombre,apellidos,categoria,especialidad,edad,mejor_marca));
    imprimir_tabla(atletas);
}

// Apartado F: Dar de Baja a un Atleta
function dar_de_baja(atletas){
    let dorsal = window.prompt("Introduzca el dorsal del atleta a eliminar: ");
    let posicionEliminar = atletas.findIndex(atleta => atleta.dorsal == dorsal);
    atletas.splice(posicionEliminar,1);
    imprimir_tabla(atletas);
}

// Apartado G: Ordenar los Atletas


// Apartado H: Mostrar Información del listado
function mostrar_info(array,atletas){
    const pie_tabla = document.getElementById("pie-tabla-atletas");
    const td = document.getElementById("contenedor-pie");
    td.textContent = `Se muestran ${array.length} de ${atletas.length} atletas registrados`;
    pie_tabla.appendChild(td);
}


// Apartado I: Mejorar las marcas personales
function mejorar_marca(atletas){
    let porcentaje_mejora = window.prompt("Introduzca el procentaje de mejora de las marcas: ");
    if(porcentaje_mejora <= 0 || porcentaje_mejora > 100){
        window.alert("La mejora debe ser positiva, distinta de 0 y menor o igual a 100");
    }else{
        for(atleta of atletas){
            let mejora = atleta.mejor_marca * (porcentaje_mejora/100);
            atleta.mejor_marca -= mejora;
        }
        imprimir_tabla(atletas);
    }
}

// Apartado J: Detectar atletas Duplicados
function eliminar_duplicados(atletas){
    let atletas_sin_duplicados = new Set();
    atletas.forEach(atleta => atletas_sin_duplicados.add(atleta));
    atletas = [...atletas_sin_duplicados];
    imprimir_tabla(atletas);
}

// Apartado K: Vaciar el registro de Atletas
function vaciar_registro(atletas){
    let confirmacion = window.confirm("¿Está seguro de eliminar a todos los atletas?");
    if(confirmacion){
        atletas.splice(0,atletas.length);
        imprimir_tabla(atletas);
    }
}

