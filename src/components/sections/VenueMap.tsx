import React, { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Check, Compass, Copy, LocateFixed, MapPin, Navigation } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import {
  buildGoogleMapsDirectionsUrl,
  formatCoordinatesLabel,
  type InvitationSettingsData,
} from '../../utils/weddingLogic';

const ORIGIN_PRESETS = [
  { label: 'Kota Sukabumi', query: 'Kota Sukabumi, Jawa Barat' },
  { label: 'Palabuhanratu', query: 'Palabuhanratu, Sukabumi, Jawa Barat' },
  { label: 'Exit Tol Parungkuda', query: 'Gerbang Tol Parungkuda, Sukabumi' },
];

interface RouteDetails {
  distanceMeters: number;
  durationMillis: number;
}

type ComputeRoutesPromise = ReturnType<typeof google.maps.routes.Route.computeRoutes>;

function RouteOverlay({
  origin,
  travelMode,
  onRouteResult,
  onQuotaExceeded,
}: {
  origin: string | null;
  travelMode: 'DRIVING' | 'TWO_WHEELER';
  onRouteResult: (details: RouteDetails | null, error: string | null, loading: boolean) => void;
  onQuotaExceeded: () => void;
}) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: ComputeRoutesPromise } | null>(null);
  const onRouteResultRef = useRef(onRouteResult);
  const onQuotaExceededRef = useRef(onQuotaExceeded);

  useEffect(() => {
    onRouteResultRef.current = onRouteResult;
    onQuotaExceededRef.current = onQuotaExceeded;
  });

  const originKey = origin ? origin.trim() : '';

  useEffect(() => {
    if (!originKey) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;
      inFlightRef.current = null;
      onRouteResultRef.current(null, null, false);
      return;
    }

    if (!routesLib || !map) return;

    const { lat, lng } = WEDDING_CONFIG.location;
    const requestKey = `${originKey}->${lat},${lng}:${travelMode}`;
    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    const reusesInFlight = inFlightRef.current?.key === requestKey;
    let activePromise: ComputeRoutesPromise;

    if (reusesInFlight && inFlightRef.current) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      activePromise = routesLib.Route.computeRoutes({
        origin: originKey,
        destination: { lat, lng },
        travelMode: travelMode as google.maps.TravelModeString,
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      });
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    onRouteResultRef.current(null, null, true);

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;

        if (!routes || routes.length === 0) {
          onRouteResultRef.current(null, 'Rute tidak ditemukan dari lokasi tersebut.', false);
          return;
        }

        const primaryRoute = routes[0];
        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor: '#2B4031',
            strokeWeight: 5,
            strokeOpacity: 0.85,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport);
        }

        onRouteResultRef.current(
          {
            distanceMeters: primaryRoute.distanceMeters ?? 0,
            durationMillis: primaryRoute.durationMillis ?? 0,
          },
          null,
          false,
        );
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          onQuotaExceededRef.current();
        }
        onRouteResultRef.current(
          null,
          'Pratinjau rute tidak tersedia untuk titik awal tersebut. Silakan gunakan tombol Buka di Google Maps.',
          false,
        );
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, originKey, travelMode]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

