import PackageConfig from '#pkg' with { type: 'json' };
import { isString, recordEntries, recordFromEntries } from '@rf/common/identity.ts';
import { initializeAdmin } from '@rf/node.firebase/init.ts';
import { Firebase, ServiceAccount } from '../common/public.ts';

// The admin SDK as the app's service account, found by discovery: on Cloud Run the service runs
// as it (config.service_account in package.json), and in a checkout the server impersonates it
// through the developer's own sign-in, by a credentials file of this app's that initializeAdmin
// writes at each start (@rf/node.firebase/localCredentials.ts; the package's auth:perm lets a
// developer act as the account, once). The server's first lines say whose credentials it has.
// `admin` and `app` are for the messages a refusal gets: who administers the project, and whose
// scripts to run.
export async function initFirebase() {
  initializeAdmin({
    actAs: 'service-account',
    clientId: ServiceAccount,
    projectId: Firebase.projectId,
    admin: PackageConfig.config.admin,
    app: PackageConfig.name,
  });

  const emu = process.env.VITE_FIREBASE_EMU;
  if (emu === 'TRUE') {
    const debugEnv = recordFromEntries(
      recordEntries(process.env).filter(([k, v]) => {
        if (!isString(k)) {
          return false;
        }
        k = k.toLocaleLowerCase();
        return k.includes('firebase') || k.includes('cloud');
      }),
    );
    console.log('Env', debugEnv);
    const { getFunctions, connectFunctionsEmulator } = await import('firebase/functions');
    const functions = getFunctions();
    connectFunctionsEmulator(functions, '127.0.0.1', 5001);
  }
}
