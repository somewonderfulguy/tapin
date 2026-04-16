import { usePageParam } from '@/hooks';
import { useOrders } from '@/api';

import styles from './OrdersPagination.module.css';

export const OrdersPagination = () => {
  const [page, setPage] = usePageParam();

  const { data, isLoading, isError } = useOrders(
    { page },
    {
      placeholderData: (previousData) => previousData,
      select: (data) => ({
        page: data.page,
        total: data.total,
        pageSize: data.pageSize,
      }),
    },
  );

  const totalPages = data
    ? Math.max(1, Math.ceil(data.total / data.pageSize))
    : 1;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  if (isLoading || !data || isError) {
    return null;
  }

  return (
    <div className={styles.pagination}>
      {pages.map((entry) => {
        return (
          <button
            key={entry}
            type="button"
            className={
              entry === page ? styles.pageButtonActive : styles.pageButton
            }
            onClick={() => void setPage(entry)}
          >
            {entry}
          </button>
        );
      })}

      <div className={styles.meta}>
        Showing page {data.page} of {totalPages} ({data.total} orders)
      </div>
    </div>
  );
};
