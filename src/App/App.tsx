import { OrderDashboard } from '@/features/orders';

import { Providers } from './Providers';

export const App = () => {
  return (
    <Providers>
      <OrderDashboard />
    </Providers>
  );
};
