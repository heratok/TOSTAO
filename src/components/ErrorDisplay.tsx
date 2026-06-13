"use client";

import { memo, ReactNode } from "react";

interface ErrorDisplayProps {
  title: string;
  message: string;
  details?: string;
  action?: ReactNode;
  errorCode?: string;
}

const ErrorDisplay = memo(function ErrorDisplay({
  title,
  message,
  details,
  action,
  errorCode,
}: ErrorDisplayProps) {
  return (
    <div className="fade-in">
      <div className="bg-red-50 border-l-4 border-red-600 rounded-lg p-8 shadow-lg">
        {/* Error Icon */}
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
              <svg
                className="h-6 w-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>

          {/* Error Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-3 mb-2">
              <h3 className="text-2xl font-bold text-red-900 font-space-mono">
                {title}
              </h3>
              {errorCode && (
                <span className="text-sm font-mono bg-red-100 text-red-800 px-3 py-1 rounded-full">
                  Error {errorCode}
                </span>
              )}
            </div>

            <p className="text-red-800 font-medium mb-2">{message}</p>

            {details && (
              <div className="mt-4 p-4 bg-white rounded-lg border border-red-200">
                <p className="text-sm text-red-700 font-mono break-words">
                  {details}
                </p>
              </div>
            )}

            {action && <div className="mt-6">{action}</div>}
          </div>
        </div>
      </div>
    </div>
  );
});

export default ErrorDisplay;
