import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WEDDING_CONFIG } from './config/weddingConfig';
import {
  WeddingAudioController,
  type AudioStatusSnapshot,
} from './audio/audioController';
import { WatercolorDefs } from './assets/watercolor/WatercolorDefs';
import { CoverGate } from './components/sections/CoverGate';
import { HeroCountdown } from './components/sections/HeroCountdown';
import { CoupleProfile } from './components/sections/CoupleProfile';
import { EventSchedule } from './components/sections/EventSchedule';
import { VenueMap } from './components/sections/VenueMap';
import { RsvpWishes } from './components/sections/RsvpWishes';
import { LoveStory } from './components/sections/LoveStory';
import { DigitalGift } from './components/sections/DigitalGift';
import { FooterClosing } from './components/sections/FooterClosing';
import { FloatingAudio } from './components/ui/FloatingAudio';
import { BottomNav } from './components/ui/BottomNav';
import { testFirestoreConnection } from './firebase';
import {
  addGiftConfirmationToFirestore,
  addRsvpToFirestore,
  addWishToFirestore,
  subscribeInvitationSettings,
  subscribeRsvps,
  subscribeWishes,
} from './utils/firestoreService';
import {
  computeRsvpStats,
  parseGuestNameFromSearch,
  type EventSession,
  type InvitationSettingsData,
  type RsvpEntry,
  type RsvpStatus,
  type WishEntry,
} from './utils/weddingLogic';

const OwnerAdminDrawer = lazy(() => import('./components/admin/OwnerAdminDrawer'));

