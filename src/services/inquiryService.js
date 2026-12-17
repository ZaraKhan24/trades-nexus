import api from "./api";

export const inquiryService = {
  async create(inquiryData) {
    return api.post("/inquiries", inquiryData);
  },

  async getMyInquiries(params = {}) {
    return api.get("/inquiries/my", params);
  },

  async getSellerInquiries(params = {}) {
    return api.get("/inquiries/seller", params);
  },

  async getAll(params = {}) {
    return api.get("/inquiries", params);
  },

  async updateStatus(id, status, note = "") {
    if (!id) throw new Error("Inquiry ID is required.");
    return api.patch(`/inquiries/${id}/status`, { status, note });
  },

  async remove(id) {
    if (!id) throw new Error("Inquiry ID is required.");
    return api.delete(`/inquiries/${id}`);
  },
};

export default inquiryService;