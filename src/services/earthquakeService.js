import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const earthquakeAPI = axios.create({
  baseURL: "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary",
  timeout: 10000,
});

const FEEDS = {
  recent: "all_day.geojson",
  week: "all_week.geojson", 
  month: "all_month.geojson",
};

export async function fetchEarthquakes(timeRange) {
  try {
    const response = await earthquakeAPI.get(`/${FEEDS[timeRange]}`);
    return response.data.features;
  } catch (error) {
    console.error("Error fetching earthquake data:", error);
    throw new Error("Failed to fetch earthquake data");
  }
}

export function useEarthquakes(timeRange) {
  return useQuery({
    queryKey: ["earthquakes", timeRange],
    queryFn: () => fetchEarthquakes(timeRange),
    staleTime: 2 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
  });
}