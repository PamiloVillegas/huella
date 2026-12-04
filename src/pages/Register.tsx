import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../contexts/useLanguage";
import { useNavigate } from "react-router";
import type { RegistroRequest } from "../types/api.types";
import { api } from "../services/api";
import { useAuth } from "../contexts/useAuth";
import type { AuthResponse } from "../types/api.types";

function Register() {
  const { registro: textos } = useLanguage();
  const navigate = useNavigate();
  const { iniciarSesion } = useAuth();
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmacion, setConfirmacion] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    // Validar coincidencia de contraseñas
    if (contrasena !== confirmacion) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    // Validar longitud mínima
    if (contrasena.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    // Validar que contenga letras y números
    if (!/[a-zA-Z]/.test(contrasena) || !/[0-9]/.test(contrasena)) {
      setError("La contraseña debe contener letras y números.");
      return;
    }

    const datos: RegistroRequest = {
      nombre: nombre.trim(),
      correo: correo.trim(),
      telefono: telefono.trim(),
      contrasena,
    };

    try {
      setCargando(true);

      const respuesta = await api.post<AuthResponse>("/auth/registro", datos);

      iniciarSesion(respuesta);

      navigate("/");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No fue posible crear la cuenta. Inténtalo nuevamente.",
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="login-page">
      <section className="login-hero">
        <div className="login-hero__content">
          <h1>Tus salidas, en un solo lugar</h1>
          <p>
            Reserva en minutos, revisa tus fechas y cancela si cambian tus
            planes.
          </p>
        </div>
      </section>

      <section className="login-content">
        <div className="login-form-container register-form-container">
          <h2>{textos?.titulo ?? "Crea tu cuenta"}</h2>

          <p className="login-subtitle">
            {textos?.subtitulo ?? "Solo te pedimos lo necesario para reservar."}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="register-name">
                {textos?.campos.nombre.etiqueta ?? "Nombre completo"}
              </label>
              <input
                id="register-name"
                type="text"
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
                placeholder={
                  textos?.campos.nombre.placeholder ??
                  "Como aparece en tu documento"
                }
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="register-email">
                {textos?.campos.correo.etiqueta ?? "Correo electrónico"}
              </label>
              <input
                id="register-email"
                type="email"
                value={correo}
                onChange={(event) => setCorreo(event.target.value)}
                placeholder={
                  textos?.campos.correo.placeholder ?? "nombre@correo.com"
                }
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="register-phone">
                {textos?.campos.telefono.etiqueta ?? "Celular"}
              </label>
              <input
                id="register-phone"
                type="tel"
                value={telefono}
                onChange={(event) => setTelefono(event.target.value)}
                placeholder={
                  textos?.campos.telefono.placeholder ?? "3001234567"
                }
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="register-password">
                {textos?.campos.contrasena.etiqueta ?? "Contraseña"}
              </label>

              <div className="login-password-wrapper">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  value={contrasena}
                  onChange={(event) => setContrasena(event.target.value)}
                  placeholder={
                    textos?.campos.contrasena.placeholder ??
                    "Mínimo 8 caracteres"
                  }
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword
                    ? textos?.campos.contrasena.etiqueta === "Contraseña"
                      ? "Ocultar"
                      : "Hide"
                    : textos?.campos.contrasena.etiqueta === "Contraseña"
                      ? "Mostrar"
                      : "Show"}
                </button>
              </div>

              <span className="register-hint">
                {textos?.campos.contrasena.ayuda ??
                  "Al menos 8 caracteres, con letras y números."}
              </span>
            </div>

            <div className="login-field">
              <label htmlFor="register-confirm">
                {textos?.campos.confirmacion.etiqueta ??
                  "Confirma la contraseña"}
              </label>

              <div className="login-password-wrapper">
                <input
                  id="register-confirm"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmacion}
                  onChange={(event) => setConfirmacion(event.target.value)}
                  placeholder={
                    textos?.campos.confirmacion.placeholder ??
                    "Escríbela de nuevo"
                  }
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword
                    ? textos?.campos.contrasena.etiqueta === "Contraseña"
                      ? "Ocultar"
                      : "Hide"
                    : textos?.campos.contrasena.etiqueta === "Contraseña"
                      ? "Mostrar"
                      : "Show"}
                </button>
              </div>
            </div>
            {error && <p className="login-error">{error}</p>}

            <button type="submit" className="login-submit" disabled={cargando}>
              {cargando
                ? (textos?.botones.creando ?? "Creando cuenta...")
                : (textos?.botones.crear ?? "Crear cuenta")}
            </button>
          </form>

          <p className="login-register">
            {textos?.pie.texto ?? "¿Ya tienes cuenta?"}{" "}
            <Link to="/login">{textos?.pie.enlace ?? "Inicia sesión"}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Register;
