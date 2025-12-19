import { customAxios } from "../utils/customAxios.ts";
import type { Actor } from "../types/Actor";

export const ActorService = {
  async create(data) {
    return customAxios.post(`/actors`, data)
  },
  async getAll() {
    const response = await customAxios.get<Actor[]>(`/actors`)
    return response.data
  },
  async getById(id: string) {
    const response = await customAxios.get<Actor>(`/actors/${id}`)
    return response.data
  },
  async delete(id: string) {
    return customAxios.delete(`/actors/${id}`)
  }
}