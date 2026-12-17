import api from "./api";

export const propertyService = {
  async getAll(filters = {}) {
    return api.get("/properties", filters);
  },

  async getFeatured(limit = 6) {
    return api.get("/properties", { featured: true, limit });
  },

  async getById(id) {
    if (!id) throw new Error("Property ID is required.");
    return api.get(`/properties/${id}`);
  },

  async getMyProperties(params = {}) {
    return api.get("/properties/my-listings", params);
  },

  async create(propertyData) {
    return api.post("/properties", propertyData);
  },

  async update(id, propertyData) {
    if (!id) throw new Error("Property ID is required.");
    return api.put(`/properties/${id}`, propertyData);
  },

  async remove(id) {
    if (!id) throw new Error("Property ID is required.");
    return api.delete(`/properties/${id}`);
  },

  // Admin moderation helpers
  async getPending(params = {}) {
    return api.get("/properties/pending", params);
  },

  async moderateStatus(id, status, reason = "") {
    return api.patch(`/properties/${id}/status`, { status, reason });
  },

  async toggleFeatured(id, featured) {
    return api.patch(`/properties/${id}/featured`, { featured });
  },
};

export default propertyService;