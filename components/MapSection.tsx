'use client';

import { useEffect, useRef, useCallback } from 'react';
import { RESTAURANT } from '@/lib/constants';
import type L from 'leaflet';

const { map: mapConfig, address } = RESTAURANT;

const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const wazeUrl = `https://waze.com/ul?ll=${mapConfig.lat},${mapConfig.lng}&navigate=yes`;
const appleMapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(address)}&ll=${mapConfig.lat},${mapConfig.lng}`;

const BURGER_MARKER_SVG = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 56" width="48" height="56" class="map-marker-burger">
    <defs>
      <filter id="burger-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.35"/>
      </filter>
    </defs>
    <g filter="url(#burger-shadow)">
      <path d="M24 4C12 4 4 12 4 20c0 4 2 8 6 10v2H6v4h36v-4h-4v-2c4-2 6-6 6-10 0-8-8-16-20-16z" fill="#e85d04"/>
      <ellipse cx="24" cy="18" rx="14" ry="6" fill="#2d1f0f"/>
      <path d="M10 22h28c0 0-2 4-4 6-2 2-6 4-10 4s-8-2-10-4c-2-2-4-6-4-6z" fill="#8B4513"/>
      <path d="M24 8c6 0 10 3 12 6H12c2-3 6-6 12-6z" fill="#f4a460"/>
      <circle cx="24" cy="16" r="3" fill="#228B22" opacity="0.9"/>
    </g>
  </svg>
`;

export default function MapSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  const recentre = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.setView([mapConfig.lat, mapConfig.lng], 17);
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const initMap = async () => {
      const L = await import('leaflet');

      const { lat, lng, label } = mapConfig;
      const container = containerRef.current;
      if (!container) return;

      const map = L.map(container).setView([lat, lng], 17);
      mapRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      const icon = L.divIcon({
        className: 'map-marker map-marker-burger-wrap',
        html: BURGER_MARKER_SVG,
        iconSize: [48, 56],
        iconAnchor: [24, 56],
      });
      L.marker([lat, lng], { icon }).addTo(map).bindPopup(label);
    };

    initMap();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <section className="map-section" id="map">
      <div className="map-inner">
        <h2 className="section-title">Find Us</h2>
        <p className="map-intro">{address}</p>

        <div className="map-actions">
          <button type="button" onClick={recentre} className="map-btn map-btn-recentre">
            Recentre map
          </button>
          <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="map-btn map-btn-link">
            Open in Google Maps
          </a>
          <a href={wazeUrl} target="_blank" rel="noopener noreferrer" className="map-btn map-btn-link">
            Open in Waze
          </a>
          <a href={appleMapsUrl} target="_blank" rel="noopener noreferrer" className="map-btn map-btn-link">
            Open in Apple Maps
          </a>
        </div>

        <div ref={containerRef} className="map-container" aria-label="Map showing restaurant location" />
      </div>
    </section>
  );
}
