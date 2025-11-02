import React, { useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import { useEarthquakes } from "../../services/earthquakeService";
import EarthquakeMarker from "../EarthquakeMarker/EarthquakeMarker";
import MapControls from "../MapControls/MapControls";
import LoadingSpinner from "../Loading/LoadingSpinner";
import "leaflet/dist/leaflet.css";

export default function MapView({ timeRange }) {
  const [mapType, setMapType] = useState("map");
  const { data: earthquakes, isLoading, error } = useEarthquakes(timeRange);

  if (isLoading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-56px)] bg-gray-900 text-white">
        <div className="text-center">
          <h2 className="text-xl mb-2">Error loading earthquake data</h2>
          <p className="text-gray-400">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      className="h-[calc(100vh-56px)] w-full"
      zoomControl={false}
    >
      <TileLayer
        attribution={
          mapType === "satellite"
            ? "Tiles © Esri — Source: Esri, NASA, USGS"
            : "© OpenStreetMap contributors"
        }
        url={
          mapType === "satellite"
            ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        }
      />
      
      <MapControls mapType={mapType} setMapType={setMapType} />
      
      {earthquakes?.map((quake) => (
        <EarthquakeMarker key={quake.id} quake={quake} />
      ))}
    </MapContainer>
  );
}