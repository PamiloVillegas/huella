export interface SaludResponse {
  estado: string;
}

export interface ResumenResponse {
  totalRutas: number;
  totalMunicipios: number;
  totalGuias: number;
  calificacionPromedio: number;
  imagenPortada: string;
  imagenContacto: string;
}

export interface RutaAPI {
  id: string;
  nombre: string;
  municipio: {
    id: string;
    nombre: string;
  };
  dificultad: "facil" | "moderada" | "exigente";
  tipo: string;
  distanciaKm: number;
  desnivelM: number;
  duracionHoras: number;
  calificacion: number;
  resenas: number;
  precio: number;
  resumen: string;
  etiquetas: string[];
  imagen: string;
}

export interface RutasDestacadasResponse {
  datos: RutaAPI[];
}

export interface PuntoInteres {
  nombre: string;
  km: number;
}

export interface GuiaDetalle {
  id: string;
  nombre: string;
  foto: string;
  especialidades: string[];
  idiomas: string[];
  calificacion: number;
}

export interface SalidaRuta {
  id: string;
  rutaId: string;
  fecha: string;
  dia: string;
  hora: string;
  puntoEncuentro: string;
  cupoMaximo: number;
  cuposDisponibles: number;
  agotada: boolean;
}

export interface RutaDetalleAPI extends RutaAPI {
  altitudMaxM: number;
  cupoMaximo: number;
  diasSalida: string[];
  horaEncuentro: string;
  puntoEncuentro: string;
  temporada: string;
  descripcion: string;
  puntosInteres: PuntoInteres[];
  recomendaciones: string[];
  incluye: string[];
  galeria: string[];
  guias: GuiaDetalle[];
  proximasSalidas: SalidaRuta[];
}

export interface PaginacionResponse {
  pagina: number;
  porPagina: number;
  total: number;
  totalPaginas: number;
}

export interface RutasResponse {
  datos: RutaAPI[];
  paginacion: PaginacionResponse;
}

export interface Municipio {
  id: string;
  nombre: string;
  subregion: string;
  totalRutas: number;
}

export interface MunicipiosResponse {
  datos: Municipio[];
}

export interface Dificultad {
  id: string;
  nivel: number;
  totalRutas: number;
}

export interface DificultadesResponse {
  datos: Dificultad[];
}

export interface Idioma {
  codigo: string;
  nombre: string;
}

export interface IdiomasResponse {
  predeterminado: string;
  datos: Idioma[];
}

export interface TextosResponse<T = Record<string, unknown>> {
  idioma: string;
  version: string;
  textos: T;
}

export interface NavbarTextos {
  logo: {
    texto: string;
    aria: string;
  };
  enlaces: {
    inicio: string;
    rutas: string;
    misReservas: string;
  };
  botones: {
    iniciarSesion: string;
    crearCuenta: string;
  };
  aria: {
    idioma: string;
    menu: string;
  };
  sesion: {
    saludo: string;
    misReservas: string;
    cerrarSesion: string;
    aria: string;
  };
}

export interface InicioTextos {
  seo: {
    titulo: string;
    descripcion: string;
  };
  hero: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    botones: {
      explorar: string;
      reservar: string;
    };
  };
  cifras: {
    rutas: string;
    municipios: string;
    guias: string;
    calificacion: string;
  };
  destacadas: {
    titulo: string;
    subtitulo: string;
    enlaces: {
      verTodas: string;
    };
  };
  dificultades: {
    titulo: string;
    subtitulo: string;
    descripciones: {
      facil: string;
      moderada: string;
      exigente: string;
    };
    enlaces: {
      ver: string;
    };
  };
  pasos: {
    titulo: string;
    items: {
      elige: {
        titulo: string;
        texto: string;
      };
      reserva: {
        titulo: string;
        texto: string;
      };
      camina: {
        titulo: string;
        texto: string;
      };
    };
  };
  cta: {
    titulo: string;
    texto: string;
    botones: {
      crearCuenta: string;
    };
  };
}

export interface RutasTextos {
  seo: {
    titulo: string;
    descripcion: string;
  };
  titulo: string;
  subtitulo: string;
  filtros: {
    titulo: string;
    buscar: {
      etiqueta: string;
      placeholder: string;
    };
    dificultad: {
      etiqueta: string;
      todas: string;
    };
    municipio: {
      etiqueta: string;
      todos: string;
    };
    orden: {
      etiqueta: string;
      opciones: {
        calificacion: string;
        distancia: string;
        duracion: string;
        precio: string;
      };
    };
    botones: {
      limpiar: string;
      mostrar: string;
      ocultar: string;
    };
  };
  resultados: {
    uno: string;
    otro: string;
  };
}

export interface DetalleRutaTextos {
  seo: {
    titulo: string;
    descripcion: string;
  };
  migas: {
    inicio: string;
    rutas: string;
  };
  ficha: {
    titulo: string;
    distancia: string;
    desnivel: string;
    duracion: string;
    altitud: string;
    tipo: string;
    temporada: string;
  };
  secciones: {
    descripcion: string;
    puntos: string;
    recomendaciones: string;
    incluye: string;
    guias: string;
    salidas: string;
    galeria: string;
  };
  reserva: {
    desde: string;
    porPersona: string;
    encuentro: string;
    hora: string;
    cupos: {
      uno: string;
      otro: string;
    };
    agotado: string;
    botones: {
      reservar: string;
      verFechas: string;
    };
  };
  unidades: {
    km: string;
    m: string;
    msnm: string;
    horas: {
      uno: string;
      otro: string;
    };
  };
}

