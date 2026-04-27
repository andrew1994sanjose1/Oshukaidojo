export interface Instructor {
  id: string;
  name: string;
  rank: string;
  bio: string;
  image: string;
}

export interface Achievement {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  class: string;
  level: string;
  instructor: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  rank: string;
  status: 'Active' | 'Pending' | 'Inactive';
  joinedDate: string;
}

export type UserRole = 'public' | 'member' | 'instructor' | 'admin';
