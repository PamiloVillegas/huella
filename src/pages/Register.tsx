import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../contexts/LanguageContext";

function Register() {
  const { registro: textos } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
                  {showPassword
                    ? textos?.campos.contrasena.etiqueta === "Contraseña"
                      ? "Ocultar"
                      : "Hide"
                    : textos?.campos.contrasena.etiqueta === "Contraseña"
                      ? "Mostrar"
                      : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" className="login-submit">
              {textos?.botones.crear ?? "Crear cuenta"}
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
