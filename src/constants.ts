import { Achievement, Instructor, Member, Product, ScheduleItem } from './types';

export const INSTRUCTORS: Instructor[] = [
  {
    id: '1',
    name: 'Sensei Hiroki Sato',
    rank: '7th Dan Black Belt',
    bio: 'With over 30 years of experience, Sensei Sato specializes in traditional Kata and Kumite.',
    image: 'https://images.unsplash.com/photo-1552072805-2a9039d00e57?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '2',
    name: 'Sensei Elena Rodriguez',
    rank: '5th Dan Black Belt',
    bio: 'Former national champion, Sensei Elena leads our youth and competitive programs.',
    image: 'https://images.unsplash.com/photo-1549474843-ed830045ce80?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '3',
    name: 'Senpai Marcus Chen',
    rank: '3rd Dan Black Belt',
    bio: 'Specialist in functional fitness and traditional weapon training (Kobudo).',
    image: 'https://images.unsplash.com/photo-1509564323148-f54bc913a948?auto=format&fit=crop&q=80&w=400',
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: '1',
    title: 'National Cup 2023',
    date: 'Nov 2023',
    description: 'Our dojo won 12 gold medals in the regional championships.',
    image: 'https://images.unsplash.com/photo-1509346330561-1227092120e0?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: '2',
    title: 'Masters Seminar',
    date: 'Jan 2024',
    description: 'Hosted the international masters seminar with 50 guest senseis.',
    image: 'https://images.unsplash.com/photo-1495555687398-3f50d6e79e1e?auto=format&fit=crop&q=80&w=600',
  }
];

export const WEEKLY_SCHEDULE: ScheduleItem[] = [
  { id: '1', time: '09:00 AM', class: 'Beginner Kata', level: 'White-Yellow', instructor: 'Senpai Chen' },
  { id: '2', time: '11:00 AM', class: 'Advanced Kumite', level: 'Brown-Black', instructor: 'Sensei Sato' },
  { id: '3', time: '04:00 PM', class: 'Kids Karate', level: 'All Levels', instructor: 'Sensei Rodriguez' },
  { id: '4', time: '06:00 PM', class: 'Adult Traditional', level: 'All Levels', instructor: 'Sensei Sato' },
];

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Professional Gi', price: 85, category: 'Uniforms', image: 'https://images.unsplash.com/photo-1549474843-ed830045ce80?auto=format&fit=crop&q=80&w=300' },
  { id: '2', name: 'Boxing Gloves', price: 45, category: 'Sparring', image: 'https://images.unsplash.com/photo-1552072805-2a9039d00e57?auto=format&fit=crop&q=80&w=300' },
  { id: '3', name: 'Training Pads', price: 30, category: 'Equipment', image: 'https://images.unsplash.com/photo-1509564323148-f54bc913a948?auto=format&fit=crop&q=80&w=300' },
];

export const INITIAL_MEMBERS: Member[] = [
  { id: '101', name: 'Alex Johnson', email: 'alex@example.com', rank: 'Green Belt', status: 'Active', joinedDate: '2023-01-15' },
  { id: '102', name: 'Sarah Miller', email: 'sarah@example.com', rank: 'Yellow Belt', status: 'Active', joinedDate: '2023-05-20' },
  { id: '103', name: 'John Doe', email: 'john@example.com', rank: 'White Belt', status: 'Pending', joinedDate: '2024-02-10' },
];
