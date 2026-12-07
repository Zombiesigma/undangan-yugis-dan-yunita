import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Music,
  Send,
  Wallet,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import { BatikMegaMendungDivider } from '../../assets/watercolor/ornaments/SundaneseOrnaments';

interface DigitalGiftProps {
  onSubmitGiftConfirmation: (payload: {
    senderName: string;
    targetLabel: string;
    amountOrItem: string;
    note: string;
  }) => Promise<{ ok: boolean; error?: string }>;
}

export function DigitalGift({ onSubmitGiftConfirmation }: DigitalGiftProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const staticAccounts = WEDDING_CONFIG.giftAccounts;

  // Gift confirmation form state
  const [senderName, setSenderName] = useState('');
  const [targetLabel, setTargetLabel] = useState(
    `${staticAccounts[0].accountHolder} (${staticAccounts[0].accountNumber})`,
  );
  const [amountOrItem, setAmountOrItem] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  const handleCopyValue = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleConfirmSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);
    const res = await onSubmitGiftConfirmation({
      senderName,
      targetLabel,
      amountOrItem,
      note,
    });
    setSubmitting(false);

    if (res.ok) {
      setFeedback({
        type: 'success',
        text: 'Konfirmasi tanda kasih Anda telah tersimpan di Firebase Firestore. Hatur nuhun.',
      });
      setSenderName('');
      setAmountOrItem('');
      setNote('');
    } else {
      setFeedback({
        type: 'error',
        text: res.error ?? 'Gagal menyimpan konfirmasi tanda kasih.',
      });
    }
  };

  return (
    <section
      id={WEDDING_CONFIG.sections.gift.id}
      aria-label="Tanda Kasih dan Nomor Rekening Mempelai"
      className="py-20 sm:py-24 px-6 paper-wash-ivory border-t border-[#2B4031]/12"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5E7351]">Tanda Kasih</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#2B4031] text-balance">
            Kirim Tanda Kasih
          </h2>
          <p className="text-sm sm:text-base text-[#4D574C] leading-relaxed">
            Doa restu Bapak/Ibu/Saudara/i sudah merupakan karunia terindah. Bagi kerabat yang ingin
            menyampaikan tanda kasih secara langsung, berikut nomor tujuan kedua mempelai.
          </p>
        </div>

        <BatikMegaMendungDivider />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Static Gift Accounts for Yugis & Yunita */}
          <div className="lg:col-span-7 space-y-4">
            <div className="border-b border-[#2B4031]/15 pb-3">
              <h3 className="font-display text-2xl font-medium text-[#2B4031]">
                Nomor Rekening / E-Wallet Mempelai
              </h3>
              <p className="text-xs text-[#6D7366]">
                Ketuk tombol salin untuk menyalin nomor tujuan dengan cepat.
              </p>
            </div>

            <div
              data-testid="gift-accounts-list"
              className="divide-y divide-[#2B4031]/15 border border-[#2B4031]/18 bg-[#FBF9F4]"
            >
              {staticAccounts.map((item) => {
                const isCopied = copiedId === item.id;

                return (
                  <article
                    key={item.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#5E7351] uppercase tracking-[0.14em]">
                        <Wallet className="w-4 h-4 text-[#5E7351] shrink-0" />
                        <span>{item.label}</span>
                      </div>
                      <h4 className="font-display text-2xl font-medium text-[#2B4031]">
                        {item.accountHolder}
                      </h4>
                      <p className="font-mono tabular-nums text-lg text-[#232B24]">
                        {item.accountNumber}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyValue(item.id, item.accountNumber)}
                      className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 px-4 py-2 border border-[#2B4031]/30 bg-[#F7F3EA] text-xs font-medium text-[#2B4031] hover:bg-[#2B4031] hover:text-[#F7F3EA] transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#5E7351]" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Nomor</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="flex items-start gap-2.5 border border-[#2B4031]/12 bg-[#FBF9F4] p-4 text-xs text-[#5C4736]">
              <Music className="w-4 h-4 text-[#5E7351] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Untuk memasang audio pribadi Anda, letakkan berkas pada{' '}
                <span className="font-mono text-[#2B4031]">
                  public/assets/audio/backsound.mp3
                </span>
                .
              </p>
            </div>
          </div>

          {/* Real-Time Gift Confirmation */}
          <div className="lg:col-span-5 border border-[#2B4031]/18 bg-[#FBF9F4] p-6">
            <h3 className="font-display text-2xl font-medium text-[#2B4031]">
              Konfirmasi Tanda Kasih
            </h3>
            <p className="mt-1 text-xs text-[#5C4736] leading-relaxed">
              Catat pengiriman transfer agar mempelai dapat menyampaikan ucapan terima kasih.
            </p>

            <form onSubmit={handleConfirmSubmit} className="mt-5 space-y-3.5">
              <div>
                <label
                  htmlFor="gift-sender-name"
                  className="block text-xs font-medium text-[#2B4031] mb-1"
                >
                  Nama Pengirim
                </label>
                <input
                  id="gift-sender-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Nama lengkap pengirim"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gift-target-label"
                  className="block text-xs font-medium text-[#2B4031] mb-1"
                >
                  Tujuan Mempelai
                </label>
                <select
                  id="gift-target-label"
                  value={targetLabel}
                  onChange={(e) => setTargetLabel(e.target.value)}
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm text-[#232B24] focus:border-[#2B4031] focus:outline-none"
                >
                  {staticAccounts.map((acc) => {
                    const label = `${acc.accountHolder} (${acc.accountNumber})`;
                    return (
                      <option key={acc.id} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label
                  htmlFor="gift-amount-item"
                  className="block text-xs font-medium text-[#2B4031] mb-1"
                >
                  Keterangan / Jenis Kado (Opsional)
                </label>
                <input
                  id="gift-amount-item"
                  type="text"
                  maxLength={80}
                  value={amountOrItem}
                  onChange={(e) => setAmountOrItem(e.target.value)}
                  placeholder="Contoh: Transfer / Paket Kado"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gift-note"
                  className="block text-xs font-medium text-[#2B4031] mb-1"
                >
                  Pesan Singkat (Opsional)
                </label>
                <textarea
                  id="gift-note"
                  rows={2}
                  maxLength={300}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Pesan untuk Yugis & Yunita"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 border px-3 py-2 text-xs ${
                    feedback.type === 'success'
                      ? 'bg-[#EDF0E6] border-[#5E7351]/40 text-[#2B4031]'
                      : 'bg-[#F8EAE6] border-[#9E5242]/40 text-[#6F2D21]'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 py-2.5 px-4 bg-[#2B4031] text-[#F7F3EA] text-xs font-medium hover:bg-[#38523F] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Menyimpan...' : 'Kirim Konfirmasi Tanda Kasih'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
