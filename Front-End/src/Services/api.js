
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://dactos-java-api-fxb8hfb6fddmfhd6.southafricanorth-01.azurewebsites.net',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Adiciona o JWT automaticamente nas requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export default api
