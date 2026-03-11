export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  course: string;
  status: 'ACTIVE' | 'PLACED' | 'DROPPED';
  createdAt: string;
}
