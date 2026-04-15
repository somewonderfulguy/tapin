export type OrderStatus =
  | 'pending'
  | 'preparing'
  | 'ready'
  | 'completed'
  | 'cancelled';

export type OrderItem = {
  name: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  guestName: string;
  items: OrderItem[];
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  total: number;
};

export type GetOrdersPayload = {
  status?: OrderStatus;
  page?: number;
};

export type GetOrdersResponse = {
  orders: Order[];
  total: number;
  page: number;
  pageSize: number;
};

export type PatchOrderStatusPayload = {
  status: OrderStatus;
};
