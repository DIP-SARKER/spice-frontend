import api from "./axios";

export const menuApi = {
  async getMenuItems() {
    const response = await api.get("/admin/menu-items");

    return response.data.data;
  },

  async createItem(data) {
    const response = await api.post("/admin/menu-items", data);

    return response.data.data;
  },

  async updateItem(id, data) {
    const response = await api.put(`/admin/menu-items/${id}`, data);

    return response.data.data;
  },

  async setStatus(id, isAvailable) {
    const response = await api.patch(`/admin/menu-items/${id}/status`, {
      is_available: isAvailable,
    });

    return response.data.data;
  },

  async deleteItem(id) {
    const response = await api.delete(`/admin/menu-items/${id}`);

    return response.data;
  },
};
