export interface Product {
  id?: number;
  ProductSku: string;
  ProductName: string;
  ProductPrice: number;
  ProductShortName: string;
  ProductDescription: string;
  CreatedDate: string;
  DeliveryTimeSpan: string;
  CategoryId: number;
  ProductImageUrl: string;
  UserId: number;
}

export interface User {
  id?: number;
  name: string;
  email: string;
  address: string;
  roll: string;
  image: string;
}

export interface Order {
  id?: number;
  product: string;
  userId: number;        // who ordered
  productId: number;     // which product was ordered
  quantity: number;
  totalPrice: number;
  orderDate: string;
  status: string;        // Pending | Processing | Shipped | Delivered | Cancelled
}

