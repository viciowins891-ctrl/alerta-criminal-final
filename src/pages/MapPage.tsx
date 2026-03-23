import React, { useState, useCallback, useRef } from 'react';
import Map, { Source, Layer, Marker, GeolocateControl, MapRef } from 'react-map-gl/mapbox';
import { Search, Filter, ShieldAlert, Navigation, Building2, Landmark, Coffee, Train, LocateFixed } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

// Mock heatmap data
const heatmapData = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [-46.6333, -23.5505] }, properties: { intensity: 1 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [-46.6350, -23.5520] }, properties: { intensity: 0.8 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [-46.6300, -23.5510] }, properties: { intensity: 0.6 } },
  ]
};

const mockMarkers = [
  { id: 1, lng: -46.6333, lat: -23.5505, icon: Landmark, label: 'Centro Histórico', color: 'blue' },
  { id: 2, lng: -46.6380, lat: -23.5530, icon: Building2, label: 'Edifício Copan', color: 'purple' },
  { id: 3, lng: -46.6310, lat: -23.5480, icon: Train, label: 'Estação Sé', color: 'green' },
  { id: 4, lng: -46.6350, lat: -23.5450, icon: Coffee, label: 'Mercado Municipal', color: 'pink' },
];

const colorStyles: Record<string, string> = {
  blue: "border-blue-400 text-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.6)]",
  green: "border-green-400 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.6)]",
  purple: "border-purple-400 text-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.6)]",
  pink: "border-pink-400 text-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.6)]",
};

