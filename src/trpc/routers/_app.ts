import { messagesRouter } from '@/modules/messages/server/procedures';
import { projectsRouter } from '@/modules/projects/server/procedures';

import { createTRPCRouter } from '../init';

// This is example of how i can add modular related things, every module can have its own router (in some way)

export const appRouter = createTRPCRouter({
  messages: messagesRouter,
  projects: projectsRouter,
}); 
// export type definition of API
export type AppRouter = typeof appRouter;