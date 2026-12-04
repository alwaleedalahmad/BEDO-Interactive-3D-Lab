"use client";

import { useEffect } from "react";

interface ModelViewerProps {
  modelUrl: string;
  isRunning: boolean;
}

export default function ModelViewer3D({
  modelUrl,
  isRunning,
}: ModelViewerProps) {
  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  return (
    <div className="w-full h-full relative bg-zinc-950 flex items-center justify-center">
      {/* @ts-expect-error model-viewer is a custom web component */}
      <model-viewer
        src={modelUrl}
        alt="3D Engineering Trainer"
        camera-controls
        auto-rotate={isRunning ? true : undefined}
        rotation-per-second="45deg"
        shadow-intensity="1.2"
        environment-image="neutral"
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#09090b",
        }}
      >
        <div
          slot="poster"
          className="w-full h-full flex items-center justify-center text-zinc-400 text-sm"
        >
          Loading 3D Hardware Model...
        </div>
        {/* @ts-expect-error closing custom element */}
      </model-viewer>

      <div className="absolute bottom-3 left-3 bg-zinc-900/80 backdrop-blur-sm text-zinc-300 text-xs px-3 py-1.5 rounded-lg border border-zinc-700 pointer-events-none">
        Drag to rotate 360° • Scroll to zoom
      </div>
    </div>
  );
}
