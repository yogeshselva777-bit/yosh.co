
export type Category = 
  | 'Football Jerseys' 
  | 'T-Shirts' 
  | 'Caps' 
  | 'Belts' 
  | 'Watches' 
  | 'Bags' 
  | 'Chains & Rings';

export type Size = 'S' | 'M' | 'L' | 'XL' | 'One Size';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  sizes: Size[];
  image: string;
  description: string;
}

export interface CartItem extends Product {
  selectedSize: Size;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Paid' | 'Shipped';
  date: string;
  customer: {
    name: string;
    email: string;
    address: string;
  };
}
