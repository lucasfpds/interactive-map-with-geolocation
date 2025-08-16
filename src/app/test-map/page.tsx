'use client';

import { useEffect, useRef } from 'react';

export default function MapTest() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initMap = () => {
      if (mapRef.current && window.google) {
        const map = new google.maps.Map(mapRef.current, {
          center: { lat: -23.5505, lng: -46.6333 },
          zoom: 15,
        });

        new google.maps.Marker({
          position: { lat: -23.5505, lng: -46.6333 },
          map: map,
          title: "Teste Simples",
        });

        console.log('✅ Mapa e marcador de teste criados');
      }
    };

    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyAM2v7tf-B5LxO5jfJsq4yyJs_Kq8MQt54&callback=initMap`;
      script.async = true;
      script.defer = true;
      window.initMap = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }
  }, []);

  return (
    <div style={{ width: '100%', height: '500px' }}>
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}

declare global {
  interface Window {
    initMap: () => void;
    google: typeof google;
  }
}
