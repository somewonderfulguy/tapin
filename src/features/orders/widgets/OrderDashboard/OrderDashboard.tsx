import { useMemo, useState } from 'react';

import { useOrders } from '@/api';

import styles from './OrderDashboard.module.css';

const getVisiblePages = (currentPage: number, totalPages: number) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, '...', totalPages] as const;
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      '...',
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ] as const;
  }

  return [
    1,
    '...',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    '...',
    totalPages,
  ] as const;
};

export const OrderDashboard = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching } = useOrders(
    { page },
    {
      placeholderData: (previousData) => previousData,
    },
  );

  const totalPages = data
    ? Math.max(1, Math.ceil(data.total / data.pageSize))
    : 1;
  const visiblePages = useMemo(
    () => getVisiblePages(page, totalPages),
    [page, totalPages],
  );

  if (isLoading) {
    return <div className={styles.state}>Loading orders...</div>;
  }

  if (!data) {
    return <div className={styles.state}>No orders found.</div>;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.title}>Orders</h2>
        {isFetching ? <span className={styles.meta}>Updating...</span> : null}
      </div>
      <div className={styles.meta}>
        Showing page {data.page} of {totalPages} ({data.total} orders)
      </div>
      <div className={styles.list}>
        {data?.orders?.map((order) => (
          <article key={order.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div>
                <h3 className={styles.guestName}>{order.guestName}</h3>
                <p className={styles.orderId}>{order.id}</p>
              </div>
              <span className={styles.status}>{order.status}</span>
            </div>

            <div className={styles.items}>
              {order.items.map((item) => (
                <div
                  key={`${order.id}-${item.name}`}
                  className={styles.itemRow}
                >
                  <span>
                    {item.name} x{item.quantity}
                  </span>
                  <span>{item.price}</span>
                </div>
              ))}
            </div>

            <div className={styles.cardBottom}>
              <span>{new Date(order.createdAt).toLocaleString()}</span>
              <strong>{order.total}</strong>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.pagination}>
        {visiblePages.map((entry, index) => {
          if (entry === '...') {
            return (
              <span key={`ellipsis-${index}`} className={styles.ellipsis}>
                ...
              </span>
            );
          }

          return (
            <button
              key={entry}
              type="button"
              className={
                entry === page ? styles.pageButtonActive : styles.pageButton
              }
              onClick={() => setPage(entry)}
            >
              {entry}
            </button>
          );
        })}
      </div>
    </div>
  );
};
