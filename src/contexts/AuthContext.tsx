import { createContext, useEffect, useState } from "react";
import type { AuthResponse } from "../types/api.types";
import type { AuthContextType, AuthProviderProps } from "./auth-context";

const STORAGE_KEY = "huella_auth";

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthProvider({ children }: AuthProviderProps) {
  const [sesion, setSesion] = useState<AuthResponse | null>(() => {
    const almacenada = sessionStorage.getItem(STORAGE_KEY);

    if (!almacenada) {
      return null;
    }

    try {
      const respuesta = JSON.parse(almacenada) as AuthResponse;
      const expiracion = Date.parse(respuesta.expiraEn);

      if (
        !respuesta.token ||
        !respuesta.usuario ||
        Number.isNaN(expiracion) ||
        expiracion <= Date.now()
      ) {
        sessionStorage.removeItem(STORAGE_KEY);
        return null;
      }

      return respuesta;
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
  });

  function iniciarSesion(respuesta: AuthResponse) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(respuesta));
    setSesion(respuesta);
  }

  function cerrarSesion() {
    sessionStorage.removeItem(STORAGE_KEY);
    setSesion(null);
  }

  useEffect(() => {
    if (!sesion) {
      return;
    }

    const tiempoRestante = Date.parse(sesion.expiraEn) - Date.now();

    if (tiempoRestante <= 0) {
      cerrarSesion();
      return;
    }

    const temporizador = window.setTimeout(() => {
      cerrarSesion();
    }, tiempoRestante);

    return () => {
      window.clearTimeout(temporizador);
    };
  }, [sesion]);

  const valor: AuthContextType = {
    sesion,
    usuario: sesion?.usuario ?? null,
    token: sesion?.token ?? null,
    autenticado: sesion !== null,
    iniciarSesion,
    cerrarSesion,
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
