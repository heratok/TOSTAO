"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import {
  ArrowLeft,
  Check,
  AlertCircle,
  Sparkles,
  Shield,
  Zap,
  Users,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

export default function RegisterPage() {
  const router = useRouter();
  const register = useAuthStore((s) => s.register);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [registerError, setRegisterError] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "El nombre completo es requerido";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "El nombre debe tener al menos 2 caracteres";
    }

    if (!formData.email) {
      newErrors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Ingrese un email valido";
    }

    if (!formData.password) {
      newErrors.password = "La contrasena es requerida";
    } else if (formData.password.length < 8) {
      newErrors.password = "La contrasena debe tener al menos 8 caracteres";
    } else if (
      !/[A-Z]/.test(formData.password) ||
      !/[0-9]/.test(formData.password)
    ) {
      newErrors.password = "Debe incluir mayusculas y numeros";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contrasenas no coinciden";
    }

    if (!agreeToTerms) {
      newErrors.terms = "Debes aceptar los terminos y condiciones";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    setRegisterError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setRegisterError("");

    try {
      const ok = await register({
        fullName: formData.fullName.trim(),
        email: formData.email,
        password: formData.password,
      });

      if (ok) {
        setFormData({ fullName: "", email: "", password: "", confirmPassword: "" });
        setAgreeToTerms(false);
        router.push("/login?registered=true");
      } else {
        setRegisterError(useAuthStore.getState().error || "No se pudo crear la cuenta");
      }
    } catch (error) {
      setRegisterError("Error al crear la cuenta. Intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrength = () => {
    const { password } = formData;
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    return strength;
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950 flex">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700" />

        {/* Animated Circles */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-violet-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-3xl" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 py-12">
          <div className="mb-8">
            <Logo />
          </div>

          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            Únete a la
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-violet-200">
              revolución digital
            </span>
          </h2>

          <p className="text-blue-100 text-lg mb-12 max-w-md">
            Transforma la gestión de tu negocio con herramientas poderosas y
            fáciles de usar.
          </p>

          {/* Feature Cards */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 transform hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-yellow-300" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Rápido y Eficiente</h3>
                <p className="text-blue-200 text-sm">
                  Optimiza tus procesos en segundos
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 transform hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-300" />
              </div>
              <div>
                <h3 className="text-white font-semibold">100% Seguro</h3>
                <p className="text-blue-200 text-sm">
                  Tus datos siempre protegidos
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 transform hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-pink-300" />
              </div>
              <div>
                <h3 className="text-white font-semibold">Multiusuario</h3>
                <p className="text-blue-200 text-sm">
                  Trabaja en equipo sin límites
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-8 left-8 flex gap-2">
          <div className="w-2 h-2 bg-white/40 rounded-full" />
          <div className="w-2 h-2 bg-white/60 rounded-full" />
          <div className="w-2 h-2 bg-white/40 rounded-full" />
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col relative">
        {/* Subtle Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-400/5 rounded-full blur-[100px]" />
        </div>

        {/* Header */}
        <header className="relative px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="transition-opacity hover:opacity-80 lg:hidden"
          >
            <Logo />
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors ml-auto"
          >
            <ArrowLeft size={18} />
            <span className="font-medium">Volver al Login</span>
          </Link>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-6 py-8 relative">
          <div className="w-full max-w-md">
            {/* Title Section */}
            <div className="mb-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium mb-4">
                <Sparkles size={14} />
                Comienza gratis hoy
              </div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">
                Crear Cuenta
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Únete a miles de negocios que ya gestionan su inventario con
                TOSTAO
              </p>
            </div>

            {/* Error Message */}
            {registerError && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex gap-3 animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800 dark:text-red-300">
                  {registerError}
                </p>
              </div>
            )}

            {/* Form Card */}
            <div className="bg-white dark:bg-gray-800/50 dark:backdrop-blur-xl rounded-2xl border border-gray-200 dark:border-gray-700 p-8 shadow-xl shadow-gray-200/50 dark:shadow-none">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("fullName")}
                    onBlur={() => setFocusedField(null)}
                    disabled={isLoading}
                    placeholder="Juan Pérez"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                      errors.fullName
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                        : focusedField === "fullName"
                          ? "border-blue-500 ring-4 ring-blue-500/10"
                          : "border-gray-200 dark:border-gray-700 focus:border-blue-500"
                    } outline-none`}
                  />
                  {errors.fullName && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    disabled={isLoading}
                    placeholder="tu@email.com"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                      errors.email
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                        : focusedField === "email"
                          ? "border-blue-500 ring-4 ring-blue-500/10"
                          : "border-gray-200 dark:border-gray-700 focus:border-blue-500"
                    } outline-none`}
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    disabled={isLoading}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                      errors.password
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                        : focusedField === "password"
                          ? "border-blue-500 ring-4 ring-blue-500/10"
                          : "border-gray-200 dark:border-gray-700 focus:border-blue-500"
                    } outline-none`}
                  />

                  {/* Password Strength Indicator */}
                  {formData.password && (
                    <div className="mt-2 flex gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                            passwordStrength >= level
                              ? passwordStrength <= 2
                                ? "bg-red-400"
                                : passwordStrength === 3
                                  ? "bg-yellow-400"
                                  : "bg-green-400"
                              : "bg-gray-200 dark:bg-gray-700"
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  {errors.password ? (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.password}
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                      Mínimo 8 caracteres, incluye mayúsculas y números
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Confirmar Contraseña
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("confirmPassword")}
                    onBlur={() => setFocusedField(null)}
                    disabled={isLoading}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                      errors.confirmPassword
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                        : focusedField === "confirmPassword"
                          ? "border-blue-500 ring-4 ring-blue-500/10"
                          : "border-gray-200 dark:border-gray-700 focus:border-blue-500"
                    } outline-none`}
                  />
                  {errors.confirmPassword && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                {/* Terms */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        checked={agreeToTerms}
                        onChange={(e) => {
                          setAgreeToTerms(e.target.checked);
                          if (errors.terms) {
                            setErrors((prev) => ({ ...prev, terms: "" }));
                          }
                        }}
                        disabled={isLoading}
                        className="peer w-5 h-5 rounded border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-blue-600 focus:ring-2 focus:ring-blue-500/30 cursor-pointer transition-all"
                      />
                      <Check className="absolute left-0.5 top-0.5 w-4 h-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
                      Acepto los{" "}
                      <Link
                        href="#"
                        className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        términos y condiciones
                      </Link>{" "}
                      y la{" "}
                      <Link
                        href="#"
                        className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        política de privacidad
                      </Link>
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.terms}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 mt-6 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creando cuenta...
                    </>
                  ) : (
                    <>
                      <Check size={18} />
                      Crear Cuenta Gratis
                    </>
                  )}
                </button>

                {/* Login Link */}
                <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
                  ¿Ya tienes cuenta?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Inicia sesión aquí
                  </Link>
                </p>
              </form>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 flex items-center justify-center gap-6 text-gray-400 dark:text-gray-600">
              <div className="flex items-center gap-2 text-xs">
                <Shield size={14} />
                <span>SSL Seguro</span>
              </div>
              <div className="w-1 h-1 bg-gray-300 dark:bg-gray-700 rounded-full" />
              <div className="flex items-center gap-2 text-xs">
                <Check size={14} />
                <span>Sin tarjeta de crédito</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
