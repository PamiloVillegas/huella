import { useEffect, useState } from "react";
import RouteCard from "../components/RouteCard";
import { api } from "../services/api";
import type {
  RutaAPI,
  RutasResponse,
  Municipio,
  MunicipiosResponse,
  Dificultad,
  DificultadesResponse,
} from "../types/api.types";
import { useLanguage } from "../contexts/LanguageContext";

function Routes() {
  const { rutas: textos, idioma } = useLanguage();
  const [routes, setRoutes] = useState<RutaAPI[]>([]);
  const [municipios, setMunicipios] = useState<Municipio[]>([]);
  const [dificultades, setDificultades] = useState<Dificultad[]>([]);

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [sort, setSort] = useState("calificacion");

  const [currentPage, setCurrentPage] = useState(1);
  const routesPerPage = 9;

  const [totalRoutes, setTotalRoutes] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [loadingFilters, setLoadingFilters] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const dificultadTexto: Record<string, string> = {
    facil: "Fácil",
    moderada: "Moderada",
    exigente: "Exigente",
  };

  const formatoPrecio = (precio: number) =>
    precio.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    });

  // Cargar municipios y dificultades
  useEffect(() => {
    let vigente = true;

    async function cargarFiltros() {
      try {
        setLoadingFilters(true);

        const [municipiosResponse, dificultadesResponse] = await Promise.all([
          api.get<MunicipiosResponse>("/municipios"),
          api.get<DificultadesResponse>("/dificultades"),
        ]);

        if (vigente) {
          setMunicipios(municipiosResponse.datos);
          setDificultades(dificultadesResponse.datos);
        }
      } catch (err) {
        if (vigente) {
          console.error("Error cargando filtros:", err);
        }
      } finally {
        if (vigente) {
          setLoadingFilters(false);
        }
      }
    }

    cargarFiltros();

    return () => {
      vigente = false;
    };
  }, []);

  // Consultar rutas según búsqueda, filtros y paginación
  useEffect(() => {
    let vigente = true;

    async function cargarRutas() {
      try {
        setLoading(true);
        setError(null);

        const parametros = new URLSearchParams({
          pagina: String(currentPage),
          porPagina: String(routesPerPage),
          orden: sort,
        });

        if (search.trim()) {
          parametros.set("buscar", search.trim());
        }

        if (difficulty) {
          parametros.set("dificultad", difficulty);
        }

        if (municipality) {
          parametros.set("municipio", municipality);
        }

        const respuesta = await api.get<RutasResponse>(
          `/rutas?${parametros.toString()}`,
        );

        if (vigente) {
          setRoutes(respuesta.datos);
          setTotalRoutes(respuesta.paginacion.total);
          setTotalPages(respuesta.paginacion.totalPaginas);
        }
      } catch (err) {
        if (vigente) {
          setError(
            err instanceof Error
              ? err.message
              : "No fue posible cargar las rutas.",
          );
          setRoutes([]);
          setTotalRoutes(0);
          setTotalPages(0);
        }
      } finally {
        if (vigente) {
          setLoading(false);
        }
      }
    }

    cargarRutas();

    return () => {
      vigente = false;
    };
  }, [search, difficulty, municipality, sort, currentPage]);

  const cambiarBusqueda = (valor: string) => {
    setSearch(valor);
    setCurrentPage(1);
  };

  const cambiarDificultad = (valor: string) => {
    setDifficulty(valor);
    setCurrentPage(1);
  };

  const cambiarMunicipio = (valor: string) => {
    setMunicipality(valor);
    setCurrentPage(1);
  };

  const cambiarOrden = (valor: string) => {
    setSort(valor);
    setCurrentPage(1);
  };

  return (
    <div className="routes-page">
      <section className="routes-heading">
        <h1>{textos?.titulo ?? "Rutas"}</h1>
        <p>
          {textos?.subtitulo ??
            "Encuentra el sendero ideal para tu próxima salida."}
        </p>
      </section>

      <section className="routes-filters">
        <div className="filter-group filter-group--search">
          <label htmlFor="route-search">
            {textos?.filtros.buscar.etiqueta ?? "Buscar"}
          </label>

          <input
            id="route-search"
            type="search"
            placeholder={
              textos?.filtros.buscar.placeholder ??
              "Nombre de la ruta o municipio"
            }
            value={search}
            onChange={(e) => cambiarBusqueda(e.target.value)}
          />
        </div>

        <div className="filter-group filter-group--difficulty">
          <label>{textos?.filtros.dificultad.etiqueta ?? "Dificultad"}</label>

          <div className="difficulty-options">
            <button
              type="button"
              className={
                difficulty === ""
                  ? "filter-option filter-option--active"
                  : "filter-option"
              }
              onClick={() => cambiarDificultad("")}
            >
              {textos?.filtros.dificultad.todas ?? "Todas"}
            </button>

            {dificultades.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  difficulty === item.id
                    ? "filter-option filter-option--active"
                    : "filter-option"
                }
                onClick={() => cambiarDificultad(item.id)}
              >
                {idioma === "en"
                  ? ({
                      facil: "Easy",
                      moderada: "Moderate",
                      exigente: "Challenging",
                    }[item.id] ?? item.id)
                  : (dificultadTexto[item.id] ?? item.id)}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label htmlFor="municipality-filter">
            {textos?.filtros.municipio.etiqueta ?? "Municipio"}
          </label>

          <select
            id="municipality-filter"
            value={municipality}
            onChange={(e) => cambiarMunicipio(e.target.value)}
            disabled={loadingFilters}
          >
            <option value="">
              {textos?.filtros.municipio.todos ?? "Todos los municipios"}
            </option>

            {municipios.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="route-sort">
            {textos?.filtros.orden.etiqueta ?? "Ordenar por"}
          </label>

          <select
            id="route-sort"
            value={sort}
            onChange={(e) => cambiarOrden(e.target.value)}
          >
            <option value="calificacion">
              {textos?.filtros.orden.opciones.calificacion ??
                "Mejor calificadas"}
            </option>

            <option value="distancia">
              {textos?.filtros.orden.opciones.distancia ?? "Distancia"}
            </option>

            <option value="duracion">
              {textos?.filtros.orden.opciones.duracion ?? "Duración"}
            </option>

            <option value="precio">
              {textos?.filtros.orden.opciones.precio ?? "Precio"}
            </option>
          </select>
        </div>
      </section>

      <section className="routes-results">
        <p className="routes-count">
          {loading
            ? idioma === "en"
              ? "Loading trails..."
              : "Cargando rutas..."
            : ((totalRoutes === 1
                ? textos?.resultados.uno
                : textos?.resultados.otro
              )?.replace("{cantidad}", String(totalRoutes)) ??
              `${totalRoutes} ${idioma === "en" ? "trails found" : "rutas encontradas"}`)}
        </p>

        {error && (
          <div className="routes-error">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page)}
            >
              Volver a intentar
            </button>
          </div>
        )}

        {loading && <p>Cargando información de las rutas...</p>}

        {!loading && !error && routes.length === 0 && (
          <p>No se encontraron rutas con los criterios seleccionados.</p>
        )}

        {!loading && !error && routes.length > 0 && (
          <>
            <div className="routes-grid">
              {routes.map((route) => (
                <RouteCard
                  key={route.id}
                  name={route.nombre}
                  municipality={route.municipio.nombre}
                  difficulty={
                    dificultadTexto[route.dificultad] ?? route.dificultad
                  }
                  rating={route.calificacion.toString()}
                  reviews={route.resenas}
                  distance={`${route.distanciaKm} km`}
                  duration={`${route.duracionHoras} h`}
                  elevation={`${route.desnivelM} m`}
                  price={formatoPrecio(route.precio)}
                  imageVariant="route-image--forest"
                  imageUrl={route.imagen}
                  detailPath={`/rutas/${route.id}`}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                className="routes-pagination"
                aria-label="Paginación de rutas"
              >
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                >
                  Anterior
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1,
                ).map((page) => (
                  <button
                    key={page}
                    type="button"
                    className={
                      currentPage === page
                        ? "pagination-page pagination-page--active"
                        : "pagination-page"
                    }
                    aria-current={currentPage === page ? "page" : undefined}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                >
                  Siguiente
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default Routes;
