import api from "./axios";

export const tableApi = {
  async getTables() {
    const response = await api.get("/admin/restaurant-tables");

    return response.data.data;
  },

  async createTable(data) {
    const response = await api.post("/admin/restaurant-tables", data);

    return response.data.data;
  },

  async updateTable(id, data) {
    const response = await api.put(`/admin/restaurant-tables/${id}`, data);

    return response.data.data;
  },

  async setStatus(id, status) {
    const response = await api.patch(`/admin/restaurant-tables/${id}/status`, {
      status,
    });

    return response.data.data;
  },

  async deleteTable(id) {
    const response = await api.delete(`/admin/restaurant-tables/${id}`);

    return response.data;
  },
};
