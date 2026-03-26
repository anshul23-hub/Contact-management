import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://contact-management-blush-phi.vercel.app/';

const api = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to include the token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth services
export const loginUser = async (credentials) => {
  const { data } = await api.post('/auth/login', credentials);
  return data.data; // Return nested user obj
};

export const registerUser = async (userData) => {
  const { data } = await api.post('/auth/register', userData);
  return data.data;
};

export const getMe = async () => {
  const { data } = await api.get('/auth/me');
  return data.data;
};

// Contact services
export const getContactsList = async (page = 1, limit = 5, search = '') => {
  const { data } = await api.get(`/contacts?page=${page}&limit=${limit}&search=${search}`);
  return data;
};

export const addContact = async (contact) => {
  const { data } = await api.post('/contacts', contact);
  return data.data;
};

export const editContact = async (id, contact) => {
  const { data } = await api.put(`/contacts/${id}`, contact);
  return data.data;
};

export const deleteContactById = async (id) => {
  const { data } = await api.delete(`/contacts/${id}`);
  return data.data;
};

export default api;
