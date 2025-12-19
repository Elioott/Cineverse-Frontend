import { customAxios } from "../utils/customAxios.ts";

export const DirectorService = {
  async create(data) {
    return customAxios.post(`/directors`, data)
      .then((response) => response.data)
  },
  async getAll() {
    return customAxios.get(`/directors`)
      .then((response) => response.data)
  }
}