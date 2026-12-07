import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleCalendarUrl,
  buildGoogleMapsDirectionsUrl,
  calculateCountdown,
  computeLayerParallax,
  computeRsvpStats,
  formatCoordinatesLabel,
  parseGuestNameFromSearch,
  validateGiftAccountPayload,
  validateGiftConfirmationPayload,
  validateRsvpPayload,
  validateWishPayload,
} from './weddingLogic';

test('calculateCountdown returns exact remaining days, hours, minutes, seconds before wedding date', () => {
  const target = '2027-01-17T08:00:00+07:00';
  const targetMs = new Date(target).getTime();
  const deltaMs = ((2 * 86400) + (3 * 3600) + (4 * 60) + 5) * 1000;
  const result = calculateCountdown(target, targetMs - deltaMs);

  assert.equal(result.isPast, false);
  assert.equal(result.days, 2);
  assert.equal(result.hours, 3);
  assert.equal(result.minutes, 4);
  assert.equal(result.seconds, 5);
});

test('calculateCountdown returns zeros and isPast=true once wedding time passes', () => {
  const target = '2027-01-17T08:00:00+07:00';
  const targetMs = new Date(target).getTime();
  const result = calculateCountdown(target, targetMs + 60000);

  assert.equal(result.isPast, true);
  assert.equal(result.days, 0);
  assert.equal(result.hours, 0);
});

test('validateRsvpPayload rejects empty names and normalizes tidak_hadir guestCount to 0', () => {
  const invalid = validateRsvpPayload({
    name: ' ',
    status: 'hadir',
    guestCount: 2,
    eventSession: 'keduanya',
  });
  assert.equal(invalid.ok, false);

  const validAbsent = validateRsvpPayload({
    name: 'Kang Dimas',
    status: 'tidak_hadir',
    guestCount: 4,
    eventSession: 'akad',
    note: 'Mohon maaf berhalangan hadir.',
  });
  assert.equal(validAbsent.ok, true);
  assert.equal(validAbsent.data?.guestCount, 0);
});

test('validateWishPayload enforces required author and message length and sets default relation', () => {
  const invalid = validateWishPayload({
    author: 'A',
    message: 'Hi',
  });
  assert.equal(invalid.ok, false);

  const valid = validateWishPayload({
    author: 'Teh Sari',
    relation: '',
    message: 'Wilujeng menempuh hidup baru untuk Yugis dan Yunita.',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.relation, 'Tamu Undangan');
});

test('validateGiftAccountPayload validates category, provider, account number, and holder', () => {
  const invalid = validateGiftAccountPayload({
    category: 'crypto',
    provider: 'Bank Mandiri',
    accountNumber: '13200',
    accountHolder: 'Yugis',
  });
  assert.equal(invalid.ok, false);

  const valid = validateGiftAccountPayload({
    category: 'bank',
    provider: 'Bank BCA',
    accountNumber: '7771234567',
    accountHolder: 'Yugis',
    detail: 'KCP Sukabumi',
    order: 1,
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.provider, 'Bank BCA');
  assert.equal(valid.data?.order, 1);
});

test('validateGiftConfirmationPayload validates senderName and targetLabel', () => {
  const invalid = validateGiftConfirmationPayload({
    senderName: 'A',
    targetLabel: '',
  });
  assert.equal(invalid.ok, false);

  const valid = validateGiftConfirmationPayload({
    senderName: 'Kang Raka',
    targetLabel: 'Bank BCA - Yugis',
    amountOrItem: 'Tanda kasih',
    note: 'Mugia berkah.',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.senderName, 'Kang Raka');
});

test('computeRsvpStats aggregates attending guests and status counts accurately', () => {
  const stats = computeRsvpStats([
    {
      id: '1',
      name: 'Guest A',
      status: 'hadir',
      guestCount: 3,
      eventSession: 'keduanya',
      note: '',
      createdAt: '2026-12-06T00:00:00Z',
    },
    {
      id: '2',
      name: 'Guest B',
      status: 'ragu',
      guestCount: 1,
      eventSession: 'resepsi',
      note: '',
      createdAt: '2026-12-06T00:00:00Z',
    },
    {
      id: '3',
      name: 'Guest C',
      status: 'tidak_hadir',
      guestCount: 0,
      eventSession: 'akad',
      note: '',
      createdAt: '2026-12-06T00:00:00Z',
    },
  ]);

  assert.equal(stats.totalResponses, 3);
  assert.equal(stats.totalAttendingGuests, 3);
  assert.equal(stats.hadirCount, 1);
  assert.equal(stats.raguCount, 1);
  assert.equal(stats.tidakHadirCount, 1);
});

test('buildGoogleMapsDirectionsUrl preserves exact iframe coordinates and optional origin', () => {
  const url = buildGoogleMapsDirectionsUrl(-7.005106891503723, 106.5886847971395, 'Sukabumi');
  assert.ok(url.includes('-7.005106891503723%2C106.5886847971395'));
  assert.ok(url.includes('origin=Sukabumi'));
});

test('computeLayerParallax moves foreground layers faster than distant background layers', () => {
  const bgShift = computeLayerParallax(1, 0.2, 50);
  const fgShift = computeLayerParallax(1, 0.9, 50);
  assert.ok(Math.abs(fgShift) > Math.abs(bgShift));
  assert.equal(computeLayerParallax(0.5, 0.8, 50), 0);
});

test('formatCoordinatesLabel formats latitude and longitude cleanly', () => {
  assert.equal(
    formatCoordinatesLabel(-7.005106891503723, 106.5886847971395),
    '-7.005107, 106.588685',
  );
});

test('parseGuestNameFromSearch extracts and sanitizes guest name from ?to= query parameter', () => {
  assert.equal(
    parseGuestNameFromSearch('?to=Bapak+Ahmad+dan+Keluarga'),
    'Bapak Ahmad dan Keluarga',
  );
  assert.equal(parseGuestNameFromSearch('?to='), null);
  assert.equal(parseGuestNameFromSearch(''), null);
});

test('buildGoogleCalendarUrl builds valid Google Calendar template URL', () => {
  const url = buildGoogleCalendarUrl({
    title: 'Pernikahan Yugis & Yunita',
    startLocal: '20270117T080000',
    endLocal: '20270117T140000',
    timezone: 'Asia/Jakarta',
    details: 'Akad & Resepsi',
    location: '-7.005107, 106.588685',
  });
  assert.ok(url.includes('action=TEMPLATE'));
  assert.ok(url.includes('20270117T080000%2F20270117T140000'));
  assert.ok(url.includes('Asia%2FJakarta'));
});
