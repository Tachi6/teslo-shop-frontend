import { tesloApi } from '@/api/tesloApi';
import type { AuthResponse } from '../interfaces/auth.response';

export const checkAuthAction = async (): Promise<AuthResponse> => {
  const token = localStorage.getItem('token');

  if (!token) throw new Error('No token found');

  try {
    const { data } = await tesloApi.get<AuthResponse>(
      '/auth/check-status',
      // Esto funcionaria, pero necesito este token en varios sitios, por eso hago interceptores
      // {
      // headers: {
      //   Authorization: `Bearer ${token}`,
      // },
      //}
    );

    localStorage.setItem('token', data.token);

    return data;
  } catch (error) {
    console.log(error);

    localStorage.removeItem('token');

    throw new Error('Token expired or no valid');
  }
};
