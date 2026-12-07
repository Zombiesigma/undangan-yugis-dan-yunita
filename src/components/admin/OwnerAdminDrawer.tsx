import React, { useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  LogIn,
  LogOut,
  X,
} from 'lucide-react';
import { auth } from '../../firebase';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import { saveInvitationSettingsToFirestore } from '../../utils/firestoreService';
import type { InvitationSettingsData } from '../../utils/weddingLogic';

interface OwnerAdminDrawerProps {
  open: boolean;
  onClose: () => void;
  settings: InvitationSettingsData | null;
}

export function OwnerAdminDrawer({
  open,
  onClose,
  settings,
}: OwnerAdminDrawerProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authError, setAuthError] = useState<string | null>(null);

  // Settings form state
  const [groomParents, setGroomParents] = useState('');
  const [groomOrigin, setGroomOrigin] = useState('');
  const [brideParents, setBrideParents] = useState('');
  const [brideOrigin, setBrideOrigin] = useState('');
  const [venueName, setVenueName] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [akadTime, setAkadTime] = useState('');
  const [resepsiTime, setResepsiTime] = useState('');
  const [dressCode, setDressCode] = useState('');
  const [guestEtiquette, setGuestEtiquette] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsFeedback, setSettingsFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (current) => {
      setUser(current);
    });
    return unsub;
  }, []);

  useEffect(() => {
    setGroomParents(settings?.groomParents ?? '');
    setGroomOrigin(settings?.groomOrigin ?? '');
    setBrideParents(settings?.brideParents ?? '');
    setBrideOrigin(settings?.brideOrigin ?? '');
    setVenueName(settings?.venueName ?? '');
    setVenueAddress(settings?.venueAddress ?? '');
    setAkadTime(settings?.akadTime ?? '');
    setResepsiTime(settings?.resepsiTime ?? '');
    setDressCode(settings?.dressCode ?? '');
    setGuestEtiquette(settings?.guestEtiquette ?? '');
    setAudioUrl(settings?.audioUrl ?? '');
  }, [settings]);

  if (!open) return null;

  const isOwner = user?.email?.toLowerCase() === WEDDING_CONFIG.ownerEmail.toLowerCase();

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      const providerObj = new GoogleAuthProvider();
      await signInWithPopup(auth, providerObj);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal masuk dengan Google.';
      setAuthError(msg);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsFeedback(null);
    setSavingSettings(true);
    const res = await saveInvitationSettingsToFirestore({
      groomParents,
      groomOrigin,
      brideParents,
      brideOrigin,
      venueName,
      venueAddress,
      akadTime,
      resepsiTime,
      dressCode,
      guestEtiquette,
      audioUrl,
    });
    setSavingSettings(false);
    if (res.ok) {
      setSettingsFeedback({
        type: 'success',
        text: 'Pengaturan undangan berhasil disimpan ke Firestore.',
      });
    } else {
      setSettingsFeedback({
        type: 'error',
        text: res.error ?? 'Gagal menyimpan pengaturan undangan.',
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kelola Pengaturan Undangan Firebase Firestore"
      className="fixed inset-0 z-50 flex justify-end bg-[#1D2B21]/45"
    >
      <div className="relative w-full max-w-xl h-full overflow-y-auto bg-[#F7F3EA] border-l border-[#2B4031]/20 p-6 sm:p-8 space-y-8 text-[#232B24]">
        <div className="flex items-start justify-between gap-4 border-b border-[#2B4031]/15 pb-4">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E7351]">
              Firebase Firestore Live Manager
            </p>
            <h2 className="font-display text-3xl text-[#2B4031] mt-1">Kelola Info Undangan</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel pengelola"
            className="p-2 border border-[#2B4031]/20 text-[#2B4031] hover:bg-[#2B4031] hover:text-[#F7F3EA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Auth Status */}
        <div className="border border-[#2B4031]/18 bg-[#FBF9F4] p-4 space-y-3">
          {user ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs space-y-0.5">
                <p className="font-medium text-[#2B4031]">Masuk sebagai: {user.email}</p>
                <p className="text-[#5E7351]">
                  {isOwner
                    ? 'Akun pengelola terverifikasi.'
                    : `Catatan: Akun pengelola sesuai rules adalah ${WEDDING_CONFIG.ownerEmail}.`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOut(auth)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#2B4031]/25 text-xs text-[#2B4031] hover:border-[#2B4031] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#5C4736] leading-relaxed flex-1">
                Masuk dengan akun Google pengelola ({WEDDING_CONFIG.ownerEmail}) untuk mengubah
                informasi mempelai, lokasi, atau audio undangan di Firestore.
              </p>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-4 py-2 bg-[#2B4031] text-[#F7F3EA] text-xs font-medium hover:bg-[#38523F] cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Masuk Google</span>
              </button>
            </div>
          )}
          {authError && <p className="text-xs text-[#8C4A32]">{authError}</p>}
        </div>

        {/* Dynamic Invitation Info Settings */}
        <div className="space-y-4">
          <h3 className="font-display text-2xl text-[#2B4031]">
            Pengaturan Dinamis Undangan &amp; Audio
          </h3>
          <form onSubmit={handleSaveSettings} className="space-y-3 border border-[#2B4031]/18 bg-[#FBF9F4] p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="set-gp" className="block text-xs font-medium mb-1">
                  Orang Tua Yugis
                </label>
                <input
                  id="set-gp"
                  type="text"
                  value={groomParents}
                  onChange={(e) => setGroomParents(e.target.value)}
                  placeholder="Putra dari Bapak ... & Ibu ..."
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="set-go" className="block text-xs font-medium mb-1">
                  Kota Asal Yugis
                </label>
                <input
                  id="set-go"
                  type="text"
                  value={groomOrigin}
                  onChange={(e) => setGroomOrigin(e.target.value)}
                  placeholder="Kabupaten / Kota"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="set-bp" className="block text-xs font-medium mb-1">
                  Orang Tua Yunita
                </label>
                <input
                  id="set-bp"
                  type="text"
                  value={brideParents}
                  onChange={(e) => setBrideParents(e.target.value)}
                  placeholder="Putri dari Bapak ... & Ibu ..."
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="set-bo" className="block text-xs font-medium mb-1">
                  Kota Asal Yunita
                </label>
                <input
                  id="set-bo"
                  type="text"
                  value={brideOrigin}
                  onChange={(e) => setBrideOrigin(e.target.value)}
                  placeholder="Kabupaten / Kota"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="set-venue" className="block text-xs font-medium mb-1">
                Nama Tempat Acara
              </label>
              <input
                id="set-venue"
                type="text"
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                placeholder="Nama pendopo / gedung / kediaman"
                className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label htmlFor="set-addr" className="block text-xs font-medium mb-1">
                Alamat Lengkap Acara
              </label>
              <input
                id="set-addr"
                type="text"
                value={venueAddress}
                onChange={(e) => setVenueAddress(e.target.value)}
                placeholder="Jalan, Kecamatan, Kabupaten, Jawa Barat"
                className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="set-akad" className="block text-xs font-medium mb-1">
                  Jam Akad Nikah
                </label>
                <input
                  id="set-akad"
                  type="text"
                  value={akadTime}
                  onChange={(e) => setAkadTime(e.target.value)}
                  placeholder="08.00 – 10.00 WIB"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="set-resepsi" className="block text-xs font-medium mb-1">
                  Jam Resepsi
                </label>
                <input
                  id="set-resepsi"
                  type="text"
                  value={resepsiTime}
                  onChange={(e) => setResepsiTime(e.target.value)}
                  placeholder="11.00 – 14.00 WIB"
                  className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="set-dress" className="block text-xs font-medium mb-1">
                Dress Code / Nuansa Busana
              </label>
              <input
                id="set-dress"
                type="text"
                value={dressCode}
                onChange={(e) => setDressCode(e.target.value)}
                placeholder="Busana sopan / adat Sunda / earth tone"
                className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label htmlFor="set-etiquette" className="block text-xs font-medium mb-1">
                Catatan &amp; Panduan Tamu
              </label>
              <textarea
                id="set-etiquette"
                rows={2}
                value={guestEtiquette}
                onChange={(e) => setGuestEtiquette(e.target.value)}
                placeholder="Informasi parkir, ketepatan waktu, dan protokol acara"
                className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label htmlFor="set-audio" className="block text-xs font-medium mb-1">
                URL File Audio MP3 (Opsional — default /assets/audio/backsound.mp3)
              </label>
              <input
                id="set-audio"
                type="text"
                value={audioUrl}
                onChange={(e) => setAudioUrl(e.target.value)}
                placeholder="/assets/audio/backsound.mp3 atau URL https://..."
                className="w-full border border-[#2B4031]/22 bg-[#F7F3EA] px-3 py-2 text-sm"
              />
            </div>

            {settingsFeedback && (
              <div
                className={`flex items-start gap-2 border px-3 py-2 text-xs ${
                  settingsFeedback.type === 'success'
                    ? 'bg-[#EDF0E6] border-[#5E7351]/40 text-[#2B4031]'
                    : 'bg-[#F8EAE6] border-[#9E5242]/40 text-[#6F2D21]'
                }`}
              >
                {settingsFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{settingsFeedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={savingSettings}
              className="px-4 py-2 bg-[#2B4031] text-[#F7F3EA] text-xs font-medium hover:bg-[#38523F] disabled:opacity-60 cursor-pointer"
            >
              {savingSettings ? 'Menyimpan...' : 'Simpan Pengaturan Undangan'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OwnerAdminDrawer;
