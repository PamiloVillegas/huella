import { useEffect, useState } from "react";
import { useLanguage } from "../contexts/useLanguage";
import { api } from "../services/api";
import type {
  RutasResponse,
  RutaDetalleAPI,
  SalidaRuta,
  CrearReservaRequest,
  ReservaAPI,
} from "../types/api.types";
import { useAuth } from "../contexts/useAuth";
import type { FormEvent } from "react";
import { useSearchParams } from "react-router";
import { useNavigate } from "react-router";

function Booking() {
  const { reserva: textos, detalleRuta: textosDetalle } = useLanguage();
  const [searchParams] = useSearchParams();
  const rutaIdSolicitada = searchParams.get("rutaId");
  const [rutas, setRutas] = useState<RutasResponse["datos"]>([]);
  const [rutaId, setRutaId] = useState("");
  const [detalleRuta, setDetalleRuta] = useState<RutaDetalleAPI | null>(null);
  const [salidas, setSalidas] = useState<SalidaRuta[]>([]);
  const [salidaId, setSalidaId] = useState("");

  const [cargandoRutas, setCargandoRutas] = useState(true);
  const [cargandoSalidas, setCargandoSalidas] = useState(false);
  const [error, setError] = useState("");
  const [personas, setPersonas] = useState(1);

  const { usuario, token } = useAuth();

  const salidaSeleccionada = salidas.find((salida) => salida.id === salidaId);
  const rutaSeleccionada = rutas.find((ruta) => ruta.id === rutaId);

  const precioUnitario = detalleRuta?.precio ?? 0;
  const total = precioUnitario * personas;
  const maxPersonas = Math.min(8, salidaSeleccionada?.cuposDisponibles ?? 0);

  const formatoPrecio = (valor: number) =>
    valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    });

  const [comentarios, setComentarios] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [reservaCreada, setReservaCreada] = useState<ReservaAPI | null>(null);
  const navigate = useNavigate();
  const salidaCompleta =
    Boolean(rutaId) &&
    Boolean(salidaSeleccionada) &&
    personas >= 1 &&
    personas <= maxPersonas;

  const detallesCompletos = salidaCompleta && aceptaTerminos;

  const confirmacionActiva = detallesCompletos && !enviando && !reservaCreada;

  useEffect(() => {
    let activo = true;

    async function cargarRutas() {
      try {
        setCargandoRutas(true);
        setError("");

        const respuesta = await api.get<RutasResponse>(
          "/rutas?pagina=1&porPagina=20",
        );

        if (!activo) return;

        setRutas(respuesta.datos);

        const rutaSolicitada = respuesta.datos.find(
          (ruta) => ruta.id === rutaIdSolicitada,
        );

        if (rutaSolicitada) {
          setRutaId(rutaSolicitada.id);
        } else if (respuesta.datos.length > 0) {
          setRutaId(respuesta.datos[0].id);
        }
      } catch (err) {
        if (!activo) return;

        setError(
          err instanceof Error
            ? err.message
            : "No fue posible cargar las rutas.",
        );
      } finally {
        if (activo) setCargandoRutas(false);
      }
    }

    cargarRutas();

    return () => {
      activo = false;
    };
  }, [rutaIdSolicitada]);

  useEffect(() => {
    if (!rutaId) return;

    let activo = true;

    async function cargarDetalleRuta() {
      try {
        setCargandoSalidas(true);
        setError("");
        setDetalleRuta(null);
        setSalidas([]);
        setSalidaId("");
        setPersonas(1);

        const respuesta = await api.get<RutaDetalleAPI>(`/rutas/${rutaId}`);

        if (!activo) return;

        setDetalleRuta(respuesta);

        const disponibles = respuesta.proximasSalidas.filter(
          (salida) => !salida.agotada && salida.cuposDisponibles > 0,
        );

        setSalidas(disponibles);

        if (disponibles.length > 0) {
          setSalidaId(disponibles[0].id);
          setPersonas(1);
        }
      } catch (err) {
        if (!activo) return;

        setError(
          err instanceof Error
            ? err.message
            : "No fue posible cargar las salidas.",
        );
      } finally {
        if (activo) setCargandoSalidas(false);
      }
    }

    cargarDetalleRuta();

    return () => {
      activo = false;
    };
  }, [rutaId]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!rutaId || !salidaId || !salidaSeleccionada || !token) {
      setError("Verifica la ruta, la salida y tu sesión.");
      return;
    }

    if (!aceptaTerminos) {
      setError("Debes aceptar las condiciones de la salida.");
      return;
    }

    if (personas < 1 || personas > maxPersonas) {
      setError("La cantidad de personas supera los cupos permitidos.");
      return;
    }

    setError("");
    setEnviando(true);

    try {
      const datos: CrearReservaRequest = {
        rutaId,
        salidaId,
        personas,
        aceptaTerminos: true,
      };

      const respuesta = await api.post<ReservaAPI>("/reservas", datos, token);

      setReservaCreada(respuesta);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No fue posible crear la reserva. Inténtalo nuevamente.",
      );
    } finally {
      setEnviando(false);
    }
  }

  {
    error && (
      <p className="booking-error" role="alert">
        {error}
      </p>
    );
  }

  return (
    <div className="booking-page">
      <section className="booking-heading">
        <h1>{textos?.titulo ?? "Reservar salida"}</h1>
        <p>
          {textos?.subtitulo ??
            "Elige la fecha y cuántas personas van. La reserva queda guardada en tu cuenta."}
        </p>

        <div className="booking-steps">
          <div
            className={`booking-step ${
              salidaCompleta
                ? "booking-step--completed"
                : "booking-step--active"
            }`}
          >
            <span>{salidaCompleta ? "✓" : "1"}</span>
            <strong>{textos?.pasos.salida ?? "La salida"}</strong>
          </div>

          <div
            className={`booking-step-line ${
              detallesCompletos ? "booking-step-line--completed" : ""
            }`}
          ></div>

          <div
            className={`booking-step ${
              detallesCompletos
                ? "booking-step--completed"
                : salidaCompleta
                  ? "booking-step--active"
                  : ""
            }`}
          >
            <span>{detallesCompletos ? "✓" : "2"}</span>
            <strong>{textos?.pasos.detalles ?? "Detalles"}</strong>
          </div>

          <div
            className={`booking-step-line ${
              confirmacionActiva ? "booking-step-line--completed" : ""
            }`}
          ></div>

          <div
            className={`booking-step ${
              confirmacionActiva ? "booking-step--active" : ""
            }`}
          >
            <span>3</span>
            <strong>{textos?.pasos.confirmar ?? "Confirmar"}</strong>
          </div>
        </div>
      </section>

      <div className="booking-layout">
        {error && (
          <p className="booking-error" role="alert">
            {error}
          </p>
        )}
        <form className="booking-form-column" onSubmit={handleSubmit}>
          <section className="booking-card">
            <h2>{textos?.pasos.salida ?? "1. La salida"}</h2>

            <div className="booking-field">
              <label htmlFor="booking-route">
                {textos?.campos.ruta.etiqueta ?? "Ruta"}
              </label>
              <select
                id="booking-route"
                value={rutaId}
                onChange={(e) => setRutaId(e.target.value)}
                disabled={cargandoRutas || rutas.length === 0}
              >
                {cargandoRutas && <option value="">Cargando rutas...</option>}

                {!cargandoRutas && rutas.length === 0 && (
                  <option value="">No hay rutas disponibles</option>
                )}

                {rutas.map((ruta) => (
                  <option key={ruta.id} value={ruta.id}>
                    {ruta.nombre} — {ruta.municipio.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="booking-selection-grid">
              <div className="booking-field">
                <label htmlFor="booking-date">
                  {textos?.campos.salida.etiqueta ?? "Fecha de la salida"}
                </label>
                <select
                  id="booking-date"
                  value={salidaId}
                  onChange={(e) => setSalidaId(e.target.value)}
                  disabled={cargandoSalidas || salidas.length === 0}
                >
                  {cargandoSalidas && (
                    <option value="">Cargando salidas...</option>
                  )}

                  {!cargandoSalidas && salidas.length === 0 && (
                    <option value="">No hay salidas disponibles</option>
                  )}

                  {salidas.map((salida) => (
                    <option key={salida.id} value={salida.id}>
                      {salida.fecha} · {salida.hora} · {salida.cuposDisponibles}{" "}
                      cupos
                    </option>
                  ))}
                </select>
                <span className="booking-hint">
                  {textos?.campos.salida.ayuda ??
                    "Solo se muestran fechas con cupos."}
                </span>
              </div>

              <div className="booking-field">
                <label>
                  {textos?.campos.personas.etiqueta ?? "Número de personas"}
                </label>

                <div className="booking-people">
                  <button
                    type="button"
                    onClick={() =>
                      setPersonas((actual) => Math.max(1, actual - 1))
                    }
                    disabled={personas <= 1}
                    aria-label="Disminuir personas"
                  >
                    −
                  </button>

                  <strong>{personas}</strong>

                  <button
                    type="button"
                    onClick={() =>
                      setPersonas((actual) => Math.min(maxPersonas, actual + 1))
                    }
                    disabled={!salidaSeleccionada || personas >= maxPersonas}
                    aria-label="Aumentar personas"
                  >
                    +
                  </button>
                </div>

                <span className="booking-hint">
                  {textos?.campos.personas.ayuda ?? "Máximo 8 por reserva."}
                </span>
                <span className="booking-hint">
                  {salidaSeleccionada
                    ? ((salidaSeleccionada.cuposDisponibles === 1
                        ? textosDetalle?.reserva.cupos.uno
                        : textosDetalle?.reserva.cupos.otro
                      )?.replace(
                        "{cantidad}",
                        String(salidaSeleccionada.cuposDisponibles),
                      ) ?? "")
                    : ""}
                </span>
              </div>
            </div>
          </section>

          <section className="booking-card">
            <h2>{textos?.pasos.detalles ?? "2. Detalles"}</h2>

            <div className="booking-user">
              <span className="booking-user-avatar">
                {usuario?.nombre?.charAt(0).toUpperCase() ?? "U"}
              </span>

              <span>
                {(textos?.reservasComo ?? "Reservando como {nombre} ({correo})")
                  .replace("{nombre}", usuario?.nombre ?? "")
                  .replace("{correo}", usuario?.correo ?? "")}
              </span>
            </div>

            <div className="booking-field">
              <label htmlFor="booking-comments">
                {textos?.campos.comentarios.etiqueta ??
                  "Comentarios (opcional)"}
              </label>

              <textarea
                id="booking-comments"
                maxLength={300}
                value={comentarios}
                onChange={(e) => setComentarios(e.target.value)}
                placeholder={
                  textos?.campos.comentarios.placeholder ??
                  "Alergias, condiciones de salud, dudas..."
                }
              />

              <span className="booking-hint">{comentarios.length}/300</span>
            </div>

            <label className="booking-terms">
              <input
                type="checkbox"
                checked={aceptaTerminos}
                onChange={(e) => setAceptaTerminos(e.target.checked)}
              />
              <span>
                {textos?.campos.terminos.etiqueta ??
                  "Acepto las condiciones de la salida y la política de cancelación."}
              </span>
            </label>
          </section>

          <button
            type="submit"
            className="booking-confirm"
            disabled={
              enviando ||
              cargandoRutas ||
              cargandoSalidas ||
              !salidaSeleccionada ||
              !aceptaTerminos ||
              !token ||
              personas > maxPersonas
            }
          >
            {enviando
              ? (textos?.botones.enviando ?? "Enviando...")
              : (textos?.botones.confirmar ?? "Confirmar reserva")}{" "}
            →
          </button>
        </form>
        {reservaCreada && (
          <section className="booking-card" role="status">
            <h2>{textos?.exito.titulo ?? "¡Reserva confirmada!"}</h2>

            <p>
              {textos?.exito.texto ??
                "Tu reserva se ha registrado correctamente."}
            </p>

            <p>
              {textos?.exito.codigo ?? "Código de reserva"}:
              <strong> {reservaCreada.codigo}</strong>
            </p>

            <button type="button" onClick={() => navigate("/mis-reservas")}>
              {textos?.exito.botones.verReserva ?? "Ver mis reservas"}
            </button>
          </section>
        )}
        <aside className="booking-summary">
          {rutaSeleccionada?.imagen && (
            <img
              className="booking-summary-image"
              src={rutaSeleccionada.imagen}
              alt={rutaSeleccionada.nombre}
            />
          )}
          <div className="booking-summary-content">
            <span className="booking-summary-label">
              {textos?.resumen.titulo ?? "Resumen"}
            </span>
            <h2>{detalleRuta?.nombre ?? "Selecciona una ruta"}</h2>

            <div className="booking-summary-row">
              <span>{textos?.resumen.fecha ?? "Fecha"}</span>
              <strong>{salidaSeleccionada?.fecha ?? "Sin seleccionar"}</strong>
            </div>

            <div className="booking-summary-row">
              <span>{textos?.resumen.hora ?? "Hora"}</span>
              <strong>{salidaSeleccionada?.hora ?? "--:--"}</strong>
            </div>

            <div className="booking-summary-row">
              <span>
                {textosDetalle?.reserva.encuentro ?? "Punto de encuentro"}
              </span>
              <strong>
                {salidaSeleccionada?.puntoEncuentro ?? "Sin seleccionar"}
              </strong>
            </div>

            <div className="booking-summary-row">
              <span>{textos?.resumen.personas ?? "Personas"}</span>
              <strong>{personas}</strong>
            </div>

            <div className="booking-summary-row">
              <span>
                {textos?.resumen.precioUnitario ?? "Precio por persona"}
              </span>
              <strong>{formatoPrecio(precioUnitario)}</strong>
            </div>

            <div className="booking-summary-total">
              <strong>{textos?.resumen.total ?? "Total"}</strong>
              <strong>{formatoPrecio(total)}</strong>
            </div>

            <p>El pago se hace el día de la salida.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Booking;
