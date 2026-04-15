import { request } from '@/utils/request';

import type {
  GetOrdersPayload,
  GetOrdersResponse,
  Order,
  PatchOrderStatusPayload,
} from './ordersTypes';
import { ordersUrls } from './ordersUrls';

const buildOrdersListUrl = (payload?: GetOrdersPayload) => {
  if (!payload) {
    return ordersUrls.list;
  }

  const params = new URLSearchParams();

  if (payload.status) {
    params.set('status', payload.status);
  }

  if (payload.page !== undefined) {
    params.set('page', String(payload.page));
  }

  const query = params.toString();

  return query ? `${ordersUrls.list}?${query}` : ordersUrls.list;
};

export const getOrders = (payload?: GetOrdersPayload) => {
  return request<GetOrdersResponse>(buildOrdersListUrl(payload));
};

export const updateOrderStatus = (
  orderId: string,
  payload: PatchOrderStatusPayload,
) => {
  return request<Order>(ordersUrls.detail(orderId), {
    method: 'PATCH',
    body: payload,
  });
};