export interface LoginTextos {
  seo: {
    titulo: string;
    descripcion: string;
  };
  titulo: string;
  subtitulo: string;
  campos: {
    correo: {
      etiqueta: string;
      placeholder: string;
    };
    contrasena: {
      etiqueta: string;
      placeholder: string;
      mostrar: string;
      ocultar: string;
    };
  };
  botones: {
    entrar: string;
    entrando: string;
  };
  pie: {
    texto: string;
    enlace: string;
  };
  aviso: string;
  lateral: {
    titulo: string;
    texto: string;
  };
}

export interface RegisterTextos {
  seo: {
    titulo: string;
    descripcion: string;
  };
  titulo: string;
  subtitulo: string;
  campos: {
    nombre: {
      etiqueta: string;
      placeholder: string;
    };
    correo: {
      etiqueta: string;
      placeholder: string;
    };
    telefono: {
      etiqueta: string;
      placeholder: string;
    };
    contrasena: {
      etiqueta: string;
      placeholder: string;
      ayuda: string;
    };
    confirmacion: {
      etiqueta: string;
      placeholder: string;
    };
  };
  botones: {
    crear: string;
    creando: string;
  };
  pie: {
    texto: string;
    enlace: string;
  };
}

export interface BookingTextos {
  seo: {
    titulo: string;
    descripcion: string;
  };
  titulo: string;
  subtitulo: string;
  pasos: {
    salida: string;
    detalles: string;
    confirmar: string;
  };
  campos: {
    ruta: {
      etiqueta: string;
      placeholder: string;
    };
    salida: {
      etiqueta: string;
      placeholder: string;
      ayuda: string;
    };
    personas: {
      etiqueta: string;
      ayuda: string;
    };
    comentarios: {
      etiqueta: string;
      placeholder: string;
    };
    terminos: {
      etiqueta: string;
    };
  };
  resumen: {
    titulo: string;
    ruta: string;
    fecha: string;
    hora: string;
    personas: string;
    precioUnitario: string;
    total: string;
  };
  botones: {
    confirmar: string;
    enviando: string;
  };
  exito: {
    titulo: string;
    texto: string;
    codigo: string;
    botones: {
      verReserva: string;
      otraRuta: string;
    };
  };
  reservasComo: string;
}

export interface ReservationsTextos {
  seo: {
    titulo: string;
    descripcion: string;
  };
  titulo: string;
  subtitulo: string;
  filtros: {
    todas: string;
    confirmada: string;
    cancelada: string;
  };
  tarjeta: {
    codigo: string;
    fecha: string;
    hora: string;
    encuentro: string;
    personas: string;
    total: string;
    creada: string;
  };
  estados: {
    confirmada: string;
    cancelada: string;
  };
  botones: {
    cancelar: string;
    verRuta: string;
    nueva: string;
  };
  cancelar: {
    titulo: string;
    texto: string;
    confirmar: string;
    volver: string;
    exito: string;
  };
}

export interface ComponentesTextos {
  tarjetaRuta: {
    municipio: string;
    desde: string;
    resenas: {
      uno: string;
      otro: string;
    };
    botones: {
      verDetalle: string;
    };
  };
  dificultad: {
    facil: string;
    moderada: string;
    exigente: string;
  };
  tipo: {
    circular: string;
    lineal: string;
    "ida-y-vuelta": string;
  };
  especialidades: {
    aves: string;
    "alta-montana": string;
    historia: string;
    fotografia: string;
    familias: string;
    cultura: string;
  };
  idiomas: {
    es: string;
    en: string;
    fr: string;
  };
  dias: {
    lunes: string;
    martes: string;
    miercoles: string;
    jueves: string;
    viernes: string;
    sabado: string;
    domingo: string;
  };
  paginacion: {
    anterior: string;
    siguiente: string;
    pagina: string;
  };
}

export interface EstadosTextos {
  cargando: string;
  vacio: string;
  error: string;
  botones: {
    reintentar: string;
    limpiar: string;
    explorar: string;
  };
  vacioReservas: string;
}

export interface FooterTextos {
  lema: string;
  columnas: {
    explora: {
      titulo: string;
      enlaces: {
        rutas: string;
        faciles: string;
        exigentes: string;
      };
    };
    cuenta: {
      titulo: string;
      enlaces: {
        iniciarSesion: string;
        crearCuenta: string;
        misReservas: string;
      };
    };
    contacto: {
      titulo: string;
      enlaces: {
        correo: string;
        telefono: string;
        ciudad: string;
      };
    };
  };
  legal: {
    derechos: string;
    aviso: string;
  };
}

export interface UsuarioAuth {
  id: string;
  nombre: string;
  correo: string;
  telefono: string;
  creadoEn: string;
}

export interface AuthResponse {
  token: string;
  expiraEn: string;
  usuario: UsuarioAuth;
}

export interface RegistroRequest {
  nombre: string;
  correo: string;
  telefono: string;
  contrasena: string;
}

export interface LoginRequest {
  correo: string;
  contrasena: string;
}

export interface CrearReservaRequest {
  rutaId: string;
  salidaId: string;
  personas: number;
  aceptaTerminos: boolean;
}

export interface ReservaAPI {
  codigo: string;
  estado: string;
  ruta: {
    id: string;
    nombre: string;
    municipio: string;
    imagen: string;
  };
  salida: {
    id: string;
    fecha: string;
    hora: string;
    puntoEncuentro: string;
  };
  personas: number;
  precioUnitario: number;
  total: number;
  titular: {
    nombre: string;
    correo: string;
    telefono: string;
  };
  comentarios: string;
  creadaEn: string;
  canceladaEn?: string;
}

export interface ReservasResponse {
  datos: ReservaAPI[];
}
