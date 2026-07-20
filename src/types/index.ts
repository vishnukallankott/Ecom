export interface ProductColor {
  color_name: string;
  hex_value: string;
}

export interface Product {
  id: number;
  brand_id: number;
  brand_name: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  stock: number;
  rating: number;
  is_new_arrival: boolean;
  items_left: number | null;
  sizes: string[];
  colors: ProductColor[];
}

export interface BrandData {
  id: number;
  name: string;
  logo_url?: string;
  product_count: number;
}

export interface CartItem {
  product: {
    id: number;
    brand_id: number;
    brand_name: string;
    name: string;
    price: number;
    image_url: string;
  };
  quantity: number;
  size: string;
  color: ProductColor;
}

export interface UserSession {
  id: number;
  mobile: string;
}

export interface AppSettings {
  site_name: string;
  announcement_bar: string;
  free_shipping_threshold: string;
  support_phone: string;
  logo_url?: string;
  hero_title?: string;
  hero_subtitle?: string;
  hero_image_url?: string;
}

