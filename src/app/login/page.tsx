"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Logo from "@/components/Logo";
import { useAuthStore, UserRole } from "@/store/useAuthStore";
import { Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react";

const roleRoutes: Record<UserRole, string> = {
  admin: "/admin",
  employee: "/employee",
  client: "/client",
  provider: "/provider",
};

const demoAccounts = [
  {
    email: "admin@tostao.com",
    role: "admin" as UserRole,
    name: "Administrador",
  },
  {
    email: "empleado@tostao.com",
    role: "employee" as UserRole,
    name: "Empleado",
  },
  { email: "cliente@tostao.com", role: "client" as UserRole, name: "Cliente" },
  {
    email: "proveedor@tostao.com",
    role: "provider" as UserRole,
    name: "Proveedor",
  },
];

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900"><div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>}>
      <LoginContent />
    </Suspense>
  );
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuthStore();
  const isJustRegistered = searchParams.get("registered") === "true";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "admin" as UserRole,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Ingrese un email válido";
    }

    if (!formData.password) {
      newErrors.password = "La contraseña es requerida";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
    setLoginError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setLoginError("");

    try {
      const success = await login(formData.email, formData.password);

      if (success) {
        // El backend determina el rol real; el selector es solo una pista visual
        const { user } = useAuthStore.getState();
        if (user) {
          router.push(roleRoutes[user.role]);
        } else {
          router.push("/login");
        }
      } else {
        const errMsg = useAuthStore.getState().error || "Credenciales invalidas";
        setLoginError(errMsg);
      }
    } catch (error) {
      setLoginError("Error al iniciar sesion");
    } finally {
      setIsLoading(false);
    }
  };

  const quickLogin = async (email: string, _role: UserRole) => {
    setIsLoading(true);
    setLoginError("");

    try {
      // Las cuentas demo del backend usan password 12345678
      const success = await login(email, "12345678");
      if (success) {
        const { user } = useAuthStore.getState();
        if (user) router.push(roleRoutes[user.role]);
      } else {
        setLoginError(useAuthStore.getState().error || "No se pudo iniciar sesion");
      }
    } catch (error) {
      setLoginError("Error al iniciar sesion");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 flex flex-col">
      {/* Decorative background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 dark:bg-blue-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative border-b border-gray-200 dark:border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="transition-opacity hover:opacity-80">
            <Logo />
          </Link>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            ¿No tienes cuenta?{" "}
            <Link
              href="/register"
              className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Regístrate aquí
            </Link>
          </p>
        </div>
      </header>

      {/* Main Content - Two columns on desktop, stacked on mobile */}
      <div className="relative flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-5xl">
          {/* Success Message */}
          {isJustRegistered && (
            <div className="mb-6 p-4 bg-green-100 dark:bg-green-500/10 border border-green-300 dark:border-green-500/20 rounded-lg flex gap-3 animate-fade-in">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-800 dark:text-green-400">
                ¡Cuenta creada exitosamente! Ahora puedes iniciar sesión.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Login Form */}
            <div className="w-full max-w-md mx-auto lg:mx-0">
              {/* Title Section */}
              <div className="mb-8 text-center lg:text-left">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 font-[var(--font-bebas)] tracking-wide">
                  Iniciar Sesión
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Accede a tu panel de control de TOSTAO
                </p>
              </div>

              {/* Error Message */}
              {loginError && (
                <div className="mb-6 p-4 bg-red-100 dark:bg-red-500/10 border border-red-300 dark:border-red-500/20 rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800 dark:text-red-400">
                    {loginError}
                  </p>
                </div>
              )}

              {/* Login Form Card */}
              <div className="bg-white dark:bg-gray-800/50 dark:backdrop-blur-xl rounded-2xl border border-gray-200 dark:border-white/5 p-8 shadow-sm dark:shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isLoading}
                      placeholder="tu@email.com"
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 ${
                        errors.email
                          ? "border-red-500 dark:border-red-500/50 focus:ring-red-500/30"
                          : "border-gray-300 dark:border-white/10 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-blue-500/30 dark:focus:ring-blue-500/50"
                      } outline-none focus:ring-4`}
                    />
                    {errors.email && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Contraseña
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={isLoading}
                        placeholder="••••••••"
                        className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 ${
                          errors.password
                            ? "border-red-500 dark:border-red-500/50 focus:ring-red-500/30"
                            : "border-gray-300 dark:border-white/10 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-blue-500/30 dark:focus:ring-blue-500/50"
                        } outline-none focus:ring-4`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Role Selection (pista visual; el rol real lo determina el backend) */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Rol <span className="text-xs text-gray-500 font-normal">(referencia visual)</span>
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/30 dark:focus:ring-blue-500/50 outline-none transition-all duration-200"
                    >
                      <option value="admin">Administrador</option>
                      <option value="employee">Empleado</option>
                      <option value="client">Cliente</option>
                      <option value="provider">Proveedor</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 mt-6"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Iniciando sesión...
                      </>
                    ) : (
                      "Iniciar Sesión"
                    )}
                  </button>

                  {/* Register Link */}
                  <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
                    ¿No tienes cuenta?{" "}
                    <Link
                      href="/register"
                      className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Crea una aquí gratis
                    </Link>
                  </p>
                </form>
              </div>
            </div>

            {/* Right Column - Demo Accounts */}
            <div className="w-full max-w-md mx-auto lg:mx-0 lg:mt-20">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 rounded-2xl border border-blue-200 dark:border-blue-500/20 p-6 lg:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">D</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                      Cuentas de Demostración
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Haz clic para acceder rápidamente
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {demoAccounts.map((account) => (
                    <button
                      key={account.email}
                      onClick={() => quickLogin(account.email, account.role)}
                      disabled={isLoading}
                      className="w-full text-left px-4 py-4 rounded-xl bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 border border-gray-200 dark:border-white/5 hover:border-blue-300 dark:hover:border-blue-500/30 transition-all duration-200 group disabled:opacity-50"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                            {account.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {account.email}
                          </p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">
                            →
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-blue-200 dark:border-blue-500/20">
                  <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                    <span className="font-semibold">Nota:</span> Las cuentas demo
                    usan la contrasena <code className="font-mono">12345678</code>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
