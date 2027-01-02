// The worker's entry: it listens at once and hands each message to workerHandler.ts (see workerEntry.ts for why).
import { answerWith } from '../tools/workerEntry';

answerWith(self, () => import('./workerHandler'));
