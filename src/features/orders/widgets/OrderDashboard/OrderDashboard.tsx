import { useOrders } from '@/api';
import { Skeleton } from '@/components';
import { usePageParam } from '@/hooks';

import { OrderCard, OrdersPagination } from './components';
import styles from './OrderDashboard.module.css';

const OrderDashboardSkeleton = () => (
  <div className={styles.wrapper}>
    <div className={styles.header}>
      <h2 className={styles.title}>Orders</h2>
    </div>
    <div className={styles.list}>
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton
          key={index}
          style={{ width: 300, height: 200, borderRadius: 12 }}
        />
      ))}
    </div>
  </div>
);

export const OrderDashboard = () => {
  const [page] = usePageParam();
  const { data, isLoading, isError } = useOrders(
    { page },
    {
      placeholderData: (previousData) => previousData,
    },
  );

  if (isLoading) {
    return <OrderDashboardSkeleton />;
  }

  if (isError) {
    return <div className={styles.state}>Failed to load orders.</div>;
  }

  if (data.orders.length === 0) {
    return <div className={styles.state}>No orders found.</div>;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.title}>Orders</h2>
      </div>

      <div className={styles.list}>
        {data.orders.map((order) => (
          <OrderCard
            key={order.id}
            createdAt={order.createdAt}
            id={order.id}
            guestName={order.guestName}
            items={order.items}
            status={order.status}
            total={order.total}
          />
        ))}
      </div>
      <OrdersPagination />
    </div>
  );
};
