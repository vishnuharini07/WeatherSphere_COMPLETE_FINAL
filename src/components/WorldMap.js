import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function WorldMap({ latitude, longitude, locationName, onMapClick }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, { zoomControl: true, worldCopyJump: true }).setView([20, 78], 4);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
    map.on("click", e => onMapClick?.(e.latlng.lat, e.latlng.lng));
    mapRef.current = map;
    setTimeout(() => map.invalidateSize(), 200);
    return () => { map.remove(); mapRef.current = null; };
  }, [onMapClick]);

  useEffect(() => {
    const map = mapRef.current;
    const lat = Number(latitude), lng = Number(longitude);
    if (!map || !Number.isFinite(lat) || !Number.isFinite(lng)) return;
    map.flyTo([lat, lng], 9, { duration: 1 });
    markerRef.current?.remove();
    const icon = L.divIcon({ className: "weather-map-marker", html: '<span class="map-marker-dot"></span>', iconSize: [24,24], iconAnchor: [12,12] });
    markerRef.current = L.marker([lat,lng], { icon }).addTo(map).bindPopup(`<strong>${locationName || "Selected location"}</strong><br>${lat.toFixed(4)}, ${lng.toFixed(4)}`);
  }, [latitude, longitude, locationName]);

  return <div ref={containerRef} className="world-map" />;
}
