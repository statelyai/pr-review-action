// xstate-version: 6
import { createMachine } from 'xstate';

export const reviewMachine = createMachine({
  id: 'reviewSmoke',
  initial: 'draft',
  states: {
    draft: { on: { SUBMIT: { target: 'submitted' } } },
    submitted: { type: 'final' },
  },
});
