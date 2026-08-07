// ===============================
// VARIABLES
// ===============================

const titulo = document.getElementById("titulo");
const genero = document.getElementById("genero");
const anio = document.getElementById("anio");
const calificacion = document.getElementById("calificacion");

const tablaPeliculas = document.getElementById("tablaPeliculas");

const buscar = document.getElementById("buscar");
const filtro = document.getElementById("filtro");

let peliculas = JSON.parse(localStorage.getItem("peliculas")) || [];
let indiceEditar = null;

// ===============================
// GUARDAR PELÍCULA
// ===============================

function guardarPelicula() {

    if (
        titulo.value.trim() === "" ||
        anio.value.trim() === "" ||
        calificacion.value.trim() === ""
    ) {
        alert("Complete todos los campos.");
        return;
    }

    const pelicula = {

        titulo: titulo.value,
        genero: genero.value,
        anio: anio.value,
        calificacion: calificacion.value

    };

    if (indiceEditar === null) {

        peliculas.push(pelicula);

    } else {

        peliculas[indiceEditar] = pelicula;
        indiceEditar = null;

    }

    localStorage.setItem("peliculas", JSON.stringify(peliculas));

    limpiarFormulario();

    mostrarPeliculas();
}

// ===============================
// MOSTRAR
// ===============================

function mostrarPeliculas() {

    tablaPeliculas.innerHTML = "";

    let textoBuscar = buscar.value.toLowerCase();
    let generoFiltro = filtro.value;

    peliculas.forEach((pelicula, index) => {

        if (
            pelicula.titulo.toLowerCase().includes(textoBuscar) &&
            (generoFiltro === "Todas" || pelicula.genero === generoFiltro)
        ) {

            tablaPeliculas.innerHTML += `

            <tr>

                <td>${pelicula.titulo}</td>

                <td>${pelicula.genero}</td>

                <td>${pelicula.anio}</td>

                <td>${pelicula.calificacion}</td>

                <td>

                    <i
                    class="bi bi-pencil-square"
                    onclick="editarPelicula(${index})">
                    </i>

                    &nbsp;&nbsp;

                    <i
                    class="bi bi-trash-fill"
                    onclick="eliminarPelicula(${index})">
                    </i>

                </td>

            </tr>

            `;

        }

    });

}

// ===============================
// ELIMINAR
// ===============================

function eliminarPelicula(index){

    if(confirm("¿Desea eliminar esta película?")){

        peliculas.splice(index,1);

        localStorage.setItem("peliculas",JSON.stringify(peliculas));

        mostrarPeliculas();

    }

}

// ===============================
// EDITAR
// ===============================

function editarPelicula(index){

    titulo.value = peliculas[index].titulo;

    genero.value = peliculas[index].genero;

    anio.value = peliculas[index].anio;

    calificacion.value = peliculas[index].calificacion;

    indiceEditar = index;

}

// ===============================
// LIMPIAR
// ===============================

function limpiarFormulario(){

    titulo.value = "";

    genero.selectedIndex = 0;

    anio.value = "";

    calificacion.value = "";

}

// ===============================
// BUSCADOR
// ===============================

buscar.addEventListener("keyup",mostrarPeliculas);

// ===============================
// FILTRO
// ===============================

filtro.addEventListener("change",mostrarPeliculas);

// ===============================
// INICIO
// ===============================

mostrarPeliculas();