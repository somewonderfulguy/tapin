import {
  useQuery,
  type UseQueryOptions,
  type UseQueryResult,
} from '@tanstack/react-query';

import { getOrders } from './ordersClient';
import type { GetOrdersPayload, GetOrdersResponse } from './ordersTypes';

export const useOrders = <TData = GetOrdersResponse>(
  payload?: GetOrdersPayload,
  options?: Omit<
    UseQueryOptions<GetOrdersResponse, Error, TData>,
    'queryKey' | 'queryFn'
  >,
): UseQueryResult<TData, Error> => {
  return useQuery<GetOrdersResponse, Error, TData>({
    queryKey: ['orders', payload],
    queryFn: () => getOrders(payload),
    ...options,
  });
};
