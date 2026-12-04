import { useEffect, useState } from "react";
import { Link } from "react-router";
import RouteCard from "../components/RouteCard";
import { api } from "../services/api";
import type {
  ResumenResponse,
  RutasDestacadasResponse,
  DificultadesResponse,
  RutaAPI,
} from "../types/api.types";
import { useLanguage } from "../contexts/useLanguage";

function Home() {
  const { inicio, componentes } = useLanguage();
  const [resumen, setResumen] = useState<ResumenResponse | null>(null);
  const [rutas, setRutas] = useState<RutaAPI[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dificultades, setDificultades] = useState<
    DificultadesResponse["datos"]
  >([]);

  useEffect(() => {
    async function cargarInicio() {
      try {
        setCargando(true);
        setError(null);

        const [resumenData, rutasData, dificultadesData] = await Promise.all([
          api.get<ResumenResponse>("/resumen"),
          api.get<RutasDestacadasResponse>("/rutas/destacadas"),
          api.get<DificultadesResponse>("/dificultades"),
        ]);

        setResumen(resumenData);
        setRutas(rutasData.datos);
        setDificultades(dificultadesData.datos);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "No fue posible cargar la información.",
        );
      } finally {
        setCargando(false);
      }
    }

    cargarInicio();
  }, []);

  const formatoPrecio = (precio: number) =>
    precio.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    });

  const formatoDuracion = (horas: number) =>
    `${horas.toLocaleString("es-CO")} h`;

  return (
    <div className="home-page">
      <section className="home-hero">
        <svg
          className="home-hero__landscape"
          viewBox="0 0 1440 440"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="1440" height="440" fill="#9eafa3" />

          <path
            d="M0 190 Q180 75 350 155 T700 130 T1050 150 T1440 95 V440 H0Z"
            fill="#718d7b"
          />

          <path
            d="M0 245 Q180 150 360 215 T720 180 T1080 230 T1440 160 V440 H0Z"
            fill="#527762"
          />

          <path
            d="M0 300 Q220 215 440 285 T850 250 T1200 275 T1440 235 V440 H0Z"
            fill="#315c43"
          />

          <path
            d="M0 340 L80 275 L120 340 L190 260 L245 340 L320 290 L380 350 L470 275 L535 350 L620 280 L690 345 L770 275 L850 345 L940 290 L1000 350 L1090 265 L1160 345 L1240 280 L1320 350 L1380 290 L1440 340 V440 H0Z"
            fill="#203e30"
          />

          <path
            d="M0 380 L100 325 L160 390 L260 330 L340 390 L440 340 L520 400 L650 330 L730 390 L830 335 L930 400 L1040 330 L1130 390 L1230 335 L1330 390 L1440 330 V440 H0Z"
            fill="#172f24"
          />
        </svg>

        <div className="home-hero__content">
          <span className="home-hero__tag">
            {inicio?.hero.etiqueta ?? "Salidas guiadas cada fin de semana"}
          </span>

          <h1>{inicio?.hero.titulo ?? "Camina las montañas de Caldas"}</h1>

          <p>
            {inicio?.hero.subtitulo ??
              "Bosques de niebla, cascadas y páramos con guías que conocen cada sendero."}
          </p>

          <div className="home-hero__actions">
            <Link to="/rutas" className="hero-button hero-button--primary">
              {inicio?.hero.botones.explorar ?? "Explorar rutas"} →
            </Link>

            <Link to="/rutas" className="hero-button hero-button--light">
              {inicio?.hero.botones.reservar ?? "Reservar salida"}
            </Link>
          </div>
        </div>
      </section>

      <section className="home-stats">
        {cargando ? (
          <p>Cargando estadísticas...</p>
        ) : error ? (
          <p>No fue posible cargar las estadísticas.</p>
        ) : resumen ? (
          <>
            <div className="home-stat">
              <strong>{resumen.totalRutas}</strong>
              <span>{inicio?.cifras.rutas ?? "rutas"}</span>
            </div>

            <div className="home-stat">
              <strong>{resumen.totalMunicipios}</strong>
              <span>{inicio?.cifras.municipios ?? "municipios"}</span>
            </div>

            <div className="home-stat">
              <strong>{resumen.totalGuias}</strong>
              <span>{inicio?.cifras.guias ?? "guías locales"}</span>
            </div>

            <div className="home-stat">
              <strong>{resumen.calificacionPromedio}</strong>
              <span>
                {inicio?.cifras.calificacion ?? "calificación promedio"}
              </span>
            </div>
          </>
        ) : null}
      </section>

      <section className="featured-routes">
        <div className="section-heading">
          <div>
            <h2>{inicio?.destacadas.titulo ?? "Rutas destacadas"}</h2>
            <p>
              {inicio?.destacadas.subtitulo ?? "Las más caminadas este mes."}
            </p>
          </div>

          <Link to="/rutas" className="section-link">
            {inicio?.destacadas.enlaces.verTodas ?? "Ver todas las rutas"} →
          </Link>
        </div>

        {cargando ? (
          <p>Cargando rutas destacadas...</p>
        ) : error ? (
          <p>{error}</p>
        ) : rutas.length === 0 ? (
          <p>No hay rutas destacadas disponibles actualmente.</p>
        ) : (
          <div className="route-grid">
            {rutas.map((ruta) => (
              <RouteCard
                key={ruta.id}
                name={ruta.nombre}
                municipality={ruta.municipio.nombre}
                difficulty={componentes?.dificultad[ruta.dificultad] ?? ""}
                rating={ruta.calificacion.toString()}
                reviews={ruta.resenas}
                distance={`${ruta.distanciaKm} km`}
                duration={formatoDuracion(ruta.duracionHoras)}
                elevation={`${ruta.desnivelM} m`}
                price={formatoPrecio(ruta.precio)}
                imageVariant=""
                imageUrl={ruta.imagen}
                detailPath={`/rutas/${ruta.id}`}
              />
            ))}
          </div>
        )}
      </section>

      <section className="difficulty-levels">
        <div className="section-heading">
          <div>
            <h2>{inicio?.dificultades.titulo ?? "Elige tu nivel"}</h2>
            <p>
              {inicio?.dificultades.subtitulo ??
                "Hay una ruta para cada ritmo."}
            </p>
          </div>
        </div>

        <div className="difficulty-grid">
          <article className="difficulty-card">
            <div className="difficulty-card__header">
              <span className="difficulty-badge difficulty-badge--easy">
                {componentes?.dificultad.facil ?? ""}
              </span>
              <span>
                {dificultades.find((item) => item.id === "facil")?.totalRutas ??
                  0}{" "}
                rutas
              </span>
            </div>

            <p>
              {inicio?.dificultades.descripciones.facil ??
                "Menos de 3 horas, poco desnivel. Para empezar o ir en familia."}
            </p>

            <Link to="/rutas?dificultad=facil">
              {inicio?.dificultades.enlaces.ver ?? "Ver rutas"} →
            </Link>
          </article>

          <article className="difficulty-card">
            <div className="difficulty-card__header">
              <span className="difficulty-badge difficulty-badge--moderate">
                {componentes?.dificultad.moderada ?? ""}
              </span>
              <span>
                {dificultades.find((item) => item.id === "moderada")
                  ?.totalRutas ?? 0}{" "}
                rutas
              </span>
            </div>

            <p>
              {inicio?.dificultades.descripciones.moderada ??
                "Entre 3 y 5 horas con subidas sostenidas. Requiere algo de práctica."}
            </p>

            <Link to="/rutas?dificultad=moderada">
              {inicio?.dificultades.enlaces.ver ?? "Ver rutas"} →
            </Link>
          </article>

          <article className="difficulty-card">
            <div className="difficulty-card__header">
              <span className="difficulty-badge difficulty-badge--hard">
                {componentes?.dificultad.exigente ?? ""}
              </span>
              <span>
                {dificultades.find((item) => item.id === "exigente")
                  ?.totalRutas ?? 0}{" "}
                rutas
              </span>
            </div>

            <p>
              {inicio?.dificultades.descripciones.exigente ??
                "Jornadas largas o de alta montaña. Requiere buena condición física."}
            </p>

            <Link to="/rutas?dificultad=exigente">
              {inicio?.dificultades.enlaces.ver ?? "Ver rutas"} →
            </Link>
          </article>
        </div>
      </section>

      <section className="how-it-works">
        <div className="section-heading">
          <div>
            <h2>{inicio?.pasos.titulo ?? "Así funciona"}</h2>
          </div>
        </div>

        <div className="steps-grid">
          <article className="step-card">
            <div className="step-card__number">1</div>
            <div>
              <h3>{inicio?.pasos.items.elige.titulo ?? "Elige la ruta"}</h3>
              <p>
                {inicio?.pasos.items.elige.texto ??
                  "Compara distancia, duración y dificultad."}
              </p>
            </div>
          </article>

          <article className="step-card">
            <div className="step-card__number">2</div>
            <div>
              <h3>{inicio?.pasos.items.reserva.titulo ?? "Reserva tu cupo"}</h3>
              <p>
                {inicio?.pasos.items.reserva.texto ??
                  "Escoge la fecha y cuántas personas van."}
              </p>
            </div>
          </article>

          <article className="step-card">
            <div className="step-card__number">3</div>
            <div>
              <h3>
                {inicio?.pasos.items.camina.titulo ?? "Camina con un guía"}
              </h3>
              <p>
                {inicio?.pasos.items.camina.texto ??
                  "Te esperamos en el punto de encuentro."}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-cta__content">
          <h2>{inicio?.cta.titulo ?? "Crea tu cuenta y reserva en minutos"}</h2>

          <p>
            {inicio?.cta.texto ??
              "Con tu cuenta guardas tus reservas y puedes cancelarlas cuando lo necesites."}
          </p>
        </div>

        <Link to="/registro" className="home-cta__button">
          {inicio?.cta.botones.crearCuenta ?? "Crear cuenta"} →
        </Link>
      </section>
    </div>
  );
}

export default Home;
