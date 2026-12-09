"use strict";

const listadoRecursos = document.getElementById("listadoRecursos");
const campoBusqueda = document.getElementById("busqueda");
const botonesFiltro = document.querySelectorAll(".filtro");
const sinResultados = document.getElementById("sinResultados");
const resultadoBusqueda = document.getElementById("resultadoBusqueda");
const botonTema = document.getElementById("botonTema");
const iconoTema = document.getElementById("iconoTema");
const botonMenu = document.getElementById("botonMenu");
const navegacion = document.getElementById("navegacion");

let filtroActivo = "todos";

function normalizar(texto) {
  return texto
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function iconoTipo(tipo) {
  return tipo === "apuntes" ? "▤" : "✓";
}

/*Function para crear el article tag de Recursos del apartado 'Apuntes y Ejercicios'*/
function crearTarjetaRecurso(recurso) {
  const articulo = document.createElement("article");
  articulo.className = "recurso";
  articulo.dataset.tipo = recurso.tipo;

  const distintivoNuevo = recurso.nuevo
    ? '<span class="recurso__nuevo">Nuevo</span>'
    : "";

  articulo.innerHTML = `
        <div class="recurso__superior">
            <span class="recurso__tipo">
             <span aria-hidden="true">${iconoTipo(recurso.tipo)}</span>
             ${recurso.tipo}
            </span>
            ${distintivoNuevo}
        </div>
        <h4>${recurso.titulo}</h4>
        <p>${recurso.descripcion}</p>
        <div class="recurso__pie">
            <span class="recurso__meta">${recurso.formato || "Archivo"}</span>
            <a class="recurso__enlace" href="${recurso.archivo}" download>Descargar ↓</a>
        </div>
    `;

  return articulo;
}

/*Function para filtrar los recursos del apartado de Apuntes y Ejercicios*/
function recursosFiltrados() {
  const termino = normalizar(campoBusqueda.value.trim());

  return RECURSOS.filter((recurso) => {
    const coincideTipo =
      filtroActivo === "todos" || recurso.tipo === filtroActivo;
    const texto = normalizar(
      `${recurso.uf} ${recurso.tipo} ${recurso.titulo} ${recurso.descripcion}`,
    );
    const coincideTexto = texto.includes(termino);
    return coincideTipo && coincideTexto;
  });
}

function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  iconoTema.textContent = tema === "oscuro" ? "☀" : "☾";
  botonTema.setAttribute(
    "aria-label",
    tema === "oscuro" ? "Activar tema claro" : "Activar tema oscuro",
  );
}

function alternarTema() {
  const temaActual = document.documentElement.dataset.tema || "claro";
  const temaNuevo = temaActual === "oscuro" ? "claro" : "oscuro";
  localStorage.setItem("tema-mf0233", temaNuevo);
  aplicarTema(temaNuevo);
}

function alternarMenu() {
  const abierto = navegacion.classList.toggle("abierta");
  botonMenu.setAttribute("aria-expanded", String(abierto));
  botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}

function iniciar() {
  /*renderizarRecursos();

  campoBusqueda.addEventListener("input", renderizarRecursos);
  botonesFiltro.forEach((boton) =>
    boton.addEventListener("click", seleccionarFiltro),
  );
  */
  botonTema.addEventListener("click", alternarTema);
  botonMenu.addEventListener("click", alternarMenu);
  document
    .getElementById("botonImprimir")
    .addEventListener("click", () => window.print());

  navegacion.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      navegacion.classList.remove("abierta");
      botonMenu.setAttribute("aria-expanded", "false");
    });
  });

  const temaGuardado = localStorage.getItem("tema-mf0233");
  const prefiereOscuro = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;
  aplicarTema(temaGuardado || (prefiereOscuro ? "oscuro" : "claro"));

  const fecha = new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());
  document.getElementById("fechaActualizacion").textContent =
    `Portal actualizado · ${fecha}`;
}

document.addEventListener("DOMContentLoaded", iniciar, renderizarInicio());
/*
=================================================================================
===== INICIO DE FUNCTIONS PARA LA PROPUESTA DE PLANTILLA MODULOS FORMATIVOS =====
=================================================================================
*/

