import { Link } from "react-router";
import { useLanguage } from "../contexts/useLanguage";

interface RouteCardProps {
  name: string;
  municipality: string;
  difficulty: string;
  rating: string;
  reviews: number;
  distance: string;
  duration: string;
  elevation: string;
  price: string;
  imageVariant: string;
  imageUrl?: string;
  detailPath?: string;
}

function RouteCard({
  name,
  municipality,
  difficulty,
  rating,
  reviews,
  distance,
  duration,
  elevation,
  price,
  imageVariant,
  imageUrl,
  detailPath,
}: RouteCardProps) {
  const { componentes } = useLanguage();

  const textos = componentes?.tarjetaRuta;

  const textoResenas =
    reviews === 1 ? textos?.resenas.uno : textos?.resenas.otro;

  const textoPrecio = (textos?.desde ?? "Desde {precio}").replace(
    "{precio}",
    price,
  );

  const textoResenasFinal = (textoResenas ?? "{cantidad} reseñas").replace(
    "{cantidad}",
    String(reviews),
  );

  return (
    <article className="route-card">
      <div
        className={`route-card__image ${imageVariant}`}
        style={
          imageUrl
            ? {
                backgroundImage: `url("${imageUrl}")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <span className="route-card__difficulty">{difficulty}</span>
      </div>

      <div className="route-card__body">
        <div className="route-card__rating">
          <span>
            ★ {rating} · {textoResenasFinal}
          </span>
        </div>

        <h3>{name}</h3>

        <p className="route-card__municipality">
          {textos?.municipio ?? "Municipio"}: {municipality}
        </p>

        <div className="route-card__details">
          <span>{distance}</span>
          <span>{duration}</span>
          <span>{elevation}</span>
        </div>

        <div className="route-card__footer">
          <strong>{textoPrecio}</strong>

          <Link to={detailPath || "/rutas"}>
            {textos?.botones.verDetalle ?? "Ver ruta"} →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default RouteCard;
