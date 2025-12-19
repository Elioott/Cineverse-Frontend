import axios from "axios"

export const customAxios = axios.create({
  baseURL: 'http://localhost:5001',
  withCredentials: true
})

customAxios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && ! originalRequest._retry) {
      originalRequest._retry = true;

      try {
        await customAxios.post('/auth/refresh')

        return customAxios(originalRequest)
      } catch (refreshError) {
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error);
  }
)