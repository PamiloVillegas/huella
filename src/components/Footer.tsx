import { Link } from "react-router";
import { useLanguage } from "../contexts/useLanguage";

function Footer() {
  const { footer } = useLanguage();

  const correo = footer?.columnas.contacto.enlaces.correo ?? "hola@huella.co";
  const telefono =
    footer?.columnas.contacto.enlaces.telefono ?? "+57 606 000 0000";

  const derechos = (
    footer?.legal.derechos ??
    "© {anio} Huella. Proyecto académico, Universidad de Caldas."
  ).replace("{anio}", String(new Date().getFullYear()));

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo">
            <svg
              className="site-logo__icon"
              viewBox="0 0 32 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 19L11 7L17 14L22 9L30 19H2Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>

            <span>Huella</span>
          </Link>

          <p>
            {footer?.lema ??
              "Salidas guiadas por los senderos de Caldas, con guías locales."}
          </p>
        </div>

        <div className="site-footer__column">
          <h3>{footer?.columnas.explora.titulo ?? "Explora"}</h3>
          <Link to="/rutas">
            {footer?.columnas.explora.enlaces.rutas ?? "Todas las rutas"}
          </Link>
          <Link to="/rutas?dificultad=facil">
            {footer?.columnas.explora.enlaces.faciles ?? "Rutas fáciles"}
          </Link>
          <Link to="/rutas?dificultad=exigente">
            {footer?.columnas.explora.enlaces.exigentes ?? "Rutas exigentes"}
          </Link>
        </div>

        <div className="site-footer__column">
          <h3>{footer?.columnas.cuenta.titulo ?? "Tu cuenta"}</h3>
          <Link to="/login">
            {footer?.columnas.cuenta.enlaces.iniciarSesion ?? "Iniciar sesión"}
          </Link>
          <Link to="/registro">
            {footer?.columnas.cuenta.enlaces.crearCuenta ?? "Crear cuenta"}
          </Link>
          <Link to="/mis-reservas">
            {footer?.columnas.cuenta.enlaces.misReservas ?? "Mis reservas"}
          </Link>
        </div>

        <div className="site-footer__column">
          <h3>{footer?.columnas.contacto.titulo ?? "Contacto"}</h3>
          <a href={`mailto:${correo}`}>{correo}</a>
          <a href={`tel:${telefono.replace(/\s/g, "")}`}>{telefono}</a>
          <span>
            {footer?.columnas.contacto.enlaces.ciudad ?? "Manizales, Caldas"}
          </span>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>{derechos}</p>
        <p>
          {footer?.legal.aviso ??
            "Datos de rutas y precios ilustrativos. Uso exclusivamente educativo."}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
