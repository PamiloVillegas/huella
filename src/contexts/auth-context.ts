import type { AuthResponse, UsuarioAuth } from "../types/api.types";

export interface AuthContextType {
  sesion: AuthResponse | null;
  usuario: UsuarioAuth | null;
  token: string | null;
  autenticado: boolean;
  iniciarSesion: (respuesta: AuthResponse) => void;
  cerrarSesion: () => void;
}

export interface AuthProviderProps {
  children: React.ReactNode;
}