/*
=================================================================================
Function para mostrar Módulos Formativos || Apartado - (INICIO) .hero___contenido
=================================================================================
*/
function renderizarInicio() {
  //capturamos el contenedor (hero__contenido) para renderizar el inicio
  const heroContenedor = document.querySelector(".hero__contenido");
  //llamamos al contenedor donde irán nuestros los elementos
  heroContenedor.innerHTML = `
     <h2>${certificado.codigo}: ${certificado.titulo}</h2>
        <p class="hero__texto">${certificado.descripcion}</p>
            <div class="hero__acciones">
              <a class="boton boton--principal" href="#recursos"
                >Consultar materiales</a
              >
              <a class="boton boton--secundario" href="${certificado.manual}" download
                >Descargar guía</a
              >
              <a
                class="boton boton--secundario"
                href="rhh/calendario_entregas.pdf"
                download
                >Calendario de entregas por UF</a
              >
            </div>
            <ul class="datos-modulo" aria-label="Datos del módulo">
              <li><strong>${certificado.horas}</strong><span>Horas</span></li>
              <li><strong>${certificado.mf}</strong><span>Módulos Formativos</span></li>
              <li><strong>${certificado.nivel}</strong><span>Nivel</span></li>
            </ul>
    `;

  //Devlovemos el producto final creado a partir del forEach().
  return heroContenedor;
}
//Llamamos a la función para renderizar el Inicio

/*
=============================================================================
Función para mostrar datos de TARJETAS-UF || Apartado - (MODULOS FORMATIVOS)
=============================================================================
*/
function creacionTarjetasMf() {
  //Capturamos el contendor '.rejilla-uf'
  const rejillaUf = document.querySelector(".rejilla-uf");
  //Recorremos el objeto 'modulosFormativos' del archivo .recursos.js
  modulosFormativos.modulos.forEach((modulo) => {
    //Llamamos al contenedor para renderizar las tarjetas de cada modulo
    rejillaUf.innerHTML += `
    <a class="tarjeta-uf" href="#${modulo.codigo}" data-id= ${modulo.id}>
      <span class="tarjeta-uf__numero">${modulo.id}</span>
            <span class="tarjeta-uf__codigo">
              ${modulo.codigo} · ${modulo.horas} h
            </span>
          <strong>${modulo.titulo}</strong>
          <span class='tarjeta-uf__cantidad'>
            Unidades formativas: 
             <span class='tarjeta-uf__numeroDeUf'>
               ${!modulo.unidadesFormativas || modulo.unidadesFormativas.length === 0 ? "No hay UF's" : modulo.unidadesFormativas.length}
              </span>
          </span>
      <span class="tarjeta-uf__enlace">Ver materiales →</span>
    </a>
    `;
  });
  return rejillaUf;
}

/*
==================================================================================================
Function para renderizar el titulo y codigo del Módulo Formativo || Apartado - Biblioteca del Aula
==================================================================================================
*/
function renderizarTituloMf(modulo) {
  const contenedorTitulo = document.querySelector(".modulo");
  contenedorTitulo.innerHTML = `  
      <span class="bloque-uf__indice">${modulo.id}</span>
      <h2 id="${modulo.codigo}">${modulo.codigo}: ${modulo.titulo}</h2>
    `;

  return contenedorTitulo;
}

