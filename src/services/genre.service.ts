import { customAxios } from "../utils/customAxios.ts";
import type { Genre } from "../types/Genre";

export const GenreService = {
  async create(data) {
    return customAxios.post(`/genres`, data)
  },
  async getAll() {
    const response = await customAxios.get<Genre[]>(`/genres`)
    return response.data
  },
  async getById(id: string) {
    const response = await customAxios.get<Genre>(`/genres/${id}`)
    return response.data
  },
  async delete(id: string) {
    return customAxios.delete(`/genres/${id}`)
  }
}