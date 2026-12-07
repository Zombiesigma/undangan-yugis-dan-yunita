import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import type {
  EventSession,
  RsvpStats,
  RsvpStatus,
  WishEntry,
} from '../../utils/weddingLogic';
import { BatikMegaMendungDivider } from '../../assets/watercolor/ornaments/SundaneseOrnaments';

interface RsvpWishesProps {
  stats: RsvpStats;
  rsvpError: string | null;
  wishes: WishEntry[];
  wishesLoading: boolean;
  wishesError: string | null;
  onSubmitRsvp: (payload: {
    name: string;
    status: RsvpStatus;
    guestCount: number;
    eventSession: EventSession;
    note: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  onSubmitWish: (payload: {
    author: string;
    relation: string;
    message: string;
  }) => Promise<{ ok: boolean; error?: string }>;
}

function formatWishTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function RsvpWishes({
  stats,
  rsvpError,
  wishes,
  wishesLoading,
  wishesError,
  onSubmitRsvp,
  onSubmitWish,
}: RsvpWishesProps) {
  // RSVP Form State
  const [name, setName] = useState('');
  const [status, setStatus] = useState<RsvpStatus>('hadir');
  const [guestCount, setGuestCount] = useState(2);
  const [eventSession, setEventSession] = useState<EventSession>('keduanya');
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpFeedback, setRsvpFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Wish Form State
  const [author, setAuthor] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [wishSubmitting, setWishSubmitting] = useState(false);
  const [wishFeedback, setWishFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpFeedback(null);
    setRsvpSubmitting(true);
    const res = await onSubmitRsvp({
      name,
      status,
      guestCount: status === 'tidak_hadir' ? 0 : guestCount,
      eventSession,
      note: rsvpNote,
    });
    setRsvpSubmitting(false);

    if (res.ok) {
      setRsvpFeedback({
        type: 'success',
        text: 'Konfirmasi kehadiran Anda telah tersimpan di database.',
      });
      setName('');
      setRsvpNote('');
    } else {
      setRsvpFeedback({
        type: 'error',
        text: res.error ?? 'Gagal mengirim konfirmasi RSVP.',
      });
    }
  };

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWishFeedback(null);
    setWishSubmitting(true);
    const res = await onSubmitWish({ author, relation, message });
    setWishSubmitting(false);

    if (res.ok) {
      setWishFeedback({
        type: 'success',
        text: 'Doa restu Anda telah tertuang secara real-time. Hatur nuhun.',
      });
      setAuthor('');
      setRelation('');
      setMessage('');
    } else {
      setWishFeedback({
        type: 'error',
        text: res.error ?? 'Gagal mengirim ucapan.',
      });
    }
  };

  return (
    <section
      id={WEDDING_CONFIG.sections.rsvp.id}
      aria-label="Konfirmasi Kehadiran dan Ucapan Doa Restu"
      className="py-20 sm:py-28 px-6 paper-wash-sage border-t border-[#2B4031]/12"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5E7351]">
            Konfirmasi &amp; Doa Restu
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#2B4031] text-balance">
            RSVP &amp; Dinding Ucapan
          </h2>
          <p className="text-sm sm:text-base text-[#4D574C] leading-relaxed">
            Mohon konfirmasikan kehadiran serta titipkan doa restu Anda. Data tersinkronisasi
            secara real-time dengan database Firebase Firestore.
          </p>
        </div>

        {/* Live Attendance Counters */}
        {rsvpError && (
          <div
            role="alert"
            className="flex items-start gap-2 border border-[#9E5242]/40 bg-[#F8EAE6] px-4 py-3 text-xs text-[#6F2D21]"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{rsvpError}</span>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border border-[#2B4031]/15 bg-[#FBF9F4] p-5 sm:p-6">
          <div>
            <p className="text-xs text-[#6D7366]">Total Konfirmasi</p>
            <p
              data-testid="rsvp-total-responses"
              className="mt-1 font-mono tabular-nums text-2xl text-[#2B4031]"
            >
              {stats.totalResponses}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6D7366]">Tamu Hadir</p>
            <p
              data-testid="rsvp-attending-guests"
              className="mt-1 font-mono tabular-nums text-2xl text-[#5E7351]"
            >
              {stats.totalAttendingGuests}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6D7366]">Masih Ragu</p>
            <p className="mt-1 font-mono tabular-nums text-2xl text-[#5C4736]">
              {stats.raguCount}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6D7366]">Berhalangan</p>
            <p className="mt-1 font-mono tabular-nums text-2xl text-[#747A58]">
              {stats.tidakHadirCount}
            </p>
          </div>
        </div>

        {/* Two Clean Columns: Left = RSVP Form, Right = Wish Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* RSVP Form */}
          <div className="border border-[#2B4031]/18 bg-[#FBF9F4] p-6 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#2B4031]">
              Konfirmasi Kehadiran (RSVP)
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#5C4736]">
              Pilih status kehadiran Anda demi kenyamanan penyambutan tamu.
            </p>

            <form onSubmit={handleRsvpSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="rsvp-name" className="block text-xs font-medium text-[#2B4031] mb-1.5">
                  Nama Lengkap / Keluarga
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Bapak Ahmad & Keluarga"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3.5 py-2.5 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#2B4031] mb-1.5">
                  Status Kehadiran
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { value: 'hadir', label: 'Hadir' },
                      { value: 'ragu', label: 'Masih Ragu' },
                      { value: 'tidak_hadir', label: 'Berhalangan' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setStatus(opt.value)}
                      className={`whitespace-nowrap shrink-0 py-2.5 px-2 text-xs font-medium border transition-colors cursor-pointer ${
                        status === opt.value
                          ? 'bg-[#2B4031] border-[#2B4031] text-[#F7F3EA]'
                          : 'bg-[#F7F3EA] border-[#2B4031]/22 text-[#394239] hover:border-[#2B4031]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="rsvp-guest-count"
                    className="block text-xs font-medium text-[#2B4031] mb-1.5"
                  >
                    Jumlah Tamu
                  </label>
                  <select
                    id="rsvp-guest-count"
                    disabled={status === 'tidak_hadir'}
                    value={status === 'tidak_hadir' ? 0 : guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3.5 py-2.5 text-sm text-[#232B24] disabled:opacity-50 focus:border-[#2B4031] focus:outline-none"
                  >
                    {status === 'tidak_hadir' ? (
                      <option value={0}>0 Orang</option>
                    ) : (
                      [1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} Orang
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-session"
                    className="block text-xs font-medium text-[#2B4031] mb-1.5"
                  >
                    Rangkaian Acara
                  </label>
                  <select
                    id="rsvp-session"
                    value={eventSession}
                    onChange={(e) => setEventSession(e.target.value as EventSession)}
                    className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3.5 py-2.5 text-sm text-[#232B24] focus:border-[#2B4031] focus:outline-none"
                  >
                    <option value="keduanya">Akad &amp; Resepsi</option>
                    <option value="akad">Akad Nikah</option>
                    <option value="resepsi">Resepsi Pernikahan</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="rsvp-note" className="block text-xs font-medium text-[#2B4031] mb-1.5">
                  Catatan (Opsional)
                </label>
                <input
                  id="rsvp-note"
                  type="text"
                  maxLength={300}
                  value={rsvpNote}
                  onChange={(e) => setRsvpNote(e.target.value)}
                  placeholder="Contoh: Tiba sekitar pukul 11.00 WIB"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3.5 py-2.5 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
                />
              </div>

              {rsvpFeedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 border px-3.5 py-2.5 text-xs ${
                    rsvpFeedback.type === 'success'
                      ? 'bg-[#EDF0E6] border-[#5E7351]/40 text-[#2B4031]'
                      : 'bg-[#F8EAE6] border-[#9E5242]/40 text-[#6F2D21]'
                  }`}
                >
                  {rsvpFeedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{rsvpFeedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={rsvpSubmitting}
                className="w-full whitespace-nowrap shrink-0 py-3 px-5 bg-[#2B4031] text-[#F7F3EA] text-sm font-medium hover:bg-[#38523F] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {rsvpSubmitting ? 'Menyimpan RSVP...' : 'Kirim Konfirmasi RSVP'}
              </button>
            </form>
          </div>

          {/* Wish Form */}
          <div className="border border-[#2B4031]/18 bg-[#FBF9F4] p-6 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#2B4031]">
              Kirim Ucapan &amp; Doa Restu
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#5C4736]">
              Ucapan Anda langsung tampil pada daftar doa restu di bawah ini.
            </p>

            <form onSubmit={handleWishSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="wish-author" className="block text-xs font-medium text-[#2B4031] mb-1.5">
                  Nama Pengirim
                </label>
                <input
                  id="wish-author"
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Nama Anda"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3.5 py-2.5 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-relation"
                  className="block text-xs font-medium text-[#2B4031] mb-1.5"
                >
                  Hubungan / Asal (Opsional)
                </label>
                <input
                  id="wish-relation"
                  type="text"
                  maxLength={60}
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="Contoh: Keluarga / Sahabat"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3.5 py-2.5 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="wish-message" className="block text-xs font-medium text-[#2B4031] mb-1.5">
                  Ucapan &amp; Doa
                </label>
                <textarea
                  id="wish-message"
                  required
                  rows={4}
                  minLength={3}
                  maxLength={400}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan doa restu hangat untuk Yugis & Yunita..."
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3.5 py-2.5 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
                />
              </div>

              {wishFeedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 border px-3.5 py-2.5 text-xs ${
                    wishFeedback.type === 'success'
                      ? 'bg-[#EDF0E6] border-[#5E7351]/40 text-[#2B4031]'
                      : 'bg-[#F8EAE6] border-[#9E5242]/40 text-[#6F2D21]'
                  }`}
                >
                  {wishFeedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{wishFeedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={wishSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 py-3 px-5 bg-[#2B4031] text-[#F7F3EA] text-sm font-medium hover:bg-[#38523F] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{wishSubmitting ? 'Mengirim Ucapan...' : 'Kirim Ucapan Selamat'}</span>
              </button>
            </form>
          </div>
        </div>

        <BatikMegaMendungDivider />

        {/* Real-Time Wishes Feed Directly Below */}
        <div className="border border-[#2B4031]/15 bg-[#FBF9F4] p-6 sm:p-8 space-y-5">
          <div className="flex items-baseline justify-between border-b border-[#2B4031]/12 pb-3">
            <h3 className="font-display text-2xl sm:text-3xl text-[#2B4031]">Lembar Doa Restu</h3>
            <span className="font-mono tabular-nums text-xs text-[#6D7366]">
              {wishes.length} Ucapan
            </span>
          </div>

          {wishesError && (
            <div
              role="alert"
              className="flex items-start gap-2 border border-[#9E5242]/40 bg-[#F8EAE6] px-4 py-3 text-xs text-[#6F2D21]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{wishesError}</span>
            </div>
          )}

          {wishesLoading ? (
            <p className="py-8 text-center text-sm text-[#6D7366]">
              Menghubungkan lembar doa restu secara real-time dengan Firebase Firestore...
            </p>
          ) : wishes.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#6D7366]">
              Belum ada ucapan tersimpan di Firestore. Jadilah yang pertama menuliskan doa restu.
            </p>
          ) : (
            <div className="divide-y divide-[#2B4031]/12 max-h-[460px] overflow-y-auto pr-1">
              {wishes.map((wish) => (
                <article key={wish.id} className="py-4 first:pt-1 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <div className="flex items-baseline gap-2">
                      <h4 className="font-display text-xl font-medium text-[#2B4031]">
                        {wish.author}
                      </h4>
                      <span className="text-[#747A58]">· {wish.relation}</span>
                    </div>
                    <time className="font-mono tabular-nums text-[11px] text-[#7D8075]">
                      {formatWishTime(wish.createdAt)}
                    </time>
                  </div>
                  <p className="text-sm text-[#232B24] leading-relaxed">{wish.message}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
