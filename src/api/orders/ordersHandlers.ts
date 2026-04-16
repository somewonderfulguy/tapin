import { http, HttpResponse } from 'msw';

import type { GetOrdersResponse, PatchOrderStatusPayload } from './ordersTypes';
import { ordersMock } from './ordersMock';
import { ordersUrls } from './ordersUrls';

const DELAY_MS = parseInt(import.meta.env.VITE_MSW_REQUEST_DELAY_MS || '0');
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const ordersHandlers = [
  http.get(ordersUrls.list, async ({ request }) => {
    await delay(DELAY_MS);

    const url = new URL(request.url);
    const pageSize = 5;
    const requestedPage = Number(url.searchParams.get('page')) || 1;
    const totalPages = Math.max(1, Math.ceil(ordersMock.length / pageSize));
    const page = Math.min(Math.max(requestedPage, 1), totalPages);
    const startIndex = (page - 1) * pageSize;
    const paginatedOrders = ordersMock.slice(startIndex, startIndex + pageSize);

    const response: GetOrdersResponse = {
      orders: paginatedOrders,
      total: ordersMock.length,
      page,
      pageSize,
    };

    return HttpResponse.json(response);
  }),
  http.patch(ordersUrls.detail(':id'), async ({ params, request }) => {
    await delay(DELAY_MS);

    const payload = (await request.json()) as PatchOrderStatusPayload;
    const orderIndex = ordersMock.findIndex((entry) => entry.id === params.id);

    if (orderIndex === -1) {
      return HttpResponse.json(
        { message: 'Order not found.' },
        { status: 404 },
      );
    }

    const order = ordersMock[orderIndex];

    ordersMock[orderIndex] = {
      ...order,
      status: payload.status,
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json(ordersMock[orderIndex]);
  }),
];
