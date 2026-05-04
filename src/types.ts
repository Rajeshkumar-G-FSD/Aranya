export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  thumbnail: string;
  badge?: string;
  ingredients?: string[];
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  tag: string;
}
