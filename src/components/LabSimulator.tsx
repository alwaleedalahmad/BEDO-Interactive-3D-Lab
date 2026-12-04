"use client";

import { useState } from "react";
import {
  Play,
  Square,
  Sliders,
  Activity,
} from "lucide-react";

interface SimulatorProps {
  label: string;
  unit: string;
  min: number;
  max: number;
  defaultVal: number;
  isRunning: boolean;
  setIsRunning: (val: boolean) => void;
}

export default function LabSimulator({
  label,
  unit,
  min,
  max,
  defaultVal,
  isRunning,
  setIsRunning,
}: SimulatorProps) {
  const [paramValue, setParamValue] =
    useState<number>(defaultVal);

  const powerDraw = isRunning
    ? (paramValue * 0.45 + 12).toFixed(1)
    : "0.0";
  const coreTemp = isRunning
    ? (28 + (paramValue / max) * 18).toFixed(1)
    : "24.0";

  return (
    <div className="bg-zinc-900 text-white rounded-2xl p-6 shadow-xl border border-zinc-800">
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-orange-500" />
          <h2 className="font-bold text-lg">
            Virtual Lab Simulator
          </h2>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-zinc-800 text-orange-400">
          {isRunning ? "● ACTIVE" : "○ STANDBY"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          onClick={() => setIsRunning(true)}
          disabled={isRunning}
          className="py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white transition"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start</span>
        </button>
        <button
          onClick={() => setIsRunning(false)}
          disabled={!isRunning}
          className="py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 bg-zinc-700 hover:bg-zinc-600 disabled:bg-zinc-800 disabled:text-zinc-500 text-white transition"
        >
          <Square className="w-4 h-4 fill-current" />
          <span>Stop</span>
        </button>
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex justify-between text-sm">
          <label className="text-zinc-300">{label}</label>
          <span className="font-mono font-bold text-orange-400">
            {paramValue} {unit}
          </span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={paramValue}
          onChange={(e) =>
            setParamValue(Number(e.target.value))
          }
          className="w-full accent-orange-500 cursor-pointer"
        />
      </div>

      <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800">
        <div className="flex items-center gap-1.5 text-xs text-zinc-400 uppercase font-semibold mb-3">
          <Activity className="w-4 h-4 text-orange-500" />
          <span>Live Telemetry</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
            <div className="text-xs text-zinc-400">
              Power Draw
            </div>
            <div className="text-xl font-mono font-bold text-white mt-0.5">
              {powerDraw}{" "}
              <span className="text-xs text-orange-500">
                W
              </span>
            </div>
          </div>
          <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
            <div className="text-xs text-zinc-400">
              Core Temp
            </div>
            <div className="text-xl font-mono font-bold text-white mt-0.5">
              {coreTemp}{" "}
              <span className="text-xs text-orange-500">
                °C
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
