import { createContext } from "react";
import type { ReactNode } from "react";

import type {
  Idioma,
  NavbarTextos,
  InicioTextos,
  RutasTextos,
  DetalleRutaTextos,
  LoginTextos,
  RegisterTextos,
  BookingTextos,
  ReservationsTextos,
  ComponentesTextos,
  EstadosTextos,
  FooterTextos,
} from "../types/api.types";

export interface LanguageContextType {
  idioma: string;
  idiomas: Idioma[];
  navbar: NavbarTextos | null;
  inicio: InicioTextos | null;
  rutas: RutasTextos | null;
  detalleRuta: DetalleRutaTextos | null;
  login: LoginTextos | null;
  registro: RegisterTextos | null;
  reserva: BookingTextos | null;
  misReservas: ReservationsTextos | null;
  componentes: ComponentesTextos | null;
  estados: EstadosTextos | null;
  footer: FooterTextos | null;
  cargando: boolean;
  error: string | null;
  cambiarIdioma: (codigo: string) => void;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export interface LanguageProviderProps {
  children: ReactNode;
}
