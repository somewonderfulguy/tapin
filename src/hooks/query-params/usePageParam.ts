import { useQueryState, parseAsInteger } from 'nuqs';

export const usePageParam = () => {
  return useQueryState('page', parseAsInteger.withDefault(1));
};
