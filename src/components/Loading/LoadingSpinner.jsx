import React from "react";

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-[calc(100vh-56px)] bg-gray-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-white text-lg">Loading earthquake data...</p>
      </div>
    </div>
  );
}