/*
===================================================================================================================
Function para saber qué modulo formativo fue seleccionado || Apartados - Biblioteca del Aula y Itinerario Formativo
=================================================================================================================== 
*/
function seleccionarModuloMf() {
  //Seleccionamos todas las tarjetas de la clase .tarjeta-uf
  const tarjetas = document.querySelectorAll(".tarjeta-uf");
  //Hacemos un recorrido de todas las tarjetas con el forEach()
  tarjetas.forEach((tarjeta) => {
    //Creamos un addEventListener por cada tarjeta clicada
    tarjeta.addEventListener("click", (e) => {
      e.preventDefault();
      //Recuperamos el id de cada tarjeta de la clase .tarjeta-uf
      const idModulo = tarjeta.dataset.id;
      //Usamos el metodo find() para saber qué módulo fue clicado para renderizar
      const moduloSleccionado = modulosFormativos.modulos.find(
        (modulo) => modulo.id == idModulo,
      );
      //Llamamos a la funcion y renderizamos el modulo seleccionado
      renderizarTituloMf(moduloSleccionado);

      //Capturamos todos los módulos renderizados para poder mostrar el modulo clickado
      const modulos = document.querySelectorAll(".modulos");

      //Ocultamos todos los modulos
      modulos.forEach((modulo) => {
        modulo.classList.remove("active");
      });

      //Localizamos el módulo clickado con el ID correspondiente
      const moduloClickado = document.querySelector(`
          .modulos[data-id="${idModulo}"]
        `);

      //Mostramos el modulo clickado
      if(moduloClickado){
        moduloClickado.classList.add("active")
      }
      
      //Seleccionamos la biblioteca para hacer un scroll-down automático una vez seleccionada la tarjeta
      const bibliotaAula = document.querySelector(".modulo");

      //llamamos a la variable y desplazamos de manera suave hasta el apartado
      bibliotaAula.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
}

//Llamamos
creacionTarjetasMf();
seleccionarModuloMf();

/*
=======================================================================
Funciones para renderizado de Modulos || Apartado - Biblioteca del Aula
=======================================================================
*/

//1. Función principal: renderizado de módulos
function renderizarModulos() {
  //Limpiamos el contenedor donde pondremos nuestros módulos
  listadoRecursos.innerHTML = "";
  //Capturamos el array de módulos del archivo recursos.js
  const modulos = modulosFormativos.modulos;
  //recorremos los módulos con forEach()
  modulos.forEach((modulo) => {
    let contenido = "";
    //Creamos un if statement para ver si los modulos tiene Uf's o no
    if (modulo.unidadesFormativas.length > 0) {
      //Si hay Uf's se renderiza las Uf del módulo
      contenido = renderizarUf(modulo.unidadesFormativas);
    } else {
      //Si no hay Uf's se renderizarán los temarios, ejercicios y apuntes
      contenido = `
        <p class='msg-no-uf'>Este módulo no tiene Unidades Formativas.</p>
        ${renderizarTemarios(modulo.temarios)}
        ${renderizarApuntes(modulo.apuntes)}
        ${renderEjercicios(modulo.ejercicios)}
    
    `;
    }
    listadoRecursos.innerHTML += `
      <section class="modulos" data-id=${modulo.id}>
        <details>
          <summary>${modulo.codigo}: ${modulo.titulo}</summary>
          ${contenido}
        </details>
      </section>
    `;
  });
}

//2. Función Uf's: renderizado de Unidades Formativas
function renderizarUf(unidadesFormativas) {
  //Creamos el contenedor donde renderizaremos nuestras unidades formativas
  let contenidoUf = "";
  //Recorremos las unidades formativas con forEach()
  unidadesFormativas.forEach((uf) => {
    //Construimos el contenido de cada Unidad Formativa
    contenidoUf += `
    <details>
      <summary>
        <div class="uf-cabecera">
          <span class="uf-codigo">${uf.uf}: </span>
            <span class="uf-titulo">
              ${uf.titulo}
            </span>
          <span class="uf-horas">${uf.horas} h</span>
        </div>
      </summary>
       ${renderizarTemarios(uf.temarios)}
      ${renderizarApuntes(uf.apuntes)}
     ${renderEjercicios(uf.ejercicios)}
    </details>  
    `;
    //Llamamos despues del tag <summary> las funciones de renderizar temarios, ejercicios y apuntes
  });
  //Devolvemos lo creado dentro del forEach()
  return contenidoUf;
}

//3. Función temarios: renderizado de temarios
//Ponemos un valor vacío determinado para temarios
function renderizarTemarios(temarios) {
  /* 
    - Creamos el contenedor HTML para los temarios
    - Usamos un operador ternario para saber si hay o no temarios disponibles dentro de los MF
  */
  return `
  <div class="temarios">
   <h3>Temarios</h3>
    <ul>
      ${
        temarios.length > 0
          ? temarios.map((temario) => `<li>${temario}</li>`).join("")
          : "<li>No hay temarios disponibles</li>"
      }
    </ul>
  </div>
  `;
}

//4. Funcióin Apuntes: renderizado de los apuntes
//Ponemos un valor vacío determinado para apuntes
function renderizarApuntes(apuntes = []) {
  /*
  - Creamos un contenedor HTML para los apuntes
  - Usamos un operador ternario para saber si hay o no temarios disponibles dentro de las UF's
*/
  return `
  <details class='apuntes'>
    <summary>Apuntes</summary>
      ${
        apuntes.length > 0
          ? apuntes.map((apunte) => `<p>${apunte}</p>`).join("")
          : "<p>No hay apuntes disponibles</p>"
      }
  </details>
`;
}

//5. Función Ejercicios: renderizado de los ejercicios
//Ponemos un valor vacío determinado para ejercicios
function renderEjercicios(ejercicios = []) {
  /*
  - Creamos un contenedor HTML para los apuntes
  - Usamos un operador ternario para saber si hay o no ejercicios disponibles en las UF's
 */
  return `
  <details class="ejercicios">
    <summary>Ejercicios</summary>
     ${
       ejercicios.length > 0
         ? ejercicios.map((ejercicio) => `<p>${ejercicio}</p>`).join("")
         : "<p>No hay ejercicios disponibles</p>"
     }
  </details>
  `;
}
renderizarModulos();
