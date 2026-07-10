"use client";

import React, { useState, useMemo, useCallback } from "react";
import { ChevronUp, ChevronDown, Search } from "lucide-react";

interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  isLoading?: boolean;
  emptyMessage?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  keyExtractor,
  isLoading = false,
  emptyMessage,
}: DataTableProps<T>): React.ReactElement {
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Memoize sort handler to prevent unnecessary re-renders
  const handleSort = useCallback((key: string) => {
    setSortConfig((current) => {
      let direction: "asc" | "desc" = "asc";

      if (current?.key === key && current.direction === "asc") {
        direction = "desc";
      }

      return { key, direction };
    });
  }, []);

  // Memoize filtered data to prevent unnecessary recalculations
  const filteredData = useMemo(() => {
    if (!searchTerm) return data;

    const lowerSearchTerm = searchTerm.toLowerCase();
    return data.filter((item) =>
      Object.values(item).some((value) =>
        String(value).toLowerCase().includes(lowerSearchTerm),
      ),
    );
  }, [data, searchTerm]);

  // Memoize sorted data
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof T] as string | number;
      const bValue = b[sortConfig.key as keyof T] as string | number;

      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  // Memoize empty state check
  const isEmpty = sortedData.length === 0;
  const hasData = sortedData.length > 0;

  return (
    <div className="bg-white dark:bg-gray-900/50 dark:backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 transition-colors duration-300">
      {/* Search Bar */}
      <div className="p-4 border-b border-gray-200 dark:border-white/5">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 dark:text-gray-400" />
          <input
            type="text"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 dark:focus:ring-blue-500/50 outline-none transition-all"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 dark:bg-white/5 border-b border-gray-200 dark:border-white/5">
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
                >
                  <div className="flex items-center gap-2">
                    <span>{column.label}</span>
                    {column.sortable !== false && (
                      <button
                        onClick={() => handleSort(String(column.key))}
                        className="hover:bg-gray-200 dark:hover:bg-white/10 rounded p-1 transition-colors text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                      >
                        {sortConfig?.key === column.key ? (
                          sortConfig.direction === "asc" ? (
                            <ChevronUp
                              size={16}
                              className="text-blue-600 dark:text-blue-400"
                            />
                          ) : (
                            <ChevronDown
                              size={16}
                              className="text-blue-600 dark:text-blue-400"
                            />
                          )
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/5">
            {sortedData.map((item) => (
              <tr
                key={keyExtractor(item)}
                className="
                  hover:bg-gray-50 dark:hover:bg-white/5 transition-colors duration-200
                  group cursor-pointer text-gray-900 dark:text-white
                "
              >
                {columns.map((column) => (
                  <td key={String(column.key)} className="px-6 py-4 text-sm">
                    {column.render
                      ? column.render(item)
                      : String(item[column.key as keyof T] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isLoading && (
        <div className="text-center py-12">
          <div className="w-10 h-10 mx-auto mb-4 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Cargando...</p>
        </div>
      )}

      {isEmpty && !isLoading && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center">
            <Search className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
          <p className="text-lg font-medium text-gray-900 dark:text-white mb-1">
            {emptyMessage ?? "No hay datos disponibles"}
          </p>
          {!emptyMessage && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Intenta con otros terminos de busqueda
            </p>
          )}
        </div>
      )}

      {/* Footer with count */}
      {hasData && (
        <div className="px-6 py-4 border-t border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-white/[0.02]">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Mostrando{" "}
            <span className="text-gray-900 dark:text-white font-semibold">
              {sortedData.length}
            </span>{" "}
            de{" "}
            <span className="text-gray-900 dark:text-white font-semibold">
              {data.length}
            </span>{" "}
            registros
          </p>
        </div>
      )}
    </div>
  );
}
