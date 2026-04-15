export const ordersUrls = {
  list: '/api/orders',
  detail: (orderId: string) => `/api/orders/${orderId}`,
};