export default function App() {
  const searchParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isAutostart = searchParams?.get('autostart') === '1';
  const isAdminMode = searchParams?.get('mode') === 'admin';
  const guestName = useMemo(
    () =>
      typeof window !== 'undefined' ? parseGuestNameFromSearch(window.location.search) : null,
    [],
  );

  const [opened, setOpened] = useState(isAutostart || isAdminMode);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ownerDrawerOpen, setOwnerDrawerOpen] = useState(isAdminMode);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Live Firestore states — zero dummy/seed data
  const [rsvps, setRsvps] = useState<RsvpEntry[]>([]);
  const [rsvpError, setRsvpError] = useState<string | null>(null);

  const [wishes, setWishes] = useState<WishEntry[]>([]);
  const [wishesLoading, setWishesLoading] = useState(true);
  const [wishesError, setWishesError] = useState<string | null>(null);

  const [settings, setSettings] = useState<InvitationSettingsData | null>(null);

  const [audioStatus, setAudioStatus] = useState<AudioStatusSnapshot>({
    playing: false,
    muted: false,
    mode: 'idle',
    errorMessage: null,
  });

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioControllerRef = useRef<WeddingAudioController | null>(null);

  useEffect(() => {
    const controller = new WeddingAudioController();
    controller.attachElement(audioElRef.current);
    audioControllerRef.current = controller;
    return () => {
      controller.dispose();
      audioControllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    audioControllerRef.current?.setCustomAudioSrc(settings?.audioUrl);
  }, [settings?.audioUrl]);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  // Real-time Firebase Firestore subscriptions gated by connection & rules check
  useEffect(() => {
    let active = true;
    const unsubs: Array<() => void> = [];

    const fallbackTimer = window.setTimeout(() => {
      if (!active) return;
      setWishesLoading(false);
    }, 4500);

    void testFirestoreConnection().then((status) => {
      if (!active) return;

      if (!status.connected && status.errorMessage) {
        setWishesLoading(false);
        setRsvpError(status.errorMessage);
        setWishesError(status.errorMessage);
        return;
      }

      unsubs.push(
        subscribeRsvps(
          (items) => {
            setRsvps(items);
            setRsvpError(null);
          },
          (err) => {
            setRsvpError(err);
          },
        ),
      );

      unsubs.push(
        subscribeWishes(
          (items) => {
            setWishes(items);
            setWishesLoading(false);
            setWishesError(null);
          },
          (err) => {
            setWishesLoading(false);
            setWishesError(err);
          },
        ),
      );

      unsubs.push(
        subscribeInvitationSettings((data) => {
          setSettings(data);
        }),
      );
    });

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
      unsubs.forEach((fn) => fn());
    };
  }, []);

  const rsvpStats = useMemo(() => computeRsvpStats(rsvps), [rsvps]);

  const handleOpenInvitation = useCallback(() => {
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (audioControllerRef.current) {
      void audioControllerRef.current.startAfterInteraction().then((snap) => {
        setAudioStatus(snap);
      });
    }
  }, []);

  const handleToggleAudio = async () => {
    if (!audioControllerRef.current) return;
    const snap = await audioControllerRef.current.toggleMuteOrPlay();
    setAudioStatus(snap);
  };

  const handleReplayCover = () => {
    setOpened(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitRsvp = async (payload: {
    name: string;
    status: RsvpStatus;
    guestCount: number;
    eventSession: EventSession;
    note: string;
  }) => {
    return addRsvpToFirestore(payload);
  };

  const handleSubmitWish = async (payload: {
    author: string;
    relation: string;
    message: string;
  }) => {
    return addWishToFirestore(payload);
  };

  const handleSubmitGiftConfirmation = async (payload: {
    senderName: string;
    targetLabel: string;
    amountOrItem: string;
    note: string;
  }) => {
    return addGiftConfirmationToFirestore(payload);
  };

  const desktopNavItems = [
    WEDDING_CONFIG.sections.couple,
    WEDDING_CONFIG.sections.schedule,
    WEDDING_CONFIG.sections.location,
    WEDDING_CONFIG.sections.rsvp,
    WEDDING_CONFIG.sections.gift,
  ];

  const mobileMenuItems = [
    WEDDING_CONFIG.sections.hero,
    WEDDING_CONFIG.sections.couple,
    WEDDING_CONFIG.sections.schedule,
    WEDDING_CONFIG.sections.location,
    WEDDING_CONFIG.sections.rsvp,
    WEDDING_CONFIG.sections.story,
    WEDDING_CONFIG.sections.gift,
    WEDDING_CONFIG.sections.closing,
  ];

  const audioActive = audioStatus.playing && !audioStatus.muted;
  const resolvedAudioSrc = settings?.audioUrl?.trim() || WEDDING_CONFIG.audio.src;

  return (
    <div
      data-app-state={opened ? 'invitation-opened' : 'cover-closed'}
      className="min-h-screen bg-[#F7F3EA] text-[#232B24] overflow-x-hidden"
    >
      <WatercolorDefs />
      <audio ref={audioElRef} src={resolvedAudioSrc} preload="none" loop />

      {/* Google Maps Demo Key Quota Banner */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Minimal Sticky Top Navigation after Cover Opened */}
      {opened && (
        <header className="sticky top-0 z-30 border-b border-[#2B4031]/12 bg-[#F7F3EA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
            <a
              href={`#${WEDDING_CONFIG.sections.hero.id}`}
              className="font-display text-xl sm:text-2xl font-medium tracking-wide text-[#2B4031] whitespace-nowrap shrink-0"
            >
              {WEDDING_CONFIG.couple.displayPair}
            </a>

            <nav
              aria-label="Navigasi utama undangan"
              className="hidden md:flex items-center gap-6 text-sm text-[#4D574C]"
            >
              {desktopNavItems.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="hover:text-[#2B4031] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {sec.navLabel}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={`#${WEDDING_CONFIG.sections.rsvp.id}`}
                className="whitespace-nowrap shrink-0 px-3.5 sm:px-4 py-2 bg-[#2B4031] text-[#F7F3EA] text-xs font-medium hover:bg-[#38523F] transition-colors"
              >
                Konfirmasi RSVP
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-section-nav"
                aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                className="md:hidden inline-flex items-center justify-center p-2 border border-[#2B4031]/25 text-[#2B4031] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              id="mobile-section-nav"
              aria-label="Daftar lengkap bagian undangan"
              className="md:hidden border-t border-[#2B4031]/12 bg-[#F2ECE0] px-6 py-3 grid grid-cols-2 gap-2.5 text-sm text-[#2B4031]"
            >
              {mobileMenuItems.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 hover:underline underline-offset-4"
                >
                  {sec.navLabel}
                </a>
              ))}
            </nav>
          )}
        </header>
      )}

      {/* Top-right obvious audio toggle once invitation is open */}
      {opened && <FloatingAudio active={audioActive} onToggle={handleToggleAudio} />}

      <main>
        {!opened ? (
          <CoverGate guestName={guestName} onOpen={handleOpenInvitation} />
        ) : (
          <>
            <HeroCountdown settings={settings} />
            <CoupleProfile settings={settings} />
            <EventSchedule settings={settings} />
            <VenueMap
              settings={settings}
              onQuotaExceeded={() => setQuotaExceeded(true)}
            />
            <RsvpWishes
              stats={rsvpStats}
              rsvpError={rsvpError}
              wishes={wishes}
              wishesLoading={wishesLoading}
              wishesError={wishesError}
              onSubmitRsvp={handleSubmitRsvp}
              onSubmitWish={handleSubmitWish}
            />
            <LoveStory />
            <DigitalGift onSubmitGiftConfirmation={handleSubmitGiftConfirmation} />
          </>
        )}
      </main>

      {opened && (
        <>
          <FooterClosing onReplayCover={handleReplayCover} />
          <BottomNav />
        </>
      )}

      {ownerDrawerOpen && (
        <Suspense fallback={null}>
          <OwnerAdminDrawer
            open={ownerDrawerOpen}
            onClose={() => setOwnerDrawerOpen(false)}
            settings={settings}
          />
        </Suspense>
      )}
    </div>
  );
}
