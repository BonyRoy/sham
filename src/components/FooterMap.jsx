import { forwardRef, useImperativeHandle, useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import "leaflet/dist/leaflet.css";

const OFFICE_POSITION = [19.1369, 73.0045];
const DEFAULT_ZOOM = 15;

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const FooterMap = forwardRef((_, ref) => {
  const mapRef = useRef(null);

  useImperativeHandle(ref, () => ({
    reposition: () => {
      mapRef.current?.flyTo(OFFICE_POSITION, DEFAULT_ZOOM, { duration: 0.75 });
    },
  }));

  return (
    <MapContainer
      ref={mapRef}
      center={OFFICE_POSITION}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom={false}
      attributionControl={false}
      className="footer-map"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={OFFICE_POSITION}>
        <Popup>
          <strong>Head Office</strong>
          <br />
          Soham House, Rabale MIDC, Navi Mumbai
        </Popup>
      </Marker>
    </MapContainer>
  );
});

FooterMap.displayName = "FooterMap";

export default FooterMap;
