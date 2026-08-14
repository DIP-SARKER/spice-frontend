import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import toast from "react-hot-toast";

import { menuApi } from "../../api/menuItemApi";
import { categoryApi } from "../../api/categoryApi";
import { useTranslation } from "../../i18n/LanguageContext";
import { formatCurrency } from "../../utils/format";
import { Loader, PrimaryButton, Badge } from "../../components/common/Ui";
import Modal from "../../components/common/Modal";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category_id: "",
  image: "",
  is_available: true,
};

export default function MenuItems() {
  const { t } = useTranslation();

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);

  const load = useCallback(async () => {
    try {
      setLoading(true);

      const [itemsData, categoriesData] = await Promise.all([
        menuApi.getMenuItems(),
        categoryApi.getCategories(),
      ]);

      setItems(itemsData ?? []);
      setCategories(categoriesData ?? []);
    } catch (error) {
      console.error("Failed to load menu items:", error);

      toast.error(
        error.response?.data?.message || "Failed to load menu items.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function openCreate() {
    setEditingId(null);

    setForm({
      ...emptyForm,
      category_id: categories[0]?.id ? String(categories[0].id) : "",
    });

    setModalOpen(true);
  }

  function openEdit(item) {
    setEditingId(item.id);

    setForm({
      name: item.name ?? "",
      description: item.description ?? "",
      price: item.price != null ? String(item.price) : "",
      category_id: item.category?.id ? String(item.category.id) : "",
      image: item.image ?? "",
      is_available: Boolean(item.is_available),
    });

    setModalOpen(true);
  }

  function closeModal() {
    if (saving) return;

    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim()) {
      toast.error("Please enter a menu item name.");
      return;
    }

    if (
      form.price === "" ||
      Number.isNaN(Number(form.price)) ||
      Number(form.price) < 0
    ) {
      toast.error("Please enter a valid price.");
      return;
    }

    if (!form.category_id) {
      toast.error("Please select a category.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category_id: Number(form.category_id),
      image: form.image.trim() || null,
      is_available: form.is_available,
    };

    try {
      setSaving(true);

      if (editingId) {
        await menuApi.updateItem(editingId, payload);

        toast.success("Menu item updated successfully.");
      } else {
        await menuApi.createItem(payload);

        toast.success("Menu item created successfully.");
      }

      closeModal();
      await load();
    } catch (error) {
      console.error("Failed to save menu item:", error);

      const validationErrors = error.response?.data?.errors;

      if (validationErrors) {
        const firstError = Object.values(validationErrors).flat().find(Boolean);

        toast.error(firstError || "Validation failed.");
      } else {
        toast.error(
          error.response?.data?.message || "Failed to save menu item.",
        );
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this menu item?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await menuApi.deleteItem(id);

      setItems((current) => current.filter((item) => item.id !== id));

      toast.success("Menu item deleted successfully.");
    } catch (error) {
      console.error("Failed to delete menu item:", error);

      toast.error(
        error.response?.data?.message || "Failed to delete menu item.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  async function toggleAvailability(item) {
    try {
      setTogglingId(item.id);

      const updatedItem = await menuApi.setStatus(item.id, !item.is_available);

      setItems((current) =>
        current.map((currentItem) =>
          currentItem.id === item.id ? updatedItem : currentItem,
        ),
      );

      toast.success(
        updatedItem.is_available
          ? "Item is now available."
          : "Item is now unavailable.",
      );
    } catch (error) {
      console.error("Failed to update availability:", error);

      toast.error(
        error.response?.data?.message || "Failed to update availability.",
      );
    } finally {
      setTogglingId(null);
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
          {t("nav.menuItems")}
        </h1>

        <PrimaryButton onClick={openCreate}>
          <Plus size={16} />
          {t("admin.addMenuItem")}
        </PrimaryButton>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-paper shadow-card">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-ink/10 bg-paper-dim/60 text-left text-xs uppercase tracking-wide text-slate-400">
              <th className="px-4 py-3 font-semibold">{t("admin.name")}</th>

              <th className="px-4 py-3 font-semibold">{t("admin.category")}</th>

              <th className="px-4 py-3 font-semibold">{t("admin.price")}</th>

              <th className="px-4 py-3 font-semibold">
                {t("admin.availability")}
              </th>

              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center text-slate-400"
                >
                  No menu items found.
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const isDeleting = deletingId === item.id;

                const isToggling = togglingId === item.id;

                return (
                  <tr
                    key={item.id}
                    className="border-b border-ink/5 last:border-0 hover:bg-paper-dim/30"
                  >
                    {/* Name */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image || DEFAULT_IMAGE}
                          alt={item.name || "Menu item"}
                          className="h-10 w-10 rounded-lg object-cover"
                          onError={(e) => {
                            e.currentTarget.src = DEFAULT_IMAGE;
                          }}
                        />

                        <div>
                          <span className="font-medium text-ink">
                            {item.name}
                          </span>

                          {item.description && (
                            <p className="mt-0.5 max-w-xs truncate text-xs text-slate-400">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3 text-slate-500">
                      {item.category?.name ?? "N/A"}
                    </td>

                    {/* Price */}
                    <td className="px-4 py-3 font-mono">
                      {formatCurrency(item.price)}
                    </td>

                    {/* Availability */}
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleAvailability(item)}
                        disabled={isToggling || isDeleting}
                        className="disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Badge tone={item.is_available ? "basil" : "chili"}>
                          {isToggling
                            ? "Updating..."
                            : item.is_available
                              ? t("admin.available")
                              : t("admin.unavailable")}
                        </Badge>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          disabled={isDeleting || isToggling}
                          className="text-slate-400 hover:text-ink disabled:opacity-50"
                          aria-label="Edit menu item"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          disabled={isDeleting || isToggling}
                          className="text-slate-400 hover:text-chili-500 disabled:opacity-50"
                          aria-label="Delete menu item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editingId ? t("common.edit") : t("admin.addMenuItem")}
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Name */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              {t("admin.name")}
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500 focus:outline-none"
              autoFocus
              disabled={saving}
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={2}
              className="w-full resize-none rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500 focus:outline-none"
              disabled={saving}
            />
          </div>

          {/* Price / Category */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500">
                {t("admin.price")}
              </label>

              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500 focus:outline-none"
                disabled={saving}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500">
                {t("admin.category")}
              </label>

              <select
                name="category_id"
                value={form.category_id}
                onChange={handleChange}
                className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500 focus:outline-none"
                disabled={saving || categories.length === 0}
              >
                <option value="">Select category</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Image */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              Image URL
            </label>

            <input
              name="image"
              type="url"
              value={form.image}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm focus:border-mango-500 focus:outline-none"
              disabled={saving}
            />
          </div>

          {/* Availability */}
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={form.is_available}
              onChange={(e) =>
                setForm((current) => ({
                  ...current,
                  is_available: e.target.checked,
                }))
              }
              disabled={saving}
            />
            Available
          </label>

          {/* Submit */}
          <PrimaryButton
            type="submit"
            className="w-full"
            disabled={saving || categories.length === 0}
          >
            {saving ? "Saving..." : t("common.save")}
          </PrimaryButton>
        </form>
      </Modal>
    </div>
  );
}
