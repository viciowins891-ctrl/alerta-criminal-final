import React, { useState, useCallback, useRef } from 'react';
import { TopBar } from '../components/TopBar';
import Map, { Source, Layer, Marker, GeolocateControl } from 'react-map-gl/mapbox';
import { Navigation, MapPin, ShieldCheck, AlertTriangle, LocateFixed } from 'lucide-react';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

// Mock route data
const routeData = {
  type: 'Feature',
  properties: {},
  geometry: {
    type: 'LineString',
    coordinates: [
      [-46.6333, -23.5505],
      [-46.6350, -23.5550],
      [-46.6400, -23.5600]
    ]
  }
};

export function RoutePage() {
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [viewState, setViewState] = useState({
    longitude: -46.6366,
    latitude: -23.5552,
    zoom: 14.5,
    pitch: 60,
    bearing: -20
  });

  const geoControlRef = useRef<mapboxgl.GeolocateControl>(null);

  const triggerGPS = () => {
    if (geoControlRef.current) {
      geoControlRef.current.trigger();
    } else {
      setGeoError("Controle de GPS ainda não carregou. Tente novamente em alguns segundos.");
    }
  };

  const onMapLoad = useCallback((event: any) => {
    const map = event.target;
    
    const initMap = () => {
      if (map.isStyleLoaded()) {
        try {
          map.setConfigProperty('basemap', 'lightPreset', 'night');
        } catch (e) {
          console.error("Failed to set map config property:", e);
        } finally {
          setIsMapLoaded(true);
        }
      } else {
        setTimeout(initMap, 100);
      }
    };

    initMap();
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-900 relative">
      <TopBar title="Planejador de Rota Segura" />
      
      {/* Inputs */}
      <div className="absolute top-16 left-4 right-4 z-10 bg-slate-800 p-4 rounded-2xl shadow-lg border border-slate-700 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
          <input 
            type="text" 
            placeholder="Origem" 
            defaultValue="Minha Localização"
            className="flex-1 bg-slate-900 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-500"
          />
        </div>
        <div className="flex items-center gap-3">
          <MapPin size={12} className="text-red-500 drop-shadow-[0_0_8px_rgba(248,113,113,0.8)]" />
          <input 
            type="text" 
            placeholder="Destino" 
            defaultValue="Av. Paulista, 1578"
            className="flex-1 bg-slate-900 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-500"
          />
        </div>
      </div>

      {/* Error Toast */}
      {geoError && (
        <div className="absolute top-36 left-4 right-4 z-50 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-md animate-fade-in">
          <p className="font-bold">Erro de GPS</p>
          <p className="text-sm">{geoError}</p>
        </div>
      )}

      {/* Map */}
      <div className="flex-1 relative">
        <Map
          {...viewState}
          onMove={evt => setViewState(evt.viewState)}
          onLoad={onMapLoad}
          mapStyle="mapbox://styles/mapbox/standard"
          mapboxAccessToken={MAPBOX_TOKEN}
          style={{ width: '100%', height: '100%' }}
        >
          <GeolocateControl 
            ref={geoControlRef}
            positionOptions={{ enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }}
            trackUserLocation={true}
            showUserHeading={true}
            position="bottom-right"
            style={{ display: 'none' }} // Hide native control
            onError={(error) => {
              console.error('Geolocation error:', error);
              let errorMessage = 'Erro desconhecido ao buscar localização.';
              if (error.code === 1) errorMessage = 'Permissão negada. Autorize o uso do GPS no seu navegador/celular.';
              if (error.code === 2) errorMessage = 'Sinal de GPS indisponível no momento.';
              if (error.code === 3) errorMessage = 'Tempo limite excedido ao buscar GPS.';
              setGeoError(errorMessage);
              setTimeout(() => setGeoError(null), 6000);
            }}
          />

          {isMapLoaded && (
            <Source type="geojson" data={routeData as any}>
              <Layer
                id="route-layer"
                type="line"
                paint={{
                  'line-color': '#34D399', // Emerald 400 for glowing safe route
                  'line-width': 6,
                  'line-opacity': 0.9,
                }}
              />
            </Source>
          )}

          <Marker longitude={-46.6400} latitude={-23.5600} anchor="bottom">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gray-900/90 backdrop-blur-sm rounded-full border-2 border-red-400 shadow-[0_0_15px_rgba(248,113,113,0.6)] flex items-center justify-center">
                <MapPin size={20} className="text-red-400" />
              </div>
              <span className="mt-1.5 text-[10px] font-medium text-gray-200 drop-shadow-md bg-gray-900/80 px-2 py-0.5 rounded-md backdrop-blur-sm border border-gray-700">
                Destino
              </span>
            </div>
          </Marker>
        </Map>

        {/* Custom GPS Button */}
        <button 
          onClick={triggerGPS}
          className="absolute bottom-6 right-4 bg-slate-800 text-blue-400 p-3 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.3)] border border-slate-700 hover:bg-slate-700 transition-colors flex items-center justify-center z-10"
          aria-label="Minha Localização"
        >
          <LocateFixed size={24} />
        </button>
      </div>

      {/* Bottom Summary */}
      <div className="bg-slate-800 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.3)] p-5 z-20 border-t border-slate-700">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Rota Segura
              <ShieldCheck size={20} className="text-green-500 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
            </h2>
            <p className="text-sm text-slate-400">15 min (4.2 km)</p>
          </div>
          <div className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-bold uppercase shadow-[0_0_10px_rgba(52,211,153,0.15)]">
            Baixo Risco
          </div>
        </div>
        
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-3 mb-4 flex items-start gap-3">
          <AlertTriangle size={20} className="text-orange-400 shrink-0 mt-0.5" />
          <p className="text-xs text-orange-300 leading-relaxed">
            Evite a Rua Augusta após as 22h. A rota sugerida utiliza vias principais mais iluminadas.
          </p>
        </div>

        <button className="w-full bg-blue-600 text-white font-semibold py-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30">
          <Navigation size={20} />
          Iniciar Navegação
        </button>
      </div>
    </div>
  );
}
