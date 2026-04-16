import { setupWorker } from 'msw/browser';

import { handlers } from './handlers';

// Setup MSW worker for browser and Storybook (not added yet)
export const worker = setupWorker(...handlers);
