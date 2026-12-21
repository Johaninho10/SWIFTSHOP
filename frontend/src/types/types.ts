export type Status =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPING"
  | "DELIVERED"
  | "CANCELLED"

export interface Image {
  url: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  rate: number;
  reviews: number;
  saved: boolean;
  images: Image[];
}

export interface OrderItem {
  color: string;
  createdAt: string;
  id: string;
  orderId: string;
  productId?: string;
  product: Partial<Product> & {
    images: Image[];
    price: number;
  };
  quantity: number;
  updatedAt: string;
}

export interface Payment {
  amount: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: Status;
  updatedAt: string;
  userId: string;
  payment: Payment | null;
  orderItems: OrderItem[];
}
