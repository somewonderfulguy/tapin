import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NuqsAdapter } from 'nuqs/adapters/react';
import type { ReactNode } from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 0,
    },
  },
});

export const Providers = ({ children }: { children: ReactNode }) => (
  <NuqsAdapter>
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  </NuqsAdapter>
);
