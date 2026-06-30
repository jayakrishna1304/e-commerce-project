export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  rating: number;
  image: string;
  description: string;
  category: string;
  brand: string;
  discount: number;
  inStock: boolean;
  isFeatured: boolean;
  isTrending: boolean;
}