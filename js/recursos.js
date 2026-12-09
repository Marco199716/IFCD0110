/*
=========================================================
Presentación de datos || Módulos Formativos y Certificado
=========================================================
*/

/*Certificados*/
const certificado = {
  codigo: "IFCD0110",
  titulo: "CONFECCÓN Y PUBLICACIÓN DE PÁGINAS WEB.",
  descripcion:
    "Crear y publicar páginas web que integran textos, imágenes y otros elementos, utilizando lenguajes de marcas y editores apropiados, según especificaciones y condiciones de usabilidad dadas y realizar los procedimientos de instalación y verificación de las mismas en el servidor correspondiente.",
  manual: "IFCD0110.pdf",
  horas: 560,
  mf: 3,
  nivel: 2,
};

/*Módulos Formativos */
const modulosFormativos = {
  modulos: [
    //MF0950_2
    {
      id: "MF1",
      codigo: "MF0950_2",
      horas: 210,
      uc: "UC0950_2",
      titulo: "Construcción de páginas web.",
      descripcion:
        "Realizar páginas web para presentar información utilizando herramientas de edición web, siguiendo especificaciones de diseño recibida.",
      //Array de las UFs
      unidadesFormativas: [
        //UF1302
        {
          uf: "UF1302",
          titulo: "Creación de páginas web con lenguajes de marcas.",
          horas: 80,
          temarios: [
            "Unidad 1: Lenguajes de marcas.",
            "Unidad 2: Imágenes y elementos.",
            "Unidad 3: Técnicas de accesibilidad y usabilidad.",
            "Unidad 4: Herramientas de edición web.",
          ],
          //Ejercicios de la UF
          ejercicios: [
            /*Añade los ejercicios aquí */
            'Ejercicio 1: realiza un documento HTML con las etiquetas de encabezado existentes.'
          ],
          //Apuntes de la UF
          apuntes: [
            /* Añade los apuntes aquí */
            'Tema 1: Lenguaje de marcas'
          ],
        },
        //UF1303
        {
          uf: "UF1303",
          titulo: "Elaboración de hojas de estilo.",
          horas: 70,
          temarios: [
            "Hojas de estilo en la construcción de páginas web.",
            "Diseño, ubicación y optimización de los contenidos de una página web.",
          ],
          //Ejercicios de la UF
          ejercicios: [
            /* Añade los ejercicios aquí*/
          ],
          //Apuntes de la UF
          apuntes: [
            /* Añade los apuntes aquí*/
          ],
        },
        //UF1304
        {
          uf: "UF1304",
          titulo: "Elaboración de plantillas y formularios.",
          horas: 60,
          temarios: [
            "Formularios en la construcción de páginas web.",
            "Plantillas en la construcción de páginas web.",
          ],
          //Ejercicios de la UF
          ejercicios: [
            /* Añade los ejercicios aquí */
          ],
          //Apuntes de la UF
          apuntes: [
            /* Añade los apuntes aquí */
          ],
        },
      ],
    },
    //MF0951_2
    {
      id: "MF2",
      codigo: "MF0951_2",
      horas: 180,
      uc: "UC0951_2",
      titulo: "Integración de componentes software en páginas web.",
      descripcion:
        "Interpretar componentes software desarrollados en lenguajes de guión de cliente, siguiendo especificaciones recibidas.",
      unidadesFormativas: [
        //UF1305
        {
          uf: "UF1305",
          titulo: "Programación con lenguajes de guión en páginas web.",
          horas: 90,
          temarios: [
            "Unidad 1: Metodología de la programación.",
            "Unidad 2: Lenguaje de guión.",
            "Unidad 3: Elementos básicos del lenguaje de guión.",
            "Unidad 4: Desarrollo de scripts.",
            "Unidad 5: Gestión de objetos del lenguaje de guión.",
            "Unidad 6: Los eventos del lenguaje de guión.",
            "Unidad 7: Búsqueda y análisis de scripts.",
          ],
          //Ejercicios de la UF
          ejercicios: [
            /*Añade los ejercicios aquí*/
          ],
          //Apuntes de la UF
          apuntes: [
            /*Añade los apuntes aquí*/
          ],
        },
        //UF1306
        {
          uf: "UF1306",
          titulo: "Pruebas de funcionalidades y optimización de páginas web.",
          horas: 90,
          temarios: [
            "Validaciones de datos en páginas web",
            "Efectos especiales en páginas web",
            "Pruebas y verificación en páginas web",
          ],
          //Ejercicios de la UF
          ejercicios: [
            /* Añade los ejercicios aquí */
          ],
          //Apuntes de la UF
          apuntes: [
            /* Añade los apuntes aquí */
          ],
        },
      ],
    },
    //MF0952_2
    {
      id: "MF3",
      codigo: "MF0952_2",
      horas: 90,
      uc: "UC0952_2",
      titulo: "Publicación de páginas web",
      descripcion:
        "Gestionar el sitio web, mediante herramientas de trasnferencia, para ubicar las páginas siguiendo las especificaciones del administrador del sistema.",
      unidadesFormativas: [],
      temarios: [
        "Características de seguridad en la publicación de páginas web.",
        "Herramientas de transferencia de archivos.",
        "Publicación de páginas web.",
        "Pruebas y verificación de páginas web.",
      ],
    },
  ],
};

