import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useNavigate } from 'react-router-dom';
import { useCivic } from './CivicProvider';
import { categories, type Report, statusLabels } from '@/lib/civic-data';

type Props = { reports?: Report[]; position?: [number, number]; onPosition?: (p: [number, number]) => void; height?: string; overview?: boolean };
const emptyReports: Report[] = [];
const pinIcon = (color: string, symbol: string) => L.divIcon({
 className: 'civic-pin-wrapper',
 html: `<div class="civic-pin" style="--pin-color:${color}"><span>${symbol}</span></div>`,
 iconSize: [36, 44], iconAnchor: [18, 44],
});

export default function CivicMap({ reports = emptyReports, position, onPosition, height = 'h-[420px]', overview = false }: Props) {
 const node = useRef<HTMLDivElement>(null);
 const map = useRef<L.Map | null>(null);
 const layer = useRef<L.LayerGroup | null>(null);
 const navigate = useNavigate();
 const { lang, t } = useCivic();
 const callback = useRef(onPosition);
 callback.current = onPosition;
 const lat = position?.[0], lng = position?.[1], draggable = !!onPosition;

 useEffect(() => {
  if (!node.current) return;
  const m = L.map(node.current, { zoomControl: false, scrollWheelZoom: false }).setView([35.3, 3.5], 5);
  map.current = m;
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
   attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19,
  }).addTo(m);
  L.control.zoom({ position: 'bottomleft' }).addTo(m);
  layer.current = L.layerGroup().addTo(m);
  m.on('click', (e: L.LeafletMouseEvent) => callback.current?.([e.latlng.lat, e.latlng.lng]));
  const observer = new ResizeObserver(() => m.invalidateSize());
  observer.observe(node.current);
  return () => { observer.disconnect(); m.remove(); map.current = null; };
 }, []);

 useEffect(() => {
  const m = map.current, group = layer.current;
  if (!m || !group) return;
  group.clearLayers();
  if (lat !== undefined && lng !== undefined) {
   const marker = L.marker([lat, lng], { draggable, icon: pinIcon('#163B76', '●') }).addTo(group);
   marker.on('dragend', () => { const p = marker.getLatLng(); callback.current?.([p.lat, p.lng]); });
   m.setView([lat, lng], m.getZoom() < 10 ? 14 : m.getZoom());
   return;
  }
  reports.forEach(r => {
   const color = r.status === 'fixed' ? '#218257' : r.status === 'progress' ? '#d97916' : r.urgency === 'dangerous' ? '#dc5638' : '#163B76';
   const cat = categories.find(c => c.id === r.category);
   const marker = L.marker([r.lat, r.lng], { icon: pinIcon(color, cat?.icon || '!') }).addTo(group);
   const popup = document.createElement('div');
   popup.className = 'map-popup'; popup.dir = lang === 'ar' ? 'rtl' : 'ltr';
   const heading = document.createElement('strong'); heading.textContent = r.title[lang];
   const status = document.createElement('p'); status.textContent = statusLabels[r.status][lang];
   const button = document.createElement('button'); button.textContent = t('عرض البلاغ ←', 'View report →');
   button.onclick = () => navigate(`/reports/${r.id}`);
   popup.append(heading, status, button); marker.bindPopup(popup);
  });
  if (reports.length) m.fitBounds(L.latLngBounds(reports.map(r => [r.lat, r.lng] as [number, number])), { padding: [55, 55], maxZoom: overview ? 8 : 13 });
  else m.setView([35.3, 3.5], 5);
 }, [reports, lat, lng, lang, draggable, overview, navigate, t]);

 return <div ref={node} className={`${height} w-full rounded-2xl bg-[#e8edf0] isolate`} aria-label={t('خريطة البلاغات التفاعلية', 'Interactive report map')} />;
}
