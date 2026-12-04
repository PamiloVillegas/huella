import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLanguage } from "../contexts/useLanguage";
import { useAuth } from "../contexts/useAuth";
import { api } from "../services/api";
import type { AuthResponse, LoginRequest } from "../types/api.types";

function Login() {
  const { login: textos } = useLanguage();
  const navigate = useNavigate();
  const { iniciarSesion } = useAuth();
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setCargando(true);

    try {
      const datos: LoginRequest = {
        correo: correo.trim(),
        contrasena,
      };

      const respuesta = await api.post<AuthResponse>("/auth/login", datos);

      iniciarSesion(respuesta);
      navigate("/");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No fue posible iniciar sesión. Inténtalo nuevamente.",
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="login-page">
      <section className="login-hero">
        <div className="login-hero__content">
          <h1>{textos?.lateral.titulo ?? "Tus salidas, en un solo lugar"}</h1>
          <p>
            {textos?.lateral.texto ??
              "Reserva en minutos, revisa tus fechas y cancela si cambian tus planes."}
          </p>
        </div>
      </section>

      <section className="login-content">
        <div className="login-form-container">
          <h2>{textos?.titulo ?? "Inicia sesión"}</h2>
          <p className="login-subtitle">
            {textos?.subtitulo ??
              "Entra para reservar salidas y ver tus reservas."}
          </p>

          <div className="login-notice">
            <span>ⓘ</span>
            <p>
              {textos?.aviso ?? "Inicia sesión para continuar con tu reserva."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="login-email">
                {textos?.campos.correo.etiqueta ?? "Correo electrónico"}
              </label>
              <input
                id="login-email"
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
              <label htmlFor="login-password">
                {textos?.campos.contrasena.etiqueta ?? "Contraseña"}
              </label>

              <div className="login-password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={contrasena}
                  onChange={(event) => setContrasena(event.target.value)}
                  placeholder={
                    textos?.campos.contrasena.placeholder ?? "Tu contraseña"
                  }
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? (textos?.campos.contrasena.ocultar ??
                        "Ocultar contraseña")
                      : (textos?.campos.contrasena.mostrar ??
                        "Mostrar contraseña")
                  }
                >
                  {showPassword
                    ? (textos?.campos.contrasena.ocultar ?? "Ocultar")
                    : (textos?.campos.contrasena.mostrar ?? "Mostrar")}
                </button>
              </div>
            </div>

            <button type="submit" className="login-submit" disabled={cargando}>
              {cargando
                ? "Iniciando sesión..."
                : (textos?.botones.entrar ?? "Iniciar sesión")}
            </button>
          </form>
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}
          <p className="login-register">
            {textos?.pie.texto ?? "¿Aún no tienes cuenta?"}{" "}
            <Link to="/registro">{textos?.pie.enlace ?? "Crea una"}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Login;
