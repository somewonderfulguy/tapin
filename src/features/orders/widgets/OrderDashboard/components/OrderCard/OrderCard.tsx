import { useUpdateOrderStatus, type OrderItem, type OrderStatus } from '@/api';
import { formatCurrency, formatRelativeTime } from '@/utils';

import styles from './OrderCard.module.css';

const nextStatusByCurrentStatus: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'preparing',
  preparing: 'ready',
  ready: 'completed',
};

const nextStatusLabelByCurrentStatus: Partial<Record<OrderStatus, string>> = {
  pending: 'Start preparing',
  preparing: 'Mark ready',
  ready: 'Complete order',
};

type OrderCardProps = {
  id: string;
  guestName: string;
  items: OrderItem[];
  status: OrderStatus;
  createdAt: string;
  total: number;
};

export const OrderCard = ({
  guestName,
  id,
  items,
  status,
  createdAt,
  total,
}: OrderCardProps) => {
  const { mutate: updateOrderStatus, isPending } = useUpdateOrderStatus();
  const nextStatus = nextStatusByCurrentStatus[status];
  const nextStatusLabel = nextStatusLabelByCurrentStatus[status];

  const handleAdvanceStatus = () => {
    if (!nextStatus) {
      return;
    }

    updateOrderStatus({
      orderId: id,
      status: nextStatus,
    });
  };

  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <div>
          <h3 className={styles.guestName}>{guestName}</h3>
          <p className={styles.orderId}>{id}</p>
        </div>
        <span className={styles.status}>{status}</span>
      </div>

      <div className={styles.items}>
        {items.map((item) => (
          <div key={`${id}-${item.name}`} className={styles.itemRow}>
            <span>
              {item.name} x{item.quantity}
            </span>
            <span>{item.price}</span>
          </div>
        ))}
      </div>

      <div className={styles.cardBottom}>
        <span>{formatRelativeTime(createdAt)}</span>
        <strong>{formatCurrency(total)}</strong>
      </div>

      {nextStatus && nextStatusLabel ? (
        <button
          className={styles.action}
          disabled={isPending}
          onClick={handleAdvanceStatus}
          type="button"
        >
          {isPending ? 'Updating...' : nextStatusLabel}
        </button>
      ) : null}
    </article>
  );
};
