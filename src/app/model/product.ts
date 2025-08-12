export interface Product {
  id: number;
  name: string;
  category?: string;
  price: number;
  stock?: number;
  description?: string;
}
// mock-users.ts
export const MOCK_USERS = [
  { id: 1, name: 'Alice Johnson', age: 25, role: 'Admin' },
  { id: 2, name: 'Bob Smith', age: 30, role: 'User' },
  { id: 3, name: 'Charlie Brown', age: 28, role: 'Moderator' },
  { id: 4, name: 'David Wilson', age: 22, role: 'User' },
  { id: 5, name: 'Eve Davis', age: 35, role: 'Admin' },
  { id: 6, name: 'Frank Miller', age: 40, role: 'Moderator' },
  { id: 7, name: 'Grace Lee', age: 27, role: 'User' },
  { id: 8, name: 'Henry White', age: 33, role: 'User' },
  { id: 9, name: 'Isabella Clark', age: 29, role: 'Admin' },
  { id: 10, name: 'Jack Lewis', age: 26, role: 'Moderator' }
];
