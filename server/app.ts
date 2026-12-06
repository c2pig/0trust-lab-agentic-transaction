import type { Hono } from 'hono';
import {
  createBaseLabApp,
  type BaseCloudRunEnv,
  type KVNamespace
} from '@c2pig/lab-runtime';
import type { AgenticTransactionEnv } from './routes/_shared';
import { onRequestPost as approvePost } from './routes/approve';
import { onRequestPost as exchangePost } from './routes/exchange';
import { onRequestPost as executePost } from './routes/execute';
import {
  onRequestGet as stateGet,
  onRequestPost as statePost
} from './routes/state';

export { verifyRouterSecret } from '@c2pig/lab-runtime';

export interface CloudRunEnv extends AgenticTransactionEnv, BaseCloudRunEnv {}

export function createCloudRunApp(options?: {
  env?: CloudRunEnv;
  kv?: KVNamespace;
}): Hono {
  return createBaseLabApp<CloudRunEnv>({
    labSlug: 'agentic-transaction',
    env: options?.env,
    kv: options?.kv,
    extraEnv: {
      SN_AGENT_CALLBACK_TOKEN: process.env.SN_AGENT_CALLBACK_TOKEN
    },
    registerRoutes: (app, wrap) => {
      app.get('/api/agentic-transaction/state', wrap(stateGet));
      app.post('/api/agentic-transaction/state', wrap(statePost));
      app.post('/api/agentic-transaction/exchange', wrap(exchangePost));
      app.post('/api/agentic-transaction/execute', wrap(executePost));
      app.post('/api/agentic-transaction/approve', wrap(approvePost));
    }
  });
}
