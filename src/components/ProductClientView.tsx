"use client";

import { useState } from "react";
import Link from "next/link";
import { Product , Hotspot} from '../data/products'
import LabSimulator from "./LabSimulator";
import ModelViewer3D from "./ModelViewer3D";
import {
  ArrowLeft,
  Cpu,
  CheckCircle2,
  Info,
  Box,
  Image as ImageIcon,
} from "lucide-react";

export default function ProductClientView({
  product,
}: {
  product: Product;
}) {
  const [selectedSpot, setSelectedSpot] =
    useState<Hotspot | null>(product.hotspots[0] || null);
  const [isRunning, setIsRunning] = useState(false);
  const [viewMode, setViewMode] = useState<"3d" | "2d">(
    "3d",
  );

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 pb-16">
      <header className="bg-zinc-900 text-white border-b border-zinc-800 h-16 flex items-center px-6 justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm hover:text-orange-500"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </Link>
        <div className="flex items-center gap-2 font-bold text-sm">
          <img
            src="/images/bedoLogo.png"
            className="w-22 h-10 h-6 object-cover rounded-[5px] shadow-sm"
          />
          <span>BEDO INTERACTIVE LAB</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase text-orange-600">
              {product.category} • {product.subCategory}
            </span>
            <h1 className="text-3xl font-extrabold mt-1">
              {product.name}
            </h1>
            <p className="text-zinc-600 mt-2 max-w-3xl">
              {product.shortDescription}
            </p>
          </div>

          <div className="flex bg-zinc-200 p-1 rounded-xl border border-zinc-300">
            <button
              onClick={() => setViewMode("3d")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition ${
                viewMode === "3d"
                  ? "bg-orange-600 text-white shadow"
                  : "text-zinc-700 hover:text-zinc-900"
              }`}
            >
              <Box className="w-4 h-4" />
              <span>3D Interactive</span>
            </button>
            <button
              onClick={() => setViewMode("2d")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition ${
                viewMode === "2d"
                  ? "bg-orange-600 text-white shadow"
                  : "text-zinc-700 hover:text-zinc-900"
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Hotspots View</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="relative h-[440px] bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 shadow-xl">
              {viewMode === "3d" && product.model3dUrl ? (
                <ModelViewer3D
                  modelUrl={product.model3dUrl}
                  isRunning={isRunning}
                />
              ) : (
                <>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.hotspots.map((spot, idx) => (
                    <button
                      key={spot.id}
                      onClick={() => setSelectedSpot(spot)}
                      style={{
                        left: `${spot.x}%`,
                        top: `${spot.y}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-orange-600 text-white font-bold text-xs border-2 border-white shadow-lg hover:scale-125 transition"
                    >
                      {idx + 1}
                    </button>
                  ))}
                </>
              )}
              {isRunning && (
                <div className="absolute inset-0 border-4 border-orange-500/60 pointer-events-none animate-pulse" />
              )}
            </div>

            {selectedSpot && (
              <div className="bg-white rounded-2xl p-6 border-l-4 border-orange-600 shadow-sm">
                <div className="flex items-center gap-1.5 text-xs font-bold text-orange-600 uppercase mb-1">
                  <Info className="w-4 h-4" />
                  <span>Module Details</span>
                </div>
                <h3 className="text-lg font-bold">
                  {selectedSpot.title}
                </h3>
                <p className="text-zinc-600 text-sm mt-1">
                  {selectedSpot.description}
                </p>
                <div className="mt-3 inline-block px-3 py-1 bg-zinc-100 text-xs font-mono rounded border">
                  {selectedSpot.specs}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <LabSimulator
              label={product.simulationParams.label}
              unit={product.simulationParams.unit}
              min={product.simulationParams.min}
              max={product.simulationParams.max}
              defaultVal={
                product.simulationParams.defaultVal
              }
              isRunning={isRunning}
              setIsRunning={setIsRunning}
            />

            <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm">
              <h3 className="font-bold text-lg mb-4">
                Key Capabilities
              </h3>
              <ul className="space-y-2.5">
                {product.features.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-zinc-700"
                  >
                    <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
