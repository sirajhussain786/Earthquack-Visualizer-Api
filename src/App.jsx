import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import EarthquakeApp from "./components/EarthquakeApp";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 2,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <EarthquakeApp />
    </QueryClientProvider>
  );
}

export default App;