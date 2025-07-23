import { createTRPCRouter } from '../init';
import { messagesRouter } from '@/modules/messages/server/procedures';

// This is example of how i can add modular related things, every module can have its own router (in some way)

export const appRouter = createTRPCRouter({
  messages: messagesRouter,
}); 
// export type definition of API
export type AppRouter = typeof appRouter;