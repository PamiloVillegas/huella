import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../contexts/useLanguage";
import { useAuth } from "../contexts/useAuth";
import { api } from "../services/api";
import type { ReservaAPI, ReservasResponse } from "../types/api.types";

function Reservations() {
  const { misReservas: textos } = useLanguage();
  const { usuario, token } = useAuth();

  const [reservations, setReservations] = useState<ReservaAPI[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [cancelandoCodigo, setCancelandoCodigo] = useState<string | null>(null);
  const [errorCancelacion, setErrorCancelacion] = useState("");
  const [cancelacionExitosa, setCancelacionExitosa] = useState(false);
  const [reservaPendienteCancelacion, setReservaPendienteCancelacion] =
    useState<string | null>(null);
  const [filtro, setFiltro] = useState<"todas" | "confirmada" | "cancelada">(
    "todas",
  );
  const reservasFiltradas = reservations.filter((reserva) => {
    if (filtro === "todas") return true;

    return reserva.estado === filtro;
  });

  useEffect(() => {
    let activo = true;

    async function cargarReservas() {
      try {
        setCargando(true);
        setError("");

        const respuesta = await api.get<ReservasResponse>(
          "/reservas",
          token ?? undefined,
        );

        if (activo) {
          setReservations(respuesta.datos);
        }
      } catch (err) {
        if (!activo) return;

        setError(
          err instanceof Error
            ? err.message
            : "No fue posible cargar tus reservas.",
        );
      } finally {
        if (activo) setCargando(false);
      }
    }

    if (token) {
      cargarReservas();
    } else {
      setReservations([]);
      setCargando(false);
    }

    return () => {
      activo = false;
    };
  }, [token]);

  async function cancelarReserva(codigo: string) {
    if (!token) {
      setErrorCancelacion("Tu sesión ha expirado. Inicia sesión nuevamente.");
      return;
    }

    try {
      setCancelandoCodigo(codigo);
      setErrorCancelacion("");
      setCancelacionExitosa(false);

      const respuesta = await api.patch<ReservaAPI>(
        `/reservas/${codigo}/cancelar`,
        undefined,
        token,
      );

      setReservations((actuales) =>
        actuales.map((reserva) =>
          reserva.codigo === codigo ? respuesta : reserva,
        ),
      );
      setReservaPendienteCancelacion(null);
      setCancelacionExitosa(true);
    } catch (err) {
      setErrorCancelacion(
        err instanceof Error
          ? err.message
          : "No fue posible cancelar la reserva.",
      );
    } finally {
      setCancelandoCodigo(null);
    }
  }

  function formatoPrecio(valor: number) {
    return valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    });
  }

  function formatoFecha(fecha: string) {
    return new Date(`${fecha}T12:00:00`).toLocaleDateString("es-CO", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  }

  return (
    <div className="reservations-page">
      <section className="reservations-heading">
        <div>
          <h1>{textos?.titulo ?? "Mis reservas"}</h1>
          <p>
            {(
              textos?.subtitulo ?? "Hola, {nombre}. Estas son tus salidas."
            ).replace("{nombre}", usuario?.nombre ?? "")}
          </p>
        </div>

        <Link to="/rutas" className="reservations-new-button">
          {textos?.botones.nueva ?? "Reservar otra salida"} →
        </Link>
      </section>

      <section className="reservations-content">
        <nav className="reservations-tabs" aria-label="Estado de reservas">
          <button
            type="button"
            className={`reservations-tab ${
              filtro === "todas" ? "reservations-tab--active" : ""
            }`}
            onClick={() => setFiltro("todas")}
            aria-pressed={filtro === "todas"}
          >
            {textos?.filtros.todas ?? "Todas"}
          </button>

          <button
            type="button"
            className={`reservations-tab ${
              filtro === "confirmada" ? "reservations-tab--active" : ""
            }`}
            onClick={() => setFiltro("confirmada")}
            aria-pressed={filtro === "confirmada"}
          >
            {textos?.filtros.confirmada ?? "Confirmadas"}
          </button>

          <button
            type="button"
            className={`reservations-tab ${
              filtro === "cancelada" ? "reservations-tab--active" : ""
            }`}
            onClick={() => setFiltro("cancelada")}
            aria-pressed={filtro === "cancelada"}
          >
            {textos?.filtros.cancelada ?? "Canceladas"}
          </button>
        </nav>

        <div className="reservations-list">
          {errorCancelacion && (
            <div role="alert" className="booking-error">
              <p>{errorCancelacion}</p>
            </div>
          )}

          {cancelacionExitosa && textos?.cancelar.exito && (
            <p role="status" className="booking-success">
              {textos.cancelar.exito}
            </p>
          )}
          {cargando && <p>Cargando tus reservas...</p>}

          {error && (
            <div role="alert" className="booking-error">
              <p>{error}</p>
              <button type="button" onClick={() => window.location.reload()}>
                Reintentar
              </button>
            </div>
          )}

          {!cargando && !error && reservations.length === 0 && (
            <p>Todavía no tienes reservas.</p>
          )}

          {!cargando &&
            !error &&
            reservasFiltradas.map((reservation) => (
              <article className="reservation-card" key={reservation.codigo}>
                <img
                  className="reservation-image"
                  src={reservation.ruta.imagen}
                  alt={reservation.ruta.nombre}
                />

                <div className="reservation-body">
                  <div className="reservation-card-heading">
                    <div>
                      <span className="reservation-code">
                        {reservation.codigo}
                      </span>

                      <h2>{reservation.ruta.nombre}</h2>
                    </div>

                    <span
                      className={`reservation-status ${
                        reservation.estado === "confirmada"
                          ? "reservation-status--confirmed"
                          : "reservation-status--cancelled"
                      }`}
                    >
                      {reservation.estado === "confirmada" ? "✓" : "×"}{" "}
                      {reservation.estado === "confirmada"
                        ? (textos?.estados.confirmada ?? "Confirmada")
                        : (textos?.estados.cancelada ?? "Cancelada")}
                    </span>
                  </div>

                  <div className="reservation-details">
                    <div>
                      <span>{textos?.tarjeta.fecha ?? "Fecha"}</span>
                      <strong>{formatoFecha(reservation.salida.fecha)}</strong>
                    </div>

                    <div>
                      <span>{textos?.tarjeta.hora ?? "Hora"}</span>
                      <strong>{reservation.salida.hora}</strong>
                    </div>

                    <div>
                      <span>{textos?.tarjeta.personas ?? "Personas"}</span>
                      <strong>{reservation.personas}</strong>
                    </div>
                  </div>

                  <div className="reservation-meeting">
                    <span>⌖</span>
                    <div>
                      <span>
                        {textos?.tarjeta.encuentro ?? "Punto de encuentro"}
                      </span>
                      <strong>{reservation.salida.puntoEncuentro}</strong>
                    </div>
                  </div>

                  <div className="reservation-card-footer">
                    <div className="reservation-total">
                      <span>{textos?.tarjeta.total ?? "Total"}</span>
                      <strong>{formatoPrecio(reservation.total)}</strong>
                    </div>

                    <div className="reservation-actions">
                      <Link to={`/rutas/${reservation.ruta.id}`}>
                        {textos?.botones.verRuta ?? "Ver ruta"}
                      </Link>

                      {reservation.estado === "confirmada" && (
                        <button
                          type="button"
                          onClick={() =>
                            setReservaPendienteCancelacion(reservation.codigo)
                          }
                          disabled={cancelandoCodigo !== null}
                        >
                          {cancelandoCodigo === reservation.codigo
                            ? "Cancelando..."
                            : (textos?.botones.cancelar ?? "Cancelar reserva")}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>
      {reservaPendienteCancelacion && (
        <div className="reservation-modal-overlay">
          <div
            className="reservation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancelacion-titulo"
          >
            <h2 id="cancelacion-titulo">{textos?.cancelar.titulo}</h2>

            <p>{textos?.cancelar.texto}</p>

            <div className="reservation-modal-actions">
              <button
                type="button"
                onClick={() => cancelarReserva(reservaPendienteCancelacion)}
                disabled={cancelandoCodigo !== null}
              >
                {cancelandoCodigo === reservaPendienteCancelacion
                  ? "..."
                  : textos?.cancelar.confirmar}
              </button>

              <button
                type="button"
                onClick={() => setReservaPendienteCancelacion(null)}
                disabled={cancelandoCodigo !== null}
              >
                {textos?.cancelar.volver}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reservations;
