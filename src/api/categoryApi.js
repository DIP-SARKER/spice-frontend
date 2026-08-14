import api from "./axios";

export const categoryApi = {
  async getCategories() {
    const response = await api.get("/admin/categories");

    return response.data.data;
  },

  async createCategory(data) {
    const response = await api.post("/admin/categories", data);

    return response.data.data;
  },

  async updateCategory(id, data) {
    const response = await api.put(`/admin/categories/${id}`, data);

    return response.data.data;
  },

  async deleteCategory(id) {
    return api.delete(`/admin/categories/${id}`);
  },
};