function VenueMarkerWithInfo({
  venueName,
  address,
}: {
  venueName: string;
  address: string;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const { lat, lng } = WEDDING_CONFIG.location;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat, lng }}
        title={venueName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#2B4031" borderColor="#A48342" glyphColor="#F7F3EA" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={220} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-0.5 text-[#232B24]">
            <p className="font-semibold text-xs leading-snug">{venueName}</p>
            <p className="mt-0.5 text-[11px] text-stone-600 leading-snug">{address}</p>
            <p className="mt-1 font-mono text-[10px] text-[#5E7351]">
              {formatCoordinatesLabel(lat, lng)}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapCenterController({ resetTrigger }: { resetTrigger: number }) {
  const map = useMap();

  useEffect(() => {
    if (resetTrigger === 0 || !map) return;
    map.panTo({ lat: WEDDING_CONFIG.location.lat, lng: WEDDING_CONFIG.location.lng });
    map.setZoom(WEDDING_CONFIG.location.zoom);
  }, [map, resetTrigger]);

  return null;
}

interface VenueMapProps {
  settings: InvitationSettingsData | null;
  onQuotaExceeded: () => void;
}

export function VenueMap({ settings, onQuotaExceeded }: VenueMapProps) {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';
  const [originInput, setOriginInput] = useState('');
  const [activeOrigin, setActiveOrigin] = useState<string | null>(null);
  const [travelMode, setTravelMode] = useState<'DRIVING' | 'TWO_WHEELER'>('DRIVING');
  const [routeSummary, setRouteSummary] = useState<RouteDetails | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [mapReadyToMount, setMapReadyToMount] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapReadyToMount) return;
    if (typeof IntersectionObserver === 'undefined') {
      setMapReadyToMount(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapReadyToMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '700px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mapReadyToMount]);

  const liveVenueName = settings?.venueName?.trim() || WEDDING_CONFIG.location.venueName;
  const liveVenueAddress = settings?.venueAddress?.trim() || WEDDING_CONFIG.location.address;

  const externalDirectionsUrl = buildGoogleMapsDirectionsUrl(
    WEDDING_CONFIG.location.lat,
    WEDDING_CONFIG.location.lng,
    activeOrigin ?? undefined,
  );

  const handleCopyCoordinates = async () => {
    const coordText = formatCoordinatesLabel(
      WEDDING_CONFIG.location.lat,
      WEDDING_CONFIG.location.lng,
    );
    try {
      await navigator.clipboard.writeText(coordText);
      setCopiedCoords(true);
      window.setTimeout(() => setCopiedCoords(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleResetMapAndRoute = () => {
    setOriginInput('');
    setActiveOrigin(null);
    setRouteSummary(null);
    setRouteError(null);
    setRouteLoading(false);
    setResetTrigger((n) => n + 1);
  };

  return (
    <section
      id={WEDDING_CONFIG.sections.location.id}
      aria-label="Peta Lokasi dan Petunjuk Arah"
      className="py-20 sm:py-28 px-6 bg-[#F7F3EA] border-t border-[#2B4031]/12"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2B4031]/15 pb-5">
          <div className="space-y-1.5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5E7351]">Peta Lokasi</p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#2B4031]">
              Navigasi Menuju Lokasi Acara
            </h2>
            <p className="text-sm text-[#4D574C]">
              {liveVenueName} — {liveVenueAddress}
            </p>
            <p className="font-mono text-xs text-[#6D7366]">
              Koordinat: {formatCoordinatesLabel(WEDDING_CONFIG.location.lat, WEDDING_CONFIG.location.lng)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyCoordinates}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-2.5 border border-[#2B4031]/25 bg-[#FBF9F4] text-xs font-medium text-[#2B4031] hover:border-[#2B4031] transition-colors cursor-pointer"
            >
              {copiedCoords ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#5E7351]" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Koordinat</span>
                </>
              )}
            </button>

            <a
              href={externalDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-5 py-2.5 bg-[#2B4031] text-[#F7F3EA] text-xs font-medium hover:bg-[#38523F] transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Buka di Google Maps</span>
            </a>
          </div>
        </div>

        {/* Route Planner Controls */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!originInput.trim()) return;
            setActiveOrigin(originInput.trim());
          }}
          className="space-y-3"
        >
          <div className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="origin-route-input" className="sr-only">
              Lokasi Keberangkatan Anda
            </label>
            <input
              id="origin-route-input"
              type="text"
              value={originInput}
              onChange={(e) => setOriginInput(e.target.value)}
              placeholder="Cek rute dari lokasi Anda (mis. Kota Sukabumi)"
              className="flex-1 border border-[#2B4031]/22 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#232B24] placeholder:text-[#8E9386] focus:border-[#2B4031] focus:outline-none"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setTravelMode((m) => (m === 'DRIVING' ? 'TWO_WHEELER' : 'DRIVING'))
                }
                className="whitespace-nowrap shrink-0 px-3 py-2.5 border border-[#2B4031]/22 bg-[#FBF9F4] text-xs font-medium text-[#2B4031] hover:border-[#2B4031] transition-colors cursor-pointer"
              >
                {travelMode === 'DRIVING' ? 'Mobil' : 'Motor'}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-4 py-2.5 border border-[#2B4031] text-xs font-medium text-[#2B4031] hover:bg-[#2B4031] hover:text-[#F7F3EA] transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Cek Rute</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#6D7366]">Titik awal:</span>
            {ORIGIN_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setOriginInput(preset.query);
                  setActiveOrigin(preset.query);
                }}
                className={`whitespace-nowrap shrink-0 px-2.5 py-1 text-xs border transition-colors cursor-pointer ${
                  activeOrigin === preset.query
                    ? 'bg-[#2B4031] border-[#2B4031] text-[#F7F3EA]'
                    : 'bg-[#FBF9F4] border-[#2B4031]/20 text-[#394239] hover:border-[#2B4031]'
                }`}
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleResetMapAndRoute}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 py-1 border border-[#2B4031]/25 bg-[#FBF9F4] text-xs text-[#5E7351] hover:border-[#2B4031] transition-colors cursor-pointer"
            >
              <LocateFixed className="w-3 h-3" />
              <span>Pusatkan Lokasi</span>
            </button>
          </div>
        </form>

        {routeLoading && (
          <p className="text-xs text-[#5E7351]">Menghitung rute menuju lokasi acara...</p>
        )}
        {routeError && <p className="text-xs text-[#8C4A32]">{routeError}</p>}
        {routeSummary && (
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#2B4031] border border-[#2B4031]/20 bg-[#FBF9F4] px-3.5 py-2.5">
            <span>
              Jarak tempuh:{' '}
              <strong className="font-mono tabular-nums">
                {(routeSummary.distanceMeters / 1000).toFixed(1)} km
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Estimasi waktu:{' '}
              <strong className="font-mono tabular-nums">
                {Math.max(1, Math.round(routeSummary.durationMillis / 60000))} menit
              </strong>
            </span>
          </div>
        )}

        <div
          ref={mapContainerRef}
          className="relative w-full h-[360px] sm:h-[420px] border border-[#2B4031]/20 bg-[#EDE6D8] overflow-hidden"
        >
          {apiKey && mapReadyToMount ? (
            <APIProvider apiKey={apiKey} libraries={['marker', 'routes']} language="id" region="ID">
              <GoogleMap
                mapId="DEMO_MAP_ID"
                defaultCenter={{
                  lat: WEDDING_CONFIG.location.lat,
                  lng: WEDDING_CONFIG.location.lng,
                }}
                defaultZoom={WEDDING_CONFIG.location.zoom}
                gestureHandling="greedy"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              >
                <VenueMarkerWithInfo venueName={liveVenueName} address={liveVenueAddress} />
                <MapCenterController resetTrigger={resetTrigger} />
                <RouteOverlay
                  origin={activeOrigin}
                  travelMode={travelMode}
                  onRouteResult={(details, err, loading) => {
                    setRouteSummary(details);
                    setRouteError(err);
                    setRouteLoading(loading);
                  }}
                  onQuotaExceeded={onQuotaExceeded}
                />
              </GoogleMap>
            </APIProvider>
          ) : apiKey ? (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center space-y-2">
              <MapPin className="w-6 h-6 text-[#5E7351]" />
              <p className="font-display text-xl text-[#2B4031]">Memuat Peta Lokasi Acara...</p>
              <p className="font-mono text-xs text-[#6D7366]">
                {formatCoordinatesLabel(WEDDING_CONFIG.location.lat, WEDDING_CONFIG.location.lng)}
              </p>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center space-y-3">
              <MapPin className="w-7 h-7 text-[#2B4031]" />
              <p className="font-display text-2xl text-[#2B4031]">{liveVenueName}</p>
              <p className="font-mono text-xs text-[#5E7351]">
                {formatCoordinatesLabel(WEDDING_CONFIG.location.lat, WEDDING_CONFIG.location.lng)}
              </p>
              <a
                href={externalDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#2B4031] text-[#F7F3EA] text-xs font-medium"
              >
                Buka Navigasi Google Maps
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
