import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, LocateFixed, MapPin } from 'lucide-react';
import { COMPANY } from '../data/company';

interface ResolvedLocation {
  lat: number;
  lng: number;
  formattedAddress: string;
}

const DEFAULT_FALLBACK_VIEWPORT = {
  lat: 22.69,
  lng: 88.39,
};

const OPEN_IN_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY.mapQuery,
)}`;

function SodepurMapContent() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const inFlightRef = useRef(false);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!placesLib || fetchedRef.current || inFlightRef.current) return;

    let cancelled = false;
    inFlightRef.current = true;

    const searchLocation = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: 'Sodepur, Kolkata, West Bengal 700110, India',
          fields: ['displayName', 'formattedAddress', 'location'],
          language: 'en',
          region: 'IN',
          maxResultCount: 1,
        });

        if (cancelled) return;
        fetchedRef.current = true;

        const firstPlace = places?.[0];
        if (firstPlace?.location) {
          const lat = firstPlace.location.lat();
          const lng = firstPlace.location.lng();
          const formattedAddress =
            firstPlace.formattedAddress || 'Sodepur, Kolkata, West Bengal 700110';
          setResolved({ lat, lng, formattedAddress });
          if (map) {
            map.setCenter({ lat, lng });
            map.setZoom(14);
          }
        } else {
          setLookupError('Could not pin the exact office address automatically.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        fetchedRef.current = true;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('OVER_QUERY_LIMIT')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Map pin lookup unavailable right now.');
      } finally {
        inFlightRef.current = false;
      }
    };

    searchLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  const handleRecenter = useCallback(() => {
    if (!map) return;
    if (resolved) {
      map.panTo({ lat: resolved.lat, lng: resolved.lng });
      map.setZoom(15);
    } else {
      map.panTo(DEFAULT_FALLBACK_VIEWPORT);
      map.setZoom(13);
    }
  }, [map, resolved]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="h-[260px] w-full rounded-3xl border border-slate-700 bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-7 h-7 text-amber-400 mb-2" />
        <p className="text-sm font-medium text-slate-200">Interactive map unavailable right now</p>
        <p className="text-xs text-slate-400 mt-1 max-w-xs">{COMPANY.address}</p>
        <a
          href={OPEN_IN_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-navy-950 bg-amber-500 rounded-full hover:bg-amber-400 transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[260px] w-full rounded-3xl overflow-hidden border border-slate-700 bg-slate-900">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={DEFAULT_FALLBACK_VIEWPORT}
        defaultZoom={12}
        gestureHandling="greedy"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={false}
        style={{ width: '100%', height: '100%' }}
      >
        {resolved && (
          <>
            <AdvancedMarker
              ref={markerRef}
              position={{ lat: resolved.lat, lng: resolved.lng }}
              title={COMPANY.shortName}
              onClick={() => setInfoOpen(true)}
            >
              <Pin background="#b45309" borderColor="#fef3c7" glyphColor="#ffffff" />
            </AdvancedMarker>

            {infoOpen && marker && (
              <InfoWindow
                anchor={marker}
                maxWidth={260}
                onCloseClick={() => setInfoOpen(false)}
              >
                <div className="p-1 text-slate-900">
                  <p className="text-xs font-bold leading-snug">{COMPANY.shortName}</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{COMPANY.address}</p>
                  <a
                    href={OPEN_IN_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-amber-800 hover:underline"
                  >
                    Get directions
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </GoogleMap>

      {/* Map controls overlay */}
      <div className="absolute bottom-3 left-3 flex items-center gap-2 z-10">
        <button
          type="button"
          onClick={handleRecenter}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-900 bg-white/95 border border-slate-300 rounded-full shadow-sm hover:bg-white transition-colors cursor-pointer"
          aria-label="Center map on Sodepur office"
        >
          <LocateFixed className="w-3.5 h-3.5 text-amber-700" />
          Sodepur
        </button>
        <a
          href={OPEN_IN_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-900 bg-white/95 border border-slate-300 rounded-full shadow-sm hover:bg-white transition-colors"
        >
          Open Map
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {lookupError && (
        <div className="absolute top-2.5 left-2.5 right-2.5 bg-slate-900/90 text-slate-100 text-xs px-3.5 py-1.5 rounded-full border border-slate-700 pointer-events-none">
          {lookupError}
        </div>
      )}
    </div>
  );
}

export function SodepurMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="h-[260px] w-full rounded-3xl border border-slate-700 bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-7 h-7 text-amber-400 mb-2" />
        <p className="text-sm font-medium text-slate-200">Sodepur, Kolkata Office</p>
        <p className="text-xs text-slate-400 mt-1 max-w-xs">{COMPANY.address}</p>
        <a
          href={OPEN_IN_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-navy-950 bg-amber-500 rounded-md hover:bg-amber-400 transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['places', 'marker']}
      language="en"
      region="IN"
    >
      <SodepurMapContent />
    </APIProvider>
  );
}
