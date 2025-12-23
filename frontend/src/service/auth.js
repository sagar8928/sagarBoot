import api from './api.js';

export const registerUser = async (payload) => {
  const { data } = await api.post('api/auth/register', payload);
  return data;
};

export const loginUser = async (payload) => {
  const { data } = await api.post('api/auth/login', payload);

  if (!data?.token) {
    throw new Error('token is missing ');
  }
  localStorage.setItem('token', data.token);
  return data;
};
