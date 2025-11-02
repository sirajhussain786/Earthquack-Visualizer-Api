import React from "react";
import { CircleMarker, Popup } from "react-leaflet";

function getColor(mag) {
  return mag > 5
    ? "#d73027"
    : mag > 4
    ? "#fc8d59"
    : mag > 3
    ? "#fee08b"
    : mag > 2
    ? "#d9ef8b"
    : mag > 1
    ? "#91cf60"
    : "#1a9850";
}

export default function EarthquakeMarker({ quake }) {
  const [lon, lat, depth] = quake.geometry.coordinates;
  const { mag, place, time, tsunami, net, type, url } = quake.properties;

  return (
    <CircleMarker
      center={[lat, lon]}
      radius={mag * 3}
      fillColor={getColor(mag)}
      color="#000"
      weight={1}
      fillOpacity={0.7}
    >
      <Popup minWidth={230}>
        <div>
          <strong>{place}</strong>
          <br />
          <strong>Magnitude:</strong> {mag}
          <br />
          <strong>Depth:</strong> {depth} km
          <br />
          <strong>Time:</strong> {new Date(time).toLocaleString()}
          <br />
          <strong>Event ID:</strong> {quake.id}
          <br />
          <strong>Type:</strong> {type}
          <br />
          <strong>Source network:</strong> {net}
          <br />
          <strong>Tsunami:</strong> {tsunami === 1 ? "Yes" : "No"}
          <br />
          <strong>
            <a href={url} target="_blank" rel="noopener noreferrer">
              More Info (USGS)
            </a>
          </strong>
        </div>
      </Popup>
    </CircleMarker>
  );
}