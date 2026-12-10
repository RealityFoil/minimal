import { initFirebase } from '#lib/server/firebase.ts';
import type { ServerInit } from '@sveltejs/kit/hooks';
import { handleServerRequest } from '@rf/node.firebase/appInit.ts';
import { handleServerError } from '@rf/node.firebase/serverErrors.ts';

export const init: ServerInit = async () => {
  // __registerGlobalInspect();
  await initFirebase();
};

// eslint-disable-next-line @typescript-eslint/naming-convention
export const handle = handleServerRequest({
  debug: true,
});

// An unexpected error is logged, and one of Google's refusals with whose credentials were refused
// and who can put it right.
// eslint-disable-next-line @typescript-eslint/naming-convention
export const handleError = handleServerError;
