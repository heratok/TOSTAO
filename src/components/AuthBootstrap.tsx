"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";

/**
 * Al montar la app, valida el token persistido contra /api/auth/me.
 * Si el token ya no es valido, limpia la sesion.
 */
export function AuthBootstrap({ children }: { children: React.ReactNode }) {
  const checkAuth = useAuthStore((s) => s.checkAuth);
  useEffect(() => {
    void checkAuth();
  }, [checkAuth]);
  return <>{children}</>;
}
