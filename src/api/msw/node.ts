import { setupServer } from 'msw/node';

import { handlers } from './handlers';

// Setup MSW server for Node.js (for tests, tests not set up yet)
export const server = setupServer(...handlers);
