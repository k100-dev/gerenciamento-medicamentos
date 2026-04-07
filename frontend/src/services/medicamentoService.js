import axios from 'axios'

const API_URL = '/api/medicamentos'

export default {
  getAll() {
    return axios.get(API_URL)
  },
  getById(id) {
    return axios.get(`${API_URL}/${id}`)
  },
  create(medicamento) {
    return axios.post(API_URL, medicamento)
  },
  update(id, medicamento) {
    return axios.put(`${API_URL}/${id}`, medicamento)
  },
  delete(id) {
    return axios.delete(`${API_URL}/${id}`)
  }
}