import api, { postModelData } from '../../services/api';
import type { Student } from './Student.model';

export const studentService = {
  getAll: async (): Promise<Student[]> => {
    const res = await api.get('/students');
    return res.data;
  },

  getById: async (id: number): Promise<Student> => {
    const res = await api.get(`/students/${id}`);
    return res.data;
  },

  create: async (data: Partial<Student>) => {
    return postModelData('students', data);
  },

  update: async (id: number, data: Partial<Student>) => {
    return api.put(`/students/${id}`, data);
  },

  delete: async (id: number) => {
    return api.delete(`/students/${id}`);
  }
};
