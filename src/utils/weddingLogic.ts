export type RsvpStatus = 'hadir' | 'ragu' | 'tidak_hadir';
export type EventSession = 'akad' | 'resepsi' | 'keduanya';
export type GiftCategory = 'bank' | 'ewallet' | 'address';

export interface RsvpEntry {
  id: string;
  name: string;
  status: RsvpStatus;
  guestCount: number;
  eventSession: EventSession;
  note: string;
  createdAt: string;
}

export interface WishEntry {
  id: string;
  author: string;
  relation: string;
  message: string;
  createdAt: string;
}

export interface GiftAccountEntry {
  id: string;
  category: GiftCategory;
  provider: string;
  accountNumber: string;
  accountHolder: string;
  detail: string;
  order: number;
  createdAt: string;
}

export interface GiftConfirmationEntry {
  id: string;
  senderName: string;
  targetLabel: string;
  amountOrItem: string;
  note: string;
  createdAt: string;
}

export interface InvitationSettingsData {
  groomParents?: string;
  groomOrigin?: string;
  brideParents?: string;
  brideOrigin?: string;
  venueName?: string;
  venueAddress?: string;
  akadTime?: string;
  resepsiTime?: string;
  dressCode?: string;
  guestEtiquette?: string;
  audioUrl?: string;
}

export interface RsvpStats {
  totalResponses: number;
  totalAttendingGuests: number;
  hadirCount: number;
  raguCount: number;
  tidakHadirCount: number;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export const WEDDING_TARGET_ISO = '2027-01-17T08:00:00+07:00';

export function calculateCountdown(
  targetIso: string = WEDDING_TARGET_ISO,
  nowMs: number = Date.now(),
): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

export interface RsvpValidationResult {
  ok: boolean;
  error?: string;
  data?: {
    name: string;
    status: RsvpStatus;
    guestCount: number;
    eventSession: EventSession;
    note: string;
  };
}

export function validateRsvpPayload(input: {
  name?: unknown;
  status?: unknown;
  guestCount?: unknown;
  eventSession?: unknown;
  note?: unknown;
}): RsvpValidationResult {
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: 'Nama tamu wajib diisi (2 hingga 80 karakter).' };
  }

  const status = input.status;
  if (status !== 'hadir' && status !== 'ragu' && status !== 'tidak_hadir') {
    return { ok: false, error: 'Pilih status kehadiran yang valid.' };
  }

  const rawCount = Number(input.guestCount);
  let guestCount = Number.isFinite(rawCount) ? Math.round(rawCount) : 1;
  if (status === 'tidak_hadir') {
    guestCount = 0;
  } else if (guestCount < 1 || guestCount > 5) {
    return { ok: false, error: 'Jumlah tamu harus antara 1 hingga 5 orang.' };
  }

  const eventSession = input.eventSession;
  if (
    eventSession !== 'akad' &&
    eventSession !== 'resepsi' &&
    eventSession !== 'keduanya'
  ) {
    return { ok: false, error: 'Pilih rangkaian acara yang valid.' };
  }

  const note = typeof input.note === 'string' ? input.note.trim().slice(0, 300) : '';

  return {
    ok: true,
    data: {
      name,
      status,
      guestCount,
      eventSession,
      note,
    },
  };
}

export interface WishValidationResult {
  ok: boolean;
  error?: string;
  data?: {
    author: string;
    relation: string;
    message: string;
  };
}

export function validateWishPayload(input: {
  author?: unknown;
  relation?: unknown;
  message?: unknown;
}): WishValidationResult {
  const author = typeof input.author === 'string' ? input.author.trim() : '';
  if (author.length < 2 || author.length > 60) {
    return { ok: false, error: 'Nama pengirim wajib diisi (2 hingga 60 karakter).' };
  }

  const relation =
    typeof input.relation === 'string' && input.relation.trim().length > 0
      ? input.relation.trim().slice(0, 60)
      : 'Tamu Undangan';

  const message = typeof input.message === 'string' ? input.message.trim() : '';
  if (message.length < 3 || message.length > 400) {
    return {
      ok: false,
      error: 'Ucapan doa restu wajib diisi (3 hingga 400 karakter).',
    };
  }

  return {
    ok: true,
    data: {
      author,
      relation,
      message,
    },
  };
}

export interface GiftAccountValidationResult {
  ok: boolean;
  error?: string;
  data?: {
    category: GiftCategory;
    provider: string;
    accountNumber: string;
    accountHolder: string;
    detail: string;
    order: number;
  };
}

