"use client";

import { useState, useCallback, useMemo } from "react";
import {
  Plus,
  Trash2,
  Edit,
  Shield,
  User,
  Briefcase,
  Truck,
} from "lucide-react";
import { DataTable } from "@/components/dashboard/DataTable";
import { Modal } from "@/components/dashboard/Modal";
import FormInput from "@/components/FormInput";
import SubmitButton from "@/components/SubmitButton";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "employee" | "client" | "provider";
  status: "active" | "inactive";
  createdAt: Date;
}

const roleIcons = {
  admin: Shield,
  employee: Briefcase,
  client: User,
  provider: Truck,
};

const roleLabels = {
  admin: "Administrador",
  employee: "Empleado",
  client: "Cliente",
  provider: "Proveedor",
};

const roleColors = {
  admin:
    "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400",
  employee: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400",
  client:
    "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400",
  provider:
    "bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400",
};

const INITIAL_USERS: User[] = [
  {
    id: "1",
    name: "Carlos Admin",
    email: "admin@tostao.com",
    role: "admin",
    status: "active",
    createdAt: new Date(2026, 0, 15),
  },
  {
    id: "2",
    name: "María Empleado",
    email: "empleado@tostao.com",
    role: "employee",
    status: "active",
    createdAt: new Date(2026, 0, 20),
  },
  {
    id: "3",
    name: "Juan Cliente",
    email: "cliente@tostao.com",
    role: "client",
    status: "active",
    createdAt: new Date(2026, 1, 1),
  },
  {
    id: "4",
    name: "Ana Proveedor",
    email: "proveedor@tostao.com",
    role: "provider",
    status: "active",
    createdAt: new Date(2026, 0, 25),
  },
];

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "employee" as User["role"],
  });

  // Use functional setState updates to avoid stale closures
  const handleCreateUser = useCallback(() => {
    const newUser: User = {
      id: Date.now().toString(),
      ...formData,
      status: "active",
      createdAt: new Date(),
    };
    setUsers((prevUsers) => [newUser, ...prevUsers]);
    setIsModalOpen(false);
    setFormData({ name: "", email: "", role: "employee" });
  }, [formData]);

  const handleDeleteUser = useCallback((id: string) => {
    if (confirm("¿Está seguro de eliminar este usuario?")) {
      setUsers((prevUsers) => prevUsers.filter((u) => u.id !== id));
    }
  }, []);

  // Memoize columns definition to prevent unnecessary re-renders
  const columns = useMemo(
    () => [
      {
        key: "name",
        label: "Nombre",
        render: (item: User) => (
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">
              {item.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {item.email}
            </p>
          </div>
        ),
      },
      {
        key: "role",
        label: "Rol",
        render: (item: User) => {
          const Icon = roleIcons[item.role];
          return (
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 ${roleColors[item.role]} rounded-full font-semibold text-sm`}
            >
              <Icon size={14} />
              {roleLabels[item.role]}
            </span>
          );
        },
      },
      {
        key: "status",
        label: "Estado",
        render: (item: User) => (
          <span
            className={`px-3 py-1 rounded-full font-semibold text-sm ${
              item.status === "active"
                ? "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400"
                : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400"
            }`}
          >
            {item.status === "active" ? "Activo" : "Inactivo"}
          </span>
        ),
      },
      {
        key: "createdAt",
        label: "Fecha Creación",
        render: (item: User) =>
          new Date(item.createdAt).toLocaleDateString("es-CO"),
      },
      {
        key: "actions",
        label: "Acciones",
        sortable: false,
        render: (item: User) => (
          <div className="flex items-center gap-2">
            <button
              className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors"
              title="Editar"
            >
              <Edit size={18} />
            </button>
            <button
              onClick={() => handleDeleteUser(item.id)}
              className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
              title="Eliminar"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ),
      },
    ],
    [handleDeleteUser],
  );

  // Handle input changes with functional updates
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    [],
  );

  const isFormValid = useMemo(
    () => formData.name && formData.email,
    [formData.name, formData.email],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading mb-2">
            Gestión de Usuarios
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Administrar usuarios del sistema
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
        >
          <Plus size={20} />
          <span>Crear Usuario</span>
        </button>
      </div>

      <DataTable
        data={users}
        keyExtractor={(item) => item.id}
        columns={columns}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear Nuevo Usuario"
      >
        <div className="space-y-6">
          <FormInput
            label="Nombre Completo"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Juan Pérez"
            required
          />

          <FormInput
            label="Correo Electrónico"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="usuario@tostao.com"
            required
          />

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Rol
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#ff6b35] focus:border-transparent transition-all duration-200 bg-white dark:bg-[#1a1a25] font-medium text-gray-900 dark:text-white"
            >
              <option value="admin">Administrador</option>
              <option value="employee">Empleado</option>
              <option value="client">Cliente</option>
              <option value="provider">Proveedor</option>
            </select>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="flex-1 px-6 py-3 border-2 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors font-semibold"
            >
              Cancelar
            </button>
            <SubmitButton
              onClick={handleCreateUser}
              disabled={!isFormValid}
              variant="blue"
            >
              Crear Usuario
            </SubmitButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}
