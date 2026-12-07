import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  buildFirestoreErrorInfo,
  db,
  OperationType,
} from '../firebase';
import {
  validateGiftAccountPayload,
  validateGiftConfirmationPayload,
  validateRsvpPayload,
  validateWishPayload,
  type EventSession,
  type GiftAccountEntry,
  type GiftCategory,
  type GiftConfirmationEntry,
  type InvitationSettingsData,
  type RsvpEntry,
  type RsvpStatus,
  type WishEntry,
} from './weddingLogic';

function formatTimestampIso(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }
  return new Date().toISOString();
}

function formatFirestoreWriteError(error: unknown, operation: OperationType, path: string): string {
  const info = buildFirestoreErrorInfo(error, operation, path);
  console.error('Firestore Error:', JSON.stringify(info));
  if (info.error.toLowerCase().includes('permission')) {
    return 'Akses Firestore ditolak oleh Firestore Security Rules. Pastikan aturan koleksi di proyek undangan-ydany mengizinkan operasi ini.';
  }
  if (info.error.toLowerCase().includes('offline')) {
    return 'Perangkat sedang offline atau Firestore belum diaktifkan pada proyek undangan-ydany.';
  }
  return 'Gagal menyinkronkan data dengan Firebase Firestore.';
}

export function subscribeRsvps(
  onData: (items: RsvpEntry[]) => void,
  onError: (errMsg: string) => void,
): Unsubscribe {
  const path = 'rsvps';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: RsvpEntry[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          name: typeof d.name === 'string' ? d.name : '',
          status:
            d.status === 'hadir' || d.status === 'ragu' || d.status === 'tidak_hadir'
              ? d.status
              : 'hadir',
          guestCount: typeof d.guestCount === 'number' ? d.guestCount : 0,
          eventSession:
            d.eventSession === 'akad' ||
            d.eventSession === 'resepsi' ||
            d.eventSession === 'keduanya'
              ? d.eventSession
              : 'keduanya',
          note: typeof d.note === 'string' ? d.note : '',
          createdAt: formatTimestampIso(d.createdAt),
        };
      });
      onData(items);
    },
    (err) => {
      const info = buildFirestoreErrorInfo(err, OperationType.LIST, path);
      console.warn('Firestore Read Notice:', JSON.stringify(info));
      onError('Tidak dapat membaca data RSVP dari Firestore. Periksa koneksi atau Security Rules.');
    },
  );
}

export function subscribeWishes(
  onData: (items: WishEntry[]) => void,
  onError: (errMsg: string) => void,
): Unsubscribe {
  const path = 'wishes';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: WishEntry[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          author: typeof d.author === 'string' ? d.author : '',
          relation: typeof d.relation === 'string' ? d.relation : 'Tamu Undangan',
          message: typeof d.message === 'string' ? d.message : '',
          createdAt: formatTimestampIso(d.createdAt),
        };
      });
      onData(items);
    },
    (err) => {
      const info = buildFirestoreErrorInfo(err, OperationType.LIST, path);
      console.warn('Firestore Read Notice:', JSON.stringify(info));
      onError('Tidak dapat membaca data ucapan dari Firestore. Periksa koneksi atau Security Rules.');
    },
  );
}

export function subscribeGiftAccounts(
  onData: (items: GiftAccountEntry[]) => void,
  onError: (errMsg: string) => void,
): Unsubscribe {
  const path = 'gift_accounts';
  const q = query(collection(db, path), orderBy('order', 'asc'), limit(20));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: GiftAccountEntry[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          category:
            d.category === 'bank' || d.category === 'ewallet' || d.category === 'address'
              ? d.category
              : 'bank',
          provider: typeof d.provider === 'string' ? d.provider : '',
          accountNumber: typeof d.accountNumber === 'string' ? d.accountNumber : '',
          accountHolder: typeof d.accountHolder === 'string' ? d.accountHolder : '',
          detail: typeof d.detail === 'string' ? d.detail : '',
          order: typeof d.order === 'number' ? d.order : 0,
          createdAt: formatTimestampIso(d.createdAt),
        };
      });
      onData(items);
    },
    (err) => {
      const info = buildFirestoreErrorInfo(err, OperationType.LIST, path);
      console.warn('Firestore Read Notice:', JSON.stringify(info));
      onError('Tidak dapat memuat data rekening / alamat kado dari Firestore.');
    },
  );
}

export function subscribeGiftConfirmations(
  onData: (items: GiftConfirmationEntry[]) => void,
  onError: (errMsg: string) => void,
): Unsubscribe {
  const path = 'gift_confirmations';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: GiftConfirmationEntry[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          senderName: typeof d.senderName === 'string' ? d.senderName : '',
          targetLabel: typeof d.targetLabel === 'string' ? d.targetLabel : '',
          amountOrItem: typeof d.amountOrItem === 'string' ? d.amountOrItem : '',
          note: typeof d.note === 'string' ? d.note : '',
          createdAt: formatTimestampIso(d.createdAt),
        };
      });
      onData(items);
    },
    (err) => {
      const info = buildFirestoreErrorInfo(err, OperationType.LIST, path);
      console.error('Firestore Error:', JSON.stringify(info));
      onError('Konfirmasi tanda kasih hanya dapat dibaca oleh pengelola undangan.');
    },
  );
}

