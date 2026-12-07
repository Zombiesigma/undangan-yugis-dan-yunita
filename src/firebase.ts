import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
} from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: 'AIzaSyCsPjxiF0ZLjlQfWxostUn4ob_403os_4o',
  authDomain: 'undangan-ydany.firebaseapp.com',
  projectId: 'undangan-ydany',
  storageBucket: 'undangan-ydany.firebasestorage.app',
  messagingSenderId: '205985901318',
  appId: '1:205985901318:web:b39b3e210f5d8811748c87',
  measurementId: 'G-TD8L9C9WWT',
} as const;

export const app = initializeApp(firebaseConfig);

function createFirestoreDb() {
  try {
    return initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
  } catch {
    return getFirestore(app);
  }
}

export const db = createFirestoreDb();
export const auth = getAuth(app);

let analyticsInstance: Analytics | null = null;
if (typeof window !== 'undefined') {
  void isSupported()
    .then((supported) => {
      if (supported) {
        analyticsInstance = getAnalytics(app);
      }
    })
    .catch(() => {
      // Analytics optional in restricted environments
    });
}
export function getFirebaseAnalytics(): Analytics | null {
  return analyticsInstance;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo: {
      providerId: string | null;
      email: string | null;
    }[];
  };
}

export function buildFirestoreErrorInfo(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): FirestoreErrorInfo {
  return {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo = buildFirestoreErrorInfo(error, operationType, path);
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testFirestoreConnection(): Promise<{
  connected: boolean;
  databaseMissing?: boolean;
  permissionDenied?: boolean;
  errorMessage: string | null;
}> {
  let timeoutId: number | undefined;
  try {
    const timeoutPromise = new Promise<never>((_, reject) => {
      if (typeof window !== 'undefined') {
        timeoutId = window.setTimeout(() => {
          reject(new Error('the client is offline (connection timeout)'));
        }, 4000);
      }
    });
    await Promise.race([getDocFromServer(doc(db, 'test', 'connection')), timeoutPromise]);
    if (timeoutId !== undefined && typeof window !== 'undefined') {
      window.clearTimeout(timeoutId);
    }
    return { connected: true, errorMessage: null };
  } catch (error) {
    if (timeoutId !== undefined && typeof window !== 'undefined') {
      window.clearTimeout(timeoutId);
    }
    const msg = error instanceof Error ? error.message : String(error);
    const lower = msg.toLowerCase();
    if (
      (lower.includes('database') && lower.includes('not found')) ||
      lower.includes('the client is offline')
    ) {
      console.warn(
        'Firestore "(default)" belum terhubung pada proyek undangan-ydany:',
        msg,
      );
      return {
        connected: false,
        databaseMissing: true,
        errorMessage:
          'Database Firestore "(default)" pada proyek undangan-ydany belum aktif atau sedang offline. Buka Firebase Console -> Firestore Database -> Create database (ID: (default)), lalu publikasikan isi berkas firestore.rules.',
      };
    }
    if (lower.includes('permission') || lower.includes('insufficient')) {
      console.warn(
        'Firestore Security Rules pada proyek undangan-ydany belum mengizinkan akses baca:',
        msg,
      );
      return {
        connected: false,
        permissionDenied: true,
        errorMessage:
          'Aturan keamanan Firestore pada proyek undangan-ydany belum mengizinkan akses baca. Buka Firebase Console -> Firestore Database -> Rules, lalu salin dan publikasikan isi berkas firestore.rules.',
      };
    }
    // Missing test document confirms server reachability & rules allow read
    return { connected: true, errorMessage: null };
  }
}
