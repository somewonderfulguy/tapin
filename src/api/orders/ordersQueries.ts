import {
  useQuery,
  type UseQueryOptions,
  type UseQueryResult,
  useMutation,
  useQueryClient,
  type QueryKey,
} from '@tanstack/react-query';

import { getOrders, updateOrderStatus } from './ordersClient';
import type {
  GetOrdersPayload,
  GetOrdersResponse,
  OrderStatus,
} from './ordersTypes';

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

type UpdateOrderStatusVariables = {
  orderId: string;
  status: OrderStatus;
};

type OrdersSnapshot = [QueryKey, GetOrdersResponse | undefined][];

const updateOrdersResponse = (
  response: GetOrdersResponse | undefined,
  variables: UpdateOrderStatusVariables,
) => {
  if (!response) {
    return response;
  }

  const updatedAt = new Date().toISOString();

  return {
    ...response,
    orders: response.orders.map((order) =>
      order.id === variables.orderId
        ? {
            ...order,
            status: variables.status,
            updatedAt,
          }
        : order,
    ),
  };
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, status }: UpdateOrderStatusVariables) =>
      updateOrderStatus(orderId, { status }),
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ['orders'] });

      const previousOrders: OrdersSnapshot =
        queryClient.getQueriesData<GetOrdersResponse>({
          queryKey: ['orders'],
        });

      previousOrders.forEach(([queryKey, data]) => {
        queryClient.setQueryData<GetOrdersResponse>(
          queryKey,
          updateOrdersResponse(data, variables),
        );
      });

      return { previousOrders };
    },
    onError: (_error, _variables, context) => {
      context?.previousOrders.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};

// example from other project
// export const useMutatePlayQueue = (
//   options?: UseMutationOptions<unknown, Error, string[]>,
// ) => {
//   const queryClient = useQueryClient();
//   const { musicService } = useServices();
//   return useMutation({
//     mutationFn: async (songIds: string[]) => {
//       const response = await musicService.addSongsToPlayQueue(songIds);
//       void queryClient.invalidateQueries({
//         queryKey: musicKeys.playQueueSongs(),
//       });
//       return response;
//     },
//     ...options,
//   });
// };
