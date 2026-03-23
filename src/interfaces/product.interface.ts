import type { User } from './user-interface';

export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  slug: string;
  stock: number;
  sizes: Size[];
  gender: Gender;
  tags: string[];
  images: string[];
  user: User;
}

export type Size = 'L' | 'M' | 'S' | 'XL' | 'XS' | 'XXL';

export const GENDER_TYPES = ['kid', 'men', 'women', 'unisex'] as const;

export type Gender = (typeof GENDER_TYPES)[number];