export function subscribeInvitationSettings(
  onData: (settings: InvitationSettingsData | null) => void,
): Unsubscribe {
  const path = 'invitation_settings/main';
  return onSnapshot(
    doc(db, 'invitation_settings', 'main'),
    (docSnap) => {
      if (!docSnap.exists()) {
        onData(null);
        return;
      }
      const d = docSnap.data();
      onData({
        groomParents: typeof d.groomParents === 'string' ? d.groomParents : undefined,
        groomOrigin: typeof d.groomOrigin === 'string' ? d.groomOrigin : undefined,
        brideParents: typeof d.brideParents === 'string' ? d.brideParents : undefined,
        brideOrigin: typeof d.brideOrigin === 'string' ? d.brideOrigin : undefined,
        venueName: typeof d.venueName === 'string' ? d.venueName : undefined,
        venueAddress: typeof d.venueAddress === 'string' ? d.venueAddress : undefined,
        akadTime: typeof d.akadTime === 'string' ? d.akadTime : undefined,
        resepsiTime: typeof d.resepsiTime === 'string' ? d.resepsiTime : undefined,
        dressCode: typeof d.dressCode === 'string' ? d.dressCode : undefined,
        guestEtiquette: typeof d.guestEtiquette === 'string' ? d.guestEtiquette : undefined,
        audioUrl: typeof d.audioUrl === 'string' ? d.audioUrl : undefined,
      });
    },
    (err) => {
      const info = buildFirestoreErrorInfo(err, OperationType.GET, path);
      console.warn('Firestore Read Notice:', JSON.stringify(info));
      onData(null);
    },
  );
}

export async function addRsvpToFirestore(payload: {
  name: string;
  status: RsvpStatus;
  guestCount: number;
  eventSession: EventSession;
  note: string;
}): Promise<{ ok: boolean; error?: string }> {
  const validated = validateRsvpPayload(payload);
  if (!validated.ok || !validated.data) {
    return { ok: false, error: validated.error };
  }
  const path = 'rsvps';
  try {
    await addDoc(collection(db, path), {
      ...validated.data,
      createdAt: serverTimestamp(),
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: formatFirestoreWriteError(error, OperationType.CREATE, path) };
  }
}

export async function addWishToFirestore(payload: {
  author: string;
  relation: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  const validated = validateWishPayload(payload);
  if (!validated.ok || !validated.data) {
    return { ok: false, error: validated.error };
  }
  const path = 'wishes';
  try {
    await addDoc(collection(db, path), {
      ...validated.data,
      createdAt: serverTimestamp(),
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: formatFirestoreWriteError(error, OperationType.CREATE, path) };
  }
}

export async function addGiftAccountToFirestore(payload: {
  category: GiftCategory;
  provider: string;
  accountNumber: string;
  accountHolder: string;
  detail: string;
  order: number;
}): Promise<{ ok: boolean; error?: string }> {
  const validated = validateGiftAccountPayload(payload);
  if (!validated.ok || !validated.data) {
    return { ok: false, error: validated.error };
  }
  const path = 'gift_accounts';
  try {
    await addDoc(collection(db, path), {
      ...validated.data,
      createdAt: serverTimestamp(),
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: formatFirestoreWriteError(error, OperationType.CREATE, path) };
  }
}

export async function deleteGiftAccountFromFirestore(
  id: string,
): Promise<{ ok: boolean; error?: string }> {
  const path = `gift_accounts/${id}`;
  try {
    await deleteDoc(doc(db, 'gift_accounts', id));
    return { ok: true };
  } catch (error) {
    return { ok: false, error: formatFirestoreWriteError(error, OperationType.DELETE, path) };
  }
}

export async function addGiftConfirmationToFirestore(payload: {
  senderName: string;
  targetLabel: string;
  amountOrItem: string;
  note: string;
}): Promise<{ ok: boolean; error?: string }> {
  const validated = validateGiftConfirmationPayload(payload);
  if (!validated.ok || !validated.data) {
    return { ok: false, error: validated.error };
  }
  const path = 'gift_confirmations';
  try {
    await addDoc(collection(db, path), {
      ...validated.data,
      createdAt: serverTimestamp(),
    });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: formatFirestoreWriteError(error, OperationType.CREATE, path) };
  }
}

export async function saveInvitationSettingsToFirestore(
  settings: InvitationSettingsData,
): Promise<{ ok: boolean; error?: string }> {
  const path = 'invitation_settings/main';
  const sanitized: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  const assignBounded = (key: keyof InvitationSettingsData, maxLen: number) => {
    const val = settings[key];
    if (typeof val === 'string') {
      sanitized[key] = val.trim().slice(0, maxLen);
    }
  };

  assignBounded('groomParents', 140);
  assignBounded('groomOrigin', 100);
  assignBounded('brideParents', 140);
  assignBounded('brideOrigin', 100);
  assignBounded('venueName', 120);
  assignBounded('venueAddress', 240);
  assignBounded('akadTime', 80);
  assignBounded('resepsiTime', 80);
  assignBounded('dressCode', 200);
  assignBounded('guestEtiquette', 280);
  assignBounded('audioUrl', 300);

  try {
    await setDoc(doc(db, 'invitation_settings', 'main'), sanitized, { merge: true });
    return { ok: true };
  } catch (error) {
    return { ok: false, error: formatFirestoreWriteError(error, OperationType.WRITE, path) };
  }
}
