"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error for monitoring
    console.error("Application error:", error);
  }, [error]);

  return (
    <html className="dark">
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors">
        <main className="min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-md w-full">
            {/* Error Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-red-100 dark:bg-red-500/10 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-10 h-10 text-red-600 dark:text-red-400" />
              </div>
            </div>

            {/* Error Content */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-3 font-[var(--font-bebas)] tracking-wide">
                Algo salió mal
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Disculpa, ocurrió un error inesperado.
              </p>
              {error.message && (
                <p className="text-sm text-gray-500 dark:text-gray-500 font-mono bg-gray-100 dark:bg-gray-800 p-3 rounded-lg mt-4 break-words">
                  {error.message}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={reset}
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Reintentar
              </button>

              <Link href="/login">
                <button className="w-full px-6 py-3 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-900 dark:text-white rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2">
                  <ArrowLeft size={18} />
                  Volver a Login
                </button>
              </Link>
            </div>

            {/* Support Info */}
            <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-8">
              Si este error persiste, contacta a soporte
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
