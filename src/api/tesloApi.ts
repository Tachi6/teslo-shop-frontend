import axios from 'axios';

const tesloApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Interceptores, interceptan cualquier peticion a la rerquest o a la response y la modifican
// El use es un middleware, una funcion que siempre se ejecuta en la request, en medio
tesloApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export { tesloApi };
