import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import { categoryApi } from "../../api/categoryApi";
import { useTranslation } from "../../i18n/LanguageContext";
import { Loader, PrimaryButton } from "../../components/common/Ui";
import Modal from "../../components/common/Modal";

export default function Categories() {
  const { t } = useTranslation();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  async function loadCategories() {
    try {
      setLoading(true);

      const data = await categoryApi.getCategories();

      setCategories(data);
    } catch (error) {
      console.error("Failed to load categories:", error);

      toast.error(
        error.response?.data?.message || "Failed to load categories.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function handleAdd() {
    if (!name.trim()) {
      toast.error("Category name is required.");
      return;
    }

    try {
      setSaving(true);

      await categoryApi.createCategory({
        name: name.trim(),
        description: description.trim() || null,
        is_active: true,
        sort_order: 0,
      });

      toast.success(t("common.saved"));

      setName("");
      setDescription("");
      setModalOpen(false);

      await loadCategories();
    } catch (error) {
      console.error("Failed to create category:", error);

      const errors = error.response?.data?.errors;

      if (errors?.name?.length) {
        toast.error(errors.name[0]);
      } else {
        toast.error(
          error.response?.data?.message || "Failed to create category.",
        );
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await categoryApi.deleteCategory(id);

      toast.success("Category deleted successfully.");

      await loadCategories();
    } catch (error) {
      console.error("Failed to delete category:", error);

      toast.error(
        error.response?.data?.message || "Failed to delete category.",
      );
    }
  }

  if (loading) {
    return <Loader label={t("common.loading")} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-ink">
            {t("nav.categories")}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your restaurant food categories.
          </p>
        </div>

        <PrimaryButton onClick={() => setModalOpen(true)}>
          + {t("admin.addCategory")}
        </PrimaryButton>
      </div>

      {/* Categories */}
      {categories.length === 0 ? (
        <div className="rounded-2xl border border-ink/10 bg-paper p-10 text-center shadow-card">
          <h3 className="font-semibold text-ink">No categories found</h3>

          <p className="mt-1 text-sm text-slate-500">
            Create your first category to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between rounded-2xl border border-ink/10 bg-paper p-4 shadow-card"
            >
              <div className="flex min-w-0 items-center gap-3">
                {/* Category image */}
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mango-50 text-sm font-semibold text-mango-600">
                    {cat.name.charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">{cat.name}</p>

                  {cat.description && (
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {cat.description}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleDelete(cat.id)}
                className="ml-3 shrink-0 text-slate-400 transition hover:text-chili-500"
                aria-label={`Delete ${cat.name}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add Category Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          if (!saving) {
            setModalOpen(false);
          }
        }}
        title={t("admin.addCategory")}
      >
        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              {t("admin.name")}
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Pizza"
              className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm outline-none focus:border-mango-500"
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
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe this category..."
              rows={3}
              className="w-full resize-none rounded-xl border border-ink/15 px-3 py-2.5 text-sm outline-none focus:border-mango-500"
              disabled={saving}
            />
          </div>

          {/* Save */}
          <PrimaryButton
            className="w-full"
            onClick={handleAdd}
            disabled={saving}
          >
            {saving ? "Saving..." : t("common.save")}
          </PrimaryButton>
        </div>
      </Modal>
    </div>
  );
}