/*
  ARCHIVO DE CONTENIDOS
  --------------------
  1. Guarda todos los documentos dentro de la carpeta "rhh".
  2. Añade aquí un objeto por cada apunte o ejercicio.
  3. El valor de "tipo" debe ser "apuntes" o "ejercicios".
  4. La ruta debe comenzar por "rhh/".
*/
/*
//Unidades
const UNIDADES = [
  {
    codigo: "UF0319",
    horas: 30,
    titulo:
      "Sistema operativo, búsqueda de la información, Internet/Intranet y correo electrónico",
    descripcion:
      "Organización de archivos, manejo del sistema operativo, navegación, búsqueda de información y comunicación mediante correo electrónico.",
  },
  {
    codigo: "UF0320",
    horas: 30,
    titulo: "Aplicaciones informáticas de tratamiento de textos",
    descripcion:
      "Creación, edición y presentación de documentos profesionales mediante procesadores de texto.",
  },
  {
    codigo: "UF0321",
    horas: 50,
    titulo: "Aplicaciones informáticas de hojas de cálculo",
    descripcion:
      "Diseño de hojas, fórmulas, funciones, gráficos y tratamiento de datos para tareas administrativas.",
  },
  {
    codigo: "UF0322",
    horas: 50,
    titulo: "Aplicaciones informáticas de bases de datos relacionales",
    descripcion:
      "Creación y explotación de bases de datos mediante tablas, relaciones, consultas, formularios e informes.",
  },
  {
    codigo: "UF0323",
    horas: 30,
    titulo:
      "Aplicaciones informáticas para presentaciones: gráficas de información",
    descripcion:
      "Diseño de presentaciones claras, estructuradas y visualmente eficaces para comunicar información.",
  },
];

//Recursos
const RECURSOS = [
  {
    uf: "UF0319",
    tipo: "apuntes",
    titulo: "Guía inicial de la UF0319",
    descripcion: "Documento de presenctación de los contenidos principales.",
    archivo: "rhh/uf0319/apuntes/rrh1.pdf",
    formato: "Presentación Ordenador,perifiericos y SO",
    nuevo: true,
  },
  {
    uf: "UF0319",
    tipo: "apuntes",
    titulo: "Sistema Operativo y hardware",
    descripcion:
      "Documento de ejemplo para presentar los contenidos y la organización de la unidad.",
    archivo: "rhh/uf0319/apuntes/gestion_archivos.pdf",
    formato: "Explicación de lo que es un sistema de archivos",
    nuevo: true,
  },
  {
    uf: "UF0319",
    tipo: "apuntes",
    titulo: "Sistema Operativo sistema de Archivo",
    descripcion: "Listado de sistemas de archivos",
    archivo: "rhh/uf0319/apuntes/lista_de_sistema_dearchivos.png",
    formato: "Lista de sistemas de archivos. imagen",
    nuevo: true,
  },
  {
    uf: "UF0319",
    tipo: "apuntes",
    titulo: "Glosario terminos informaticos",
    descripcion: "Glosario de terminos inforrmaticos.",
    archivo: "rhh/uf0319/apuntes/Glosario_Informático.pdf",
    formato: "PDF",
    nuevo: true,
  },
  {
    uf: "UF0319",
    tipo: "apuntes",
    titulo: "Infografía DCHCP IP y DNS",
    descripcion: "¿Cómo se conecta un ordenador a una red mediante DHCP?.",
    archivo: "rhh/uf0319/apuntes/infografia_redes.png",
    formato: "Imagen",
    nuevo: true,
  },
  {
    uf: "UF0319",
    tipo: "ejercicios",
    titulo: "Actividad inicial 0: organización de archivos",
    descripcion: "Recurso para la compresión de una nomina con contraseña.",
    archivo: "rhh/uf0319/ejercicios/nomina.pdf",
    formato: "PDF",
  },

  {
    uf: "UF0319",
    tipo: "ejercicios",
    titulo: "Actividad inicial 1: organización de archivos",
    descripcion:
      "Ejercicio de ejemplo sobre carpetas, nombres de archivo y compresión de documentos.",
    archivo: "rhh/uf0319/ejercicios/ejercicio_1.zip",
    formato: "ZIP",
  },
  {
    uf: "UF0319",
    tipo: "ejercicios",
    titulo: "Propuesta de puestos de trabajo",
    descripcion:
      "Listado de sugerencias de 10 puestos de trabajo para la actividad de evaluación continua.",
    archivo: "rhh/uf0319/ejercicios/propuesta_puestos.pdf",
    formato: "PDF",
  },
  {
    uf: "UF0319",
    tipo: "ejercicios",
    titulo:
      "Actividad Evaluación Continua: Gestión integral de un puesto de trabajo digital administrativo",
    descripcion: "Actividad individual de evaluación continua",
    archivo: "rhh/uf0319/ejercicios/uf3019_ec1.pdf",
    formato: "PDF",
  },
  {
    uf: "UF0320",
    tipo: "apuntes",
    titulo: "Guía inicial de la UF0320",
    descripcion:
      "Documento de ejemplo para introducir el tratamiento de textos.",
    archivo: "rhh/uf0320/apuntes/guia_uf0320.txt",
    formato: "TXT",
    nuevo: true,
  },
  {
    uf: "UF0320",
    tipo: "ejercicios",
    titulo: "Actividad de Evaluación continua",
    descripcion:
      "Elaboración de un dossier documental corporativo con procesador de textos",
    archivo: "rhh/uf0320/ejercicios/uf3020_ec1.pdf",
    formato: "PDF",
  },
  {
    uf: "UF0321",
    tipo: "ejercicios",
    titulo: "Ejercicios de refuerzo y repaso del contenido",
    descripcion: "Recopilatorio ejercicios nivel básico/medio",
    archivo: "rhh/uf0321/ejercicios/repaso_excel.rhh.xlsx",
    formato: "xlsx",
  },
  {
    uf: "UF0321",
    tipo: "ejercicios",
    titulo: "Actividad de Evaluación continua",
    descripcion:
      "Tratamiento y análisis de datos administrativos con hoja de cálculo",
    archivo: "rhh/uf0321/ejercicios/uf3021_ec1.pdf",
    formato: "pdf",
  },
  {
    uf: "UF0322",
    tipo: "apuntes",
    titulo: "Cuestionario orientación examen",
    descripcion:
      "Parrilla de 110 preguntas para la preparación al examen, en la última hoja tienes el solucionario.",
    archivo: "rhh/uf0322/apuntes/Cuestionario_MF0233_2_Ofimatica.pdf",
    formato: "TXT",
    nuevo: true,
  },
  {
    uf: "UF0322",
    tipo: "ejercicios",
    titulo: "Actividad inicial: diseño de una base de datos",
    descripcion:
      "Ejercicio de ejemplo para identificar tablas, campos, claves y relaciones.",
    archivo: "rhh/uf0322/ejercicios/concesionario.pdf",
    formato: "PDF",
  },
  {
    uf: "UF0322",
    tipo: "ejercicios",
    titulo: "lista de datos",
    descripcion:
      "Ejercicio de ejemplo para identificar tablas, campos, claves y relaciones.",
    archivo: "rhh/uf0322/ejercicios/listado_datos_base.pdf",
    formato: "PDF",
  },
  {
    uf: "UF0322",
    tipo: "ejercicios",
    titulo: "Actividad EC",
    descripcion: "Ejercicio de Evaluación continua.",
    archivo: "rhh/uf0322/ejercicios/uf3022_ec1.pdf",
    formato: "PDF",
  },
  {
    uf: "UF0323",
    tipo: "apuntes",
    titulo: "Guía inicial de la UF0323",
    descripcion:
      "Documento de ejemplo para introducir el diseño de presentaciones.",
    archivo: "rhh/uf0323/apuntes/guia_uf0323.txt",
    formato: "TXT",
    nuevo: true,
  },
  {
    uf: "UF0323",
    tipo: "ejercicios",
    titulo: "Actividad inicial: presentación profesional",
    descripcion:
      "Ejercicio de ejemplo para organizar diapositivas y aplicar un diseño coherente.",
    archivo: "rhh/uf0323/ejercicios/actividad_inicial.txt",
    formato: "TXT",
  },
];
*/