export function validateGiftAccountPayload(input: {
  category?: unknown;
  provider?: unknown;
  accountNumber?: unknown;
  accountHolder?: unknown;
  detail?: unknown;
  order?: unknown;
}): GiftAccountValidationResult {
  const category = input.category;
  if (category !== 'bank' && category !== 'ewallet' && category !== 'address') {
    return { ok: false, error: 'Pilih kategori tanda kasih yang valid.' };
  }

  const provider = typeof input.provider === 'string' ? input.provider.trim() : '';
  if (provider.length < 2 || provider.length > 60) {
    return { ok: false, error: 'Nama bank / dompet digital / label wajib diisi (2-60 karakter).' };
  }

  const accountNumber = typeof input.accountNumber === 'string' ? input.accountNumber.trim() : '';
  if (accountNumber.length < 3 || accountNumber.length > 120) {
    return { ok: false, error: 'Nomor rekening / nomor tujuan wajib diisi (3-120 karakter).' };
  }

  const accountHolder = typeof input.accountHolder === 'string' ? input.accountHolder.trim() : '';
  if (accountHolder.length < 2 || accountHolder.length > 80) {
    return { ok: false, error: 'Nama pemilik / penerima wajib diisi (2-80 karakter).' };
  }

  const detail = typeof input.detail === 'string' ? input.detail.trim().slice(0, 260) : '';
  const rawOrder = Number(input.order);
  const order = Number.isFinite(rawOrder) ? Math.max(0, Math.min(1000, Math.round(rawOrder))) : 0;

  return {
    ok: true,
    data: {
      category,
      provider,
      accountNumber,
      accountHolder,
      detail,
      order,
    },
  };
}

export interface GiftConfirmationValidationResult {
  ok: boolean;
  error?: string;
  data?: {
    senderName: string;
    targetLabel: string;
    amountOrItem: string;
    note: string;
  };
}

export function validateGiftConfirmationPayload(input: {
  senderName?: unknown;
  targetLabel?: unknown;
  amountOrItem?: unknown;
  note?: unknown;
}): GiftConfirmationValidationResult {
  const senderName = typeof input.senderName === 'string' ? input.senderName.trim() : '';
  if (senderName.length < 2 || senderName.length > 80) {
    return { ok: false, error: 'Nama pengirim tanda kasih wajib diisi (2-80 karakter).' };
  }

  const targetLabel = typeof input.targetLabel === 'string' ? input.targetLabel.trim() : '';
  if (targetLabel.length < 2 || targetLabel.length > 80) {
    return { ok: false, error: 'Tujuan rekening / alamat kado wajib diisi (2-80 karakter).' };
  }

  const amountOrItem =
    typeof input.amountOrItem === 'string' ? input.amountOrItem.trim().slice(0, 80) : '';
  const note = typeof input.note === 'string' ? input.note.trim().slice(0, 300) : '';

  return {
    ok: true,
    data: {
      senderName,
      targetLabel,
      amountOrItem,
      note,
    },
  };
}

export function computeRsvpStats(entries: readonly RsvpEntry[]): RsvpStats {
  let hadirCount = 0;
  let raguCount = 0;
  let tidakHadirCount = 0;
  let totalAttendingGuests = 0;

  for (const item of entries) {
    if (item.status === 'hadir') {
      hadirCount += 1;
      totalAttendingGuests += Math.max(1, item.guestCount || 1);
    } else if (item.status === 'ragu') {
      raguCount += 1;
    } else if (item.status === 'tidak_hadir') {
      tidakHadirCount += 1;
    }
  }

  return {
    totalResponses: entries.length,
    totalAttendingGuests,
    hadirCount,
    raguCount,
    tidakHadirCount,
  };
}

export function buildGoogleMapsDirectionsUrl(
  destinationLat: number,
  destinationLng: number,
  origin?: string,
): string {
  const params = new URLSearchParams({
    api: '1',
    destination: `${destinationLat},${destinationLng}`,
    travelmode: 'driving',
  });
  if (origin && origin.trim().length > 0) {
    params.set('origin', origin.trim());
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function computeLayerParallax(
  scrollProgress: number,
  depthFactor: number,
  maxShiftPx: number = 60,
): number {
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  return Number(((clamped - 0.5) * 2 * depthFactor * maxShiftPx).toFixed(2));
}

export function formatCoordinatesLabel(lat: number, lng: number): string {
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}

export function parseGuestNameFromSearch(search: string): string | null {
  try {
    const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
    const raw = params.get('to') ?? params.get('kepada');
    if (!raw) return null;
    const cleaned = raw.replace(/\s+/g, ' ').trim();
    if (cleaned.length < 2) return null;
    return cleaned.slice(0, 80);
  } catch {
    return null;
  }
}

export function buildGoogleCalendarUrl(options: {
  title: string;
  startLocal: string;
  endLocal: string;
  timezone: string;
  details: string;
  location: string;
}): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: options.title,
    dates: `${options.startLocal}/${options.endLocal}`,
    ctz: options.timezone,
    details: options.details,
    location: options.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
