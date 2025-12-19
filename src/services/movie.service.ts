import { customAxios } from "../utils/customAxios.ts";
import type { Movie } from "../types/Movie";

export const MovieService = {
  async create(data) {
    return customAxios.post(`/movies`, data)
  },
  async getAll() {
    const response = await customAxios.get<Movie[]>(`/movies`)
    return response.data
  },
  async getById(id: string) {
    const response = await customAxios.get<Movie>(`/movies/${id}`)
    return response.data
  },
  async delete(id: string) {
    return customAxios.delete(`/movies/${id}`)
  }
}