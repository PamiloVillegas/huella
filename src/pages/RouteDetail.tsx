import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { api } from "../services/api";
import type { RutaDetalleAPI } from "../types/api.types";
import { useLanguage } from "../contexts/useLanguage";

function RouteDetail() {
  const { id } = useParams();
  const { detalleRuta: textos, componentes, idioma } = useLanguage();
  const [ruta, setRuta] = useState<RutaDetalleAPI | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function cargarRuta() {
      if (!id) return;

      try {
        setCargando(true);
        setError(null);
        setRuta(null);

        const respuesta = await api.get<RutaDetalleAPI>(`/rutas/${id}`);
        setRuta(respuesta);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "No fue posible cargar la ruta.",
        );
      } finally {
        setCargando(false);
      }
    }

    cargarRuta();
  }, [id]);

  const formatoPrecio = (precio: number) =>
    precio.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    });

  const formatoFecha = (fecha: string) =>
    new Date(`${fecha}T12:00:00`).toLocaleDateString(
      idioma === "en" ? "en-US" : "es-CO",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
      },
    );

  if (cargando) {
    return (
      <div className="route-detail-page">
        <p>Cargando información de la ruta...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="route-detail-page">
        <h2>No fue posible cargar la ruta</h2>
        <p>{error}</p>
        <Link to="/rutas">Volver a las rutas</Link>
      </div>
    );
  }

  if (!ruta) {
    return (
      <div className="route-detail-page">
        <h2>Ruta no encontrada</h2>
        <Link to="/rutas">Volver a las rutas</Link>
      </div>
    );
  }

  const imagenes = ruta.galeria?.length ? ruta.galeria : [ruta.imagen];

  return (
    <div className="route-detail-page">
      <nav className="route-breadcrumb" aria-label="Ruta de navegación">
        <Link to="/">{textos?.migas.inicio ?? "Inicio"}</Link>
        <span>›</span>
        <Link to="/rutas">{textos?.migas.rutas ?? "Rutas"}</Link>
        <span>›</span>
        <span>{ruta.nombre}</span>
      </nav>

      <section className="route-detail-heading">
        <div className="route-detail-meta">
          <span className="route-detail-difficulty">
            {componentes?.dificultad[
              ruta.dificultad as keyof typeof componentes.dificultad
            ] ?? ruta.dificultad}
          </span>
          <span>📍 {ruta.municipio.nombre}</span>
          <span>
            ★ {ruta.calificacion} · {ruta.resenas} reseñas
          </span>
        </div>

        <h1>{ruta.nombre}</h1>
        <p>{ruta.resumen}</p>
      </section>

      <section
        className="route-gallery"
        aria-label={textos?.secciones.galeria ?? "Galería de la ruta"}
      >
        <div
          className="route-gallery__main"
          style={{
            backgroundImage: `url("${imagenes[0]}")`,
          }}
        />

        <div className="route-gallery__secondary">
          {imagenes.slice(1, 3).map((imagen) => (
            <div
              key={imagen}
              className="route-gallery__image"
              style={{
                backgroundImage: `url("${imagen}")`,
              }}
            />
          ))}
        </div>
      </section>

      <section className="route-detail-layout">
        <div className="route-detail-main">
          <div className="route-technical">
            <h2>{textos?.ficha.titulo ?? "Ficha técnica"}</h2>

            <div className="technical-grid">
              <div className="technical-item">
                <span>{textos?.ficha.distancia ?? "Distancia"}</span>
                <strong>
                  {ruta.distanciaKm} {textos?.unidades.km ?? "km"}
                </strong>
              </div>

              <div className="technical-item">
                <span>{textos?.ficha.desnivel ?? "Desnivel"}</span>
                <strong>
                  {ruta.desnivelM} {textos?.unidades.m ?? "m"}
                </strong>
              </div>

              <div className="technical-item">
                <span>{textos?.ficha.duracion ?? "Duración"}</span>
                <strong>
                  {(ruta.duracionHoras === 1
                    ? textos?.unidades.horas.uno
                    : textos?.unidades.horas.otro
                  )?.replace("{cantidad}", String(ruta.duracionHoras)) ??
                    `${ruta.duracionHoras} horas`}
                </strong>
              </div>

              <div className="technical-item">
                <span>{textos?.ficha.altitud ?? "Altitud máxima"}</span>
                <strong>
                  {ruta.altitudMaxM.toLocaleString("es-CO")}{" "}
                  {textos?.unidades.msnm ?? "m s. n. m."}
                </strong>
              </div>

              <div className="technical-item">
                <span>{textos?.ficha.tipo ?? "Tipo de recorrido"}</span>
                <strong>{ruta.tipo}</strong>
              </div>

              <div className="technical-item">
                <span>{textos?.ficha.temporada ?? "Mejor temporada"}</span>
                <strong>{ruta.temporada}</strong>
              </div>
            </div>
          </div>

          <div className="route-description">
            <section className="route-about">
              <h2>{textos?.secciones.descripcion ?? "Sobre la ruta"}</h2>
              <p>{ruta.descripcion}</p>
            </section>

            <section className="route-points">
              <h2>{textos?.secciones.puntos ?? "Puntos de interés"}</h2>

              <div className="route-points-list">
                {ruta.puntosInteres.map((punto, index) => (
                  <div className="route-point" key={`${punto.nombre}-${index}`}>
                    <span
                      className={`route-point__marker ${
                        index === ruta.puntosInteres.length - 1
                          ? "route-point__marker--last"
                          : ""
                      }`}
                    />
                    <strong>{punto.nombre}</strong>
                    <span>km {punto.km}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="route-includes-grid">
            <div className="route-list-section">
              <h2>{textos?.secciones.recomendaciones ?? "Qué llevar"}</h2>

              <ul className="route-check-list">
                {ruta.recomendaciones.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="route-list-section">
              <h2>{textos?.secciones.incluye ?? "La salida incluye"}</h2>

              <ul className="route-check-list">
                {ruta.incluye.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="route-guides">
            <h2>{textos?.secciones.guias ?? "Guías de esta ruta"}</h2>

            <div className="route-guides-grid">
              {ruta.guias.map((guia) => (
                <article className="route-guide-card" key={guia.id}>
                  <div className="route-guide-avatar">
                    <img src={guia.foto} alt={`Fotografía de ${guia.nombre}`} />
                  </div>

                  <div className="route-guide-info">
                    <h3>{guia.nombre}</h3>
                    <p>
                      {guia.especialidades.join(", ")} · ★ {guia.calificacion}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="route-booking">
          <p className="booking-price">
            {textos?.reserva.desde ?? "Desde"}{" "}
            <strong>{formatoPrecio(ruta.precio)}</strong>{" "}
            {textos?.reserva.porPersona ?? "por persona"}
          </p>

          <div className="booking-info">
            <span>{textos?.reserva.encuentro ?? "Punto de encuentro"}</span>
            <strong>{ruta.puntoEncuentro}</strong>
          </div>

          <div className="booking-info">
            <span>
              <span>{textos?.reserva.hora ?? "Hora de encuentro"}</span>
            </span>
            <strong>{ruta.horaEncuentro}</strong>
          </div>

          <h3>{textos?.secciones.salidas ?? "Próximas salidas"}</h3>

          <div className="departure-list">
            {ruta.proximasSalidas.map((salida) => (
              <div className="departure-item" key={salida.id}>
                <span>
                  {formatoFecha(salida.fecha)} · {salida.hora}
                </span>

                <strong
                  className={
                    salida.agotada ? "departure-soldout" : "departure-available"
                  }
                >
                  {salida.agotada
                    ? (textos?.reserva.agotado ?? "Agotada")
                    : ((salida.cuposDisponibles === 1
                        ? textos?.reserva.cupos.uno
                        : textos?.reserva.cupos.otro
                      )?.replace(
                        "{cantidad}",
                        String(salida.cuposDisponibles),
                      ) ?? `${salida.cuposDisponibles} cupos`)}
                </strong>
              </div>
            ))}
          </div>

          <Link to={`/reservar?rutaId=${ruta.id}`} className="booking-button">
            {textos?.reserva.botones.reservar ?? "Reservar esta ruta"} →
          </Link>

          <Link
            to={`/reservar?rutaId=${ruta.id}`}
            className="booking-all-dates"
          >
            {textos?.reserva.botones.verFechas ?? "Ver todas las fechas"}
          </Link>
        </aside>
      </section>
    </div>
  );
}

export default RouteDetail;
