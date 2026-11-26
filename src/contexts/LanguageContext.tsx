import { createContext, useContext, useEffect, useState } from "react";

import type { ReactNode } from "react";

import { api } from "../services/api";

import type {
  Idioma,
  IdiomasResponse,
  NavbarTextos,
  InicioTextos,
  RutasTextos,
  DetalleRutaTextos,
  LoginTextos,
  RegisterTextos,
  BookingTextos,
  ReservationsTextos,
  TextosResponse,
} from "../types/api.types";

interface LanguageContextType {
  idioma: string;
  idiomas: Idioma[];
  navbar: NavbarTextos | null;
  inicio: InicioTextos | null;
  rutas: RutasTextos | null;
  detalleRuta: DetalleRutaTextos | null;
  login: LoginTextos | null;
  registro: RegisterTextos | null;
  reserva: BookingTextos | null;
  misReservas: ReservationsTextos | null;
  cargando: boolean;
  error: string | null;
  cambiarIdioma: (codigo: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [idioma, setIdioma] = useState("es");
  const [idiomas, setIdiomas] = useState<Idioma[]>([]);
  const [navbar, setNavbar] = useState<NavbarTextos | null>(null);
  const [inicio, setInicio] = useState<InicioTextos | null>(null);
  const [rutas, setRutas] = useState<RutasTextos | null>(null);
  const [detalleRuta, setDetalleRuta] = useState<DetalleRutaTextos | null>(
    null,
  );
  const [login, setLogin] = useState<LoginTextos | null>(null);
  const [registro, setRegistro] = useState<RegisterTextos | null>(null);
  const [reserva, setReserva] = useState<BookingTextos | null>(null);
  const [misReservas, setMisReservas] = useState<ReservationsTextos | null>(
    null,
  );
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Consultar los idiomas disponibles
  useEffect(() => {
    let vigente = true;

    async function cargarIdiomas() {
      try {
        const respuesta = await api.get<IdiomasResponse>("/idiomas");

        if (vigente) {
          setIdiomas(respuesta.datos);
          setIdioma(respuesta.predeterminado);
        }
      } catch (err) {
        if (vigente) {
          setError(
            err instanceof Error
              ? err.message
              : "No fue posible cargar los idiomas.",
          );
        }
      }
    }

    cargarIdiomas();

    return () => {
      vigente = false;
    };
  }, []);

  // Consultar las traducciones del idioma seleccionado
  useEffect(() => {
    let vigente = true;

    async function cargarTextos() {
      try {
        setCargando(true);
        setError(null);

        const respuesta = await api.get<
          TextosResponse<{ navbar: NavbarTextos }>
        >(`/textos?idioma=${idioma}&seccion=navbar`);

        if (vigente) {
          setNavbar(respuesta.textos.navbar);
        }
      } catch (err) {
        if (vigente) {
          setError(
            err instanceof Error
              ? err.message
              : "No fue posible cargar las traducciones.",
          );
        }
      } finally {
        if (vigente) {
          setCargando(false);
        }
      }
    }

    cargarTextos();

    return () => {
      vigente = false;
    };
  }, [idioma]);

  useEffect(() => {
    let vigente = true;

    async function cargarTextosInicio() {
      try {
        const respuesta = await api.get<
          TextosResponse<{
            paginas: {
              inicio: InicioTextos;
              rutas: RutasTextos;
              detalleRuta: DetalleRutaTextos;
              iniciarSesion: LoginTextos;
              crearCuenta: RegisterTextos;
              reservar: BookingTextos;
              misReservas: ReservationsTextos;
            };
          }>
        >(`/textos?idioma=${idioma}&seccion=paginas`);

        if (vigente) {
          setInicio(respuesta.textos.paginas.inicio);
          setRutas(respuesta.textos.paginas.rutas);
          setDetalleRuta(respuesta.textos.paginas.detalleRuta);
          setLogin(respuesta.textos.paginas.iniciarSesion);
          setRegistro(respuesta.textos.paginas.crearCuenta);
          setReserva(respuesta.textos.paginas.reservar);
          setMisReservas(respuesta.textos.paginas.misReservas);
        }
      } catch (err) {
        if (vigente) {
          console.error("Error cargando textos de Inicio:", err);
        }
      }
    }

    cargarTextosInicio();

    return () => {
      vigente = false;
    };
  }, [idioma]);

  function cambiarIdioma(codigo: string) {
    if (idiomas.some((item) => item.codigo === codigo)) {
      setIdioma(codigo);
    }
  }

  return (
    <LanguageContext.Provider
      value={{
        idioma,
        idiomas,
        navbar,
        inicio,
        rutas,
        detalleRuta,
        login,
        registro,
        reserva,
        misReservas,
        cargando,
        error,
        cambiarIdioma,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage debe utilizarse dentro de LanguageProvider.");
  }

  return context;
}
