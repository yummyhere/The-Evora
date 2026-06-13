export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[]; // At least two images: primary and hovering detail
  sizes: string[];
  colors: { name: string; hex: string }[];
  description: string;
  details: string[]; // Material composition, etc.
  care: string[]; // Care instructions
  tag?: string; // e.g. "Limited Edition", "Editors' Choice", "New in"
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  shippingAddress: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    zipCode: string;
  };
  cardInfo: {
    number: string;
    holder: string;
  };
  status: 'Crafting Shipment' | 'Curated Packaging' | 'Dispatched' | 'Arrived';
}

export interface Collections {
  id: string;
  name: string;
  tagline: string;
  image: string;
  description: string;
}