export function MapPage() {
  const navigate = useNavigate();
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [viewState, setViewState] = useState({
    longitude: -46.6333,
    latitude: -23.5505,
    zoom: 15.5,
    pitch: 60,
    bearing: -20
  });

  const mapRef = useRef<MapRef>(null);
  const geoControlRef = useRef<mapboxgl.GeolocateControl>(null);
  const userTriggeredRef = useRef(false);

  const triggerGPS = () => {
    if (geoControlRef.current) {
      userTriggeredRef.current = true;
      geoControlRef.current.trigger();
    } else {
      setGeoError("Controle de GPS ainda não carregou. Tente novamente em alguns segundos.");
    }
  };

  const handleGeolocate = useCallback((e: any) => {
    if (mapRef.current && userTriggeredRef.current) {
      mapRef.current.flyTo({
        center: [e.coords.longitude, e.coords.latitude],
        zoom: 18, // Zoom in closer
        pitch: 70, // Tilt for a more tactical 3D view
        duration: 2500, // Smooth transition
        essential: true
      });
      userTriggeredRef.current = false; // Reset so user can manually zoom out later
    }
  }, []);

  const onMapLoad = useCallback(() => {
    setIsMapLoaded(true);
  }, []);

  return (
    <div className="relative w-full h-full bg-slate-900">
      {/* Search Bar Overlay */}
      <div className="absolute top-0 left-0 right-0 p-4 z-10 flex gap-3">
        <div className="flex-1 bg-slate-900/60 backdrop-blur-md rounded-2xl shadow-lg flex items-center px-4 py-3 border border-white/10">
          <Search size={20} className="text-blue-400 mr-3" />
          <input 
            type="text" 
            placeholder="Buscar local ou endereço..." 
            className="flex-1 outline-none bg-transparent text-sm text-white placeholder-slate-400 font-medium"
          />
        </div>
        <button className="bg-slate-900/60 backdrop-blur-md p-3 rounded-2xl shadow-lg text-blue-400 hover:bg-slate-800/80 transition-colors border border-white/10 flex items-center justify-center">
          <Filter size={20} />
        </button>
      </div>

      {/* Error Toast */}
      {geoError && (
        <div className="absolute top-20 left-4 right-4 z-50 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-md animate-fade-in">
          <p className="font-bold">Erro de GPS</p>
          <p className="text-sm">{geoError}</p>
        </div>
      )}

      {/* Map */}
      <Map
        ref={mapRef}
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        onLoad={onMapLoad}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        mapboxAccessToken={MAPBOX_TOKEN}
        style={{ width: '100%', height: '100%' }}
      >
        <GeolocateControl 
          ref={geoControlRef}
          positionOptions={{ enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }}
          trackUserLocation={true}
          showUserHeading={true}
          position="bottom-right"
          style={{ display: 'none' }} // Hide native control, we use custom button
          onGeolocate={handleGeolocate}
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
          <>
            <Source type="geojson" data={heatmapData as any}>
              <Layer
                id="heatmap-layer"
                type="heatmap"
                paint={{
                  'heatmap-weight': ['get', 'intensity'],
                  'heatmap-intensity': 1,
                  'heatmap-color': [
                    'interpolate',
                    ['linear'],
                    ['heatmap-density'],
                    0, 'rgba(0,0,0,0)',
                    0.2, 'rgba(220,38,38,0.2)', // red-600
                    0.4, 'rgba(239,68,68,0.4)', // red-500
                    0.6, 'rgba(248,113,113,0.6)', // red-400
                    0.8, 'rgba(252,165,165,0.8)', // red-300
                    1, 'rgba(254,226,226,1)'    // red-100
                  ],
                  'heatmap-radius': 45,
                  'heatmap-opacity': 0.6
                }}
              />
            </Source>

            {/* 3D Buildings Layer - Lightweight alternative to the 'standard' style */}
            <Layer
              id="3d-buildings"
              source="composite"
              source-layer="building"
              filter={['==', 'extrude', 'true']}
              type="fill-extrusion"
              minzoom={14}
              paint={{
                'fill-extrusion-color': '#1e293b', // slate-800 color to match the dark theme
                'fill-extrusion-height': ['get', 'height'],
                'fill-extrusion-base': ['get', 'min_height'],
                'fill-extrusion-opacity': 0.7
              }}
            />
          </>
        )}

        {/* Custom Glowing Markers */}
        {mockMarkers.map((marker) => {
          const Icon = marker.icon;
          return (
            <Marker key={marker.id} longitude={marker.lng} latitude={marker.lat} anchor="bottom">
              <div className="flex flex-col items-center cursor-pointer hover:scale-110 transition-transform">
                <div className={`w-10 h-10 bg-gray-900/90 backdrop-blur-sm rounded-full border-2 flex items-center justify-center ${colorStyles[marker.color]}`}>
                  <Icon size={18} />
                </div>
                <span className="mt-1.5 text-[10px] font-medium text-gray-200 drop-shadow-md bg-gray-900/80 px-2 py-0.5 rounded-md backdrop-blur-sm border border-gray-700">
                  {marker.label}
                </span>
              </div>
            </Marker>
          );
        })}
      </Map>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-[280px] right-4 flex flex-col gap-4 z-30 items-center">
        <button 
          onClick={triggerGPS}
          className="bg-slate-900/80 backdrop-blur-md text-blue-400 p-3.5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-white/10 hover:bg-slate-800 transition-colors flex items-center justify-center"
          aria-label="Minha Localização"
        >
          <LocateFixed size={24} />
        </button>
        <button 
          onClick={() => navigate('/route')}
          className="bg-blue-600/90 backdrop-blur-md text-white p-3.5 rounded-2xl shadow-[0_0_20px_rgba(37,99,235,0.5)] border border-blue-400/30 hover:bg-blue-500 transition-colors flex items-center justify-center"
          aria-label="Nova Rota"
        >
          <Navigation size={24} />
        </button>
      </div>

      {/* Bottom Sheet Summary */}
      <div className="absolute bottom-0 left-0 right-0 bg-slate-950/80 backdrop-blur-xl rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] p-6 pb-24 z-20 transition-transform transform translate-y-0 border-t border-white/10">
        <div className="w-12 h-1.5 bg-slate-700/50 rounded-full mx-auto mb-6" />
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-black text-white tracking-tight mb-1">Centro Histórico</h2>
            <p className="text-sm text-slate-400 font-medium">Nível de Risco: <span className="text-red-500 font-bold drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">Alto</span></p>
          </div>
          <div className="bg-slate-900/50 border border-white/5 rounded-xl p-2 text-center min-w-[4rem]">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Alertas</p>
            <p className="text-xl font-black text-red-500 leading-none">12</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/report')}
            className="flex-1 bg-slate-800/50 text-white rounded-2xl p-3.5 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-700/50 transition-colors border border-white/5"
          >
            <ShieldAlert size={18} className="text-red-400" />
            Ver Detalhes
          </button>
          <button 
            onClick={() => navigate('/route')}
            className="flex-1 bg-blue-600/20 text-blue-400 rounded-2xl p-3.5 font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-600/30 transition-colors border border-blue-500/30 shadow-[0_0_15px_rgba(37,99,235,0.15)]"
          >
            <Navigation size={18} />
            Rota Segura
          </button>
        </div>
      </div>
    </div>
  );
}
