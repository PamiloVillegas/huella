import { useEffect, useState } from "react";

import { api } from "../services/api";

import { LanguageContext } from "./language-context";

import type { LanguageProviderProps } from "./language-context";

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
  ComponentesTextos,
  EstadosTextos,
  FooterTextos,
  TextosResponse,
} from "../types/api.types";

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

  const [componentes, setComponentes] = useState<ComponentesTextos | null>(
    null,
  );
  const [estados, setEstados] = useState<EstadosTextos | null>(null);
  const [footer, setFooter] = useState<FooterTextos | null>(null);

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

  // Consultar las traducciones del navbar
  useEffect(() => {
    let vigente = true;

    async function cargarNavbar() {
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

    cargarNavbar();

    return () => {
      vigente = false;
    };
  }, [idioma]);

  // Consultar las traducciones de las páginas
  useEffect(() => {
    let vigente = true;

    async function cargarTextosPaginas() {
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
          console.error("Error cargando textos de páginas:", err);
        }
      }
    }

    cargarTextosPaginas();

    return () => {
      vigente = false;
    };
  }, [idioma]);

  // Consultar componentes, estados y footer
  useEffect(() => {
    let vigente = true;

    async function cargarTextosGenerales() {
      try {
        const [respuestaComponentes, respuestaEstados, respuestaFooter] =
          await Promise.all([
            api.get<TextosResponse<{ componentes: ComponentesTextos }>>(
              `/textos?idioma=${idioma}&seccion=componentes`,
            ),
            api.get<TextosResponse<{ estados: EstadosTextos }>>(
              `/textos?idioma=${idioma}&seccion=estados`,
            ),
            api.get<TextosResponse<{ footer: FooterTextos }>>(
              `/textos?idioma=${idioma}&seccion=footer`,
            ),
          ]);

        if (vigente) {
          setComponentes(respuestaComponentes.textos.componentes);
          setEstados(respuestaEstados.textos.estados);
          setFooter(respuestaFooter.textos.footer);
        }
      } catch (err) {
        if (vigente) {
          console.error("Error cargando componentes, estados y footer:", err);
        }
      }
    }

    cargarTextosGenerales();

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
        componentes,
        estados,
        footer,
        cargando,
        error,
        cambiarIdioma,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
