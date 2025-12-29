
export type Language = 'ar' | 'en';

export enum Category {
  BURGERS = 'مدفعية ثقيلة',
  SIDES = 'أسلحة جانبية',
  DRINKS = 'ذخيرة سائلة',
  DESSERTS = 'الضربة القاضية',
  OFFERS = 'عروض القوات الخاصة'
}

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface Ingredient {
  id: string;
  name: LocalizedString;
  isCore: boolean;
  pricePerExtra?: number;
}

export interface MenuItem {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  ingredients?: Ingredient[]; 
  price: number;
  category: Category;
  image: string;
  spicyLevel?: number;
  calories?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  removedIngredients?: string[];
  addedIngredients?: Record<string, number>;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  timestamp: Date;
  address: string;
  status: 'PREPARING' | 'IN_TRANSIT' | 'DELIVERED';
}

export interface OrderState {
  items: CartItem[];
  total: number;
  status: 'idle' | 'ordering' | 'completed';
  lastOrderId?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
