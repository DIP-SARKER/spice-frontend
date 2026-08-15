import { useEffect, useState } from "react";
import { Plus, Trash2, Users, Pencil } from "lucide-react";
import toast from "react-hot-toast";

import { tableApi } from "../../api/tableApi";
import { useTranslation } from "../../i18n/LanguageContext";
import { Loader, PrimaryButton } from "../../components/common/Ui";
import Modal from "../../components/common/Modal";

const STATUS_OPTIONS = ["free", "reserved", "occupied"];

const STATUS_COLOR = {
  reserved: "bg-yellow-100 border-yellow-400",
  occupied: "bg-red-100 border-red-400",
  free: "bg-green-100 border-green-400",
};

const emptyForm = {
  name: "",
  capacity: "4",
  zone: "",
};

export default function Tables() {
  const { t } = useTranslation();

  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);

  const [statusLoadingId, setStatusLoadingId] = useState(null);
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);

  async function load() {
    try {
      setLoading(true);

      const data = await tableApi.getTables();

      setTables(data);
    } catch (error) {
      console.error("Failed to load tables:", error);

      toast.error(error.response?.data?.message || "Failed to load tables.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setEditingId(null);

    setForm({
      ...emptyForm,
      name: `Table ${tables.length + 1}`,
    });

    setModalOpen(true);
  }

  function openEdit(table) {
    setEditingId(table.id);

    setForm({
      name: table.name ?? "",
      capacity: String(table.capacity ?? 4),
      zone: table.zone ?? "",
    });

    setModalOpen(true);
  }

  async function handleSubmit() {
    if (!form.name.trim()) {
      toast.error("Table name is required.");
      return;
    }

    if (!form.capacity || Number(form.capacity) < 1) {
      toast.error("Capacity must be at least 1.");
      return;
    }

    try {
      const payload = {
        name: form.name.trim(),
        capacity: Number(form.capacity),
        zone: form.zone.trim() || null,
      };

      if (editingId) {
        const updatedTable = await tableApi.updateTable(editingId, payload);

        setTables((current) =>
          current.map((table) =>
            table.id === editingId ? updatedTable : table,
          ),
        );

        toast.success("Table updated successfully.");
      } else {
        const newTable = await tableApi.createTable(payload);

        setTables((current) => [...current, newTable]);

        toast.success(t("common.saved"));
      }

      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);
    } catch (error) {
      console.error("Failed to save table:", error);

      toast.error(error.response?.data?.message || "Failed to save table.");
    }
  }

  async function handleStatusChange(id, status) {
    try {
      setStatusLoadingId(id);

      const updatedTable = await tableApi.setStatus(id, status);

      setTables((current) =>
        current.map((table) => (table.id === id ? updatedTable : table)),
      );

      toast.success(`Table status changed to ${status}.`);
    } catch (error) {
      console.error("Failed to update table status:", error);

      toast.error(
        error.response?.data?.message || "Failed to update table status.",
      );
    } finally {
      setStatusLoadingId(null);
    }
  }

  async function handleDelete(id) {
    try {
      setDeleteLoadingId(id);

      await tableApi.deleteTable(id);

      setTables((current) => current.filter((table) => table.id !== id));

      toast.success("Table deleted successfully.");
    } catch (error) {
      console.error("Failed to delete table:", error);

      toast.error(error.response?.data?.message || "Failed to delete table.");
    } finally {
      setDeleteLoadingId(null);
    }
  }

  if (loading) {
    return <Loader label={t("common.loading")} />;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">
          {t("nav.tables")}
        </h1>

        <PrimaryButton onClick={openCreate}>
          <Plus size={16} />
          {t("admin.addTable")}
        </PrimaryButton>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`ticket flex flex-col gap-3 border p-4 transition-colors duration-300 ${
              table.status === "free"
                ? "!bg-green-300 !border-green-600"
                : table.status === "reserved"
                  ? "!bg-yellow-200 !border-yellow-500"
                  : table.status === "occupied"
                    ? "!bg-red-300 !border-red-600"
                    : "!bg-white !border-ink/10"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-lg font-semibold text-ink">
                {table.name}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEdit(table)}
                  className="text-slate-500 hover:text-ink"
                  aria-label="edit"
                >
                  <Pencil size={14} />
                </button>

                <button
                  onClick={() => handleDelete(table.id)}
                  disabled={deleteLoadingId === table.id}
                  className="text-slate-500 hover:text-chili-500 disabled:opacity-50"
                  aria-label="delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Zone */}
            <p className="text-xs text-slate-600">{table.zone || "No zone"}</p>

            {/* Capacity */}
            <div className="flex items-center gap-1 text-xs text-slate-600">
              <Users size={12} />

              <span>{table.capacity} seats</span>
            </div>

            {/* Status */}
            <select
              value={table.status}
              disabled={statusLoadingId === table.id}
              onChange={(e) => handleStatusChange(table.id, e.target.value)}
              className="w-full rounded-lg border border-black/10 bg-transparent px-2 py-1.5 text-xs capitalize outline-none focus:ring-2 focus:ring-black/10 disabled:opacity-50"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingId(null);
          setForm(emptyForm);
        }}
        title={editingId ? "Edit Table" : t("admin.addTable")}
      >
        <div className="space-y-3">
          {/* Name */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              Table Name
            </label>

            <input
              value={form.name}
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  name: e.target.value,
                }))
              }
              placeholder="Table 1"
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
              autoFocus
            />
          </div>

          {/* Capacity */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              {t("admin.capacity")}
            </label>

            <input
              type="number"
              min="1"
              value={form.capacity}
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  capacity: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>

          {/* Zone */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              Zone
            </label>

            <input
              value={form.zone}
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  zone: e.target.value,
                }))
              }
              placeholder="Ground Floor"
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500"
            />
          </div>

          <PrimaryButton className="w-full" onClick={handleSubmit}>
            {t("common.save")}
          </PrimaryButton>
        </div>
      </Modal>
    </div>
  );
}
