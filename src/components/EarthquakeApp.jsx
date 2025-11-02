import React, { useState } from "react";
import Navbar from "./Navbar/Navbar";
import MapView from "./MapView/MapView";

export default function EarthquakeApp() {
  const [timeRange, setTimeRange] = useState("recent");
  
  return (
    <>
      <Navbar timeRange={timeRange} setTimeRange={setTimeRange} />
      <MapView timeRange={timeRange} />
    </>
  );
}