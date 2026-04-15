import { http, HttpResponse } from 'msw';

import type { GetOrdersResponse } from './ordersTypes';
import { ordersMock } from './ordersMock';
import { ordersUrls } from './ordersUrls';

export const ordersHandlers = [
  http.get(ordersUrls.list, ({ request }) => {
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
  http.patch(ordersUrls.detail(':id'), ({ params }) => {
    const order =
      ordersMock.find((entry) => entry.id === params.id) ?? ordersMock[0];

    return HttpResponse.json(order);
  }),
];
