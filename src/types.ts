export type CategoryType = 'all' | 'single-dish' | 'side-dish' | 'moo-krata' | 'recommended' | 'beverage';

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryType;
  price: number;
  description: string;
  image: string;
  isRecommended?: boolean;
  spiceLevel?: 0 | 1 | 2 | 3; // 0 = non-spicy, 1 = mild, 2 = medium, 3 = hot
  popular?: boolean;
  tags?: string[];
}

export interface CartItemOption {
  spiceLevel?: string;
  addEgg?: boolean;
  notes?: string;
}

export interface CartItem {
  id: string; // unique cart entry id
  menuItem: MenuItem;
  quantity: number;
  options: CartItemOption;
  itemTotalPrice: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  dishName?: string;
  avatar?: string;
}

export interface TableReservation {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
  type: 'dine-in' | 'catering' | 'box-set';
  boxQuantity?: number;
}
