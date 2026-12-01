import { useEffect, useRef, useState } from "react";
import type { ColorLight } from "../../types/colorLight";
import Light from "../Light/Light";

interface TrafficLightsProps {
  color: ColorLight;
  flexDirection?: "row" | "column";
  handleLightChange: (newLight: ColorLight) => void;
  saveCurrentSignal: (color: ColorLight) => void;
  isSaving?: boolean;
  saveState?: "idle" | "loading" | "success" | "error";
}

const getLightFromIndex = (index: number): ColorLight => {
  if (index === 0) return "red";
  if (index === 1) return "yellow";
  if (index === 2) return "green";
  if (index === 3) return "yellow";
  throw new Error("Invalid index for light");
};

const getIndexFromLight = (light: ColorLight) => light === "red" ? 0 : light === "yellow" ? 1 : 2;

const TrafficLights = ({
  color,
  flexDirection = "column",
  handleLightChange,
  saveCurrentSignal,
  isSaving = false,
  saveState = "idle",
}: TrafficLightsProps) => {
  const [activeLight, setActiveLight] = useState<ColorLight>(color);
  const [autoMode, setAutoMode] = useState<boolean>(true);
  const currentIndex = useRef<number>(getIndexFromLight(color));

  const handleLightClick = (nextColor: ColorLight) => {
    if (autoMode) return;
    setActiveLight(nextColor);
    handleLightChange(nextColor);
    currentIndex.current = getIndexFromLight(nextColor);
  };

  useEffect(() => {
    if (!autoMode) return;
    const interval = window.setInterval(() => {
      const nextIndex = (currentIndex.current + 1) % 4;
      currentIndex.current = nextIndex;
      setActiveLight(getLightFromIndex(nextIndex));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [autoMode]);

  return (
    <section className="flex w-full flex-col items-center gap-5" aria-label="Керування світлофором">
      <div className="border border-neutral-700 bg-neutral-900 p-3 shadow-2xl sm:p-4">
        <div className={`flex ${flexDirection === "row" ? "flex-row" : "flex-col"} items-center justify-center gap-2 sm:gap-3`}>
          <Light color="red" isActive={activeLight === "red"} disabled={autoMode} handleLightChange={handleLightClick} />
          <Light color="yellow" isActive={activeLight === "yellow"} disabled={autoMode} handleLightChange={handleLightClick} />
          <Light color="green" isActive={activeLight === "green"} disabled={autoMode} handleLightChange={handleLightClick} />
        </div>
      </div>

      <div className="flex w-full flex-wrap justify-center gap-2">
        <button
          type="button"
          className={`btn ${autoMode ? "btn-outline" : "btn-primary"}`}
          onClick={() => setAutoMode((current) => !current)}
        >
          {autoMode ? "Перейти в ручний режим" : "Запустити автоматичний режим"}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => saveCurrentSignal(activeLight)}
          disabled={isSaving}
          aria-busy={isSaving}
        >
          {isSaving && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
          {isSaving ? "Збереження…" : "Зберегти поточний сигнал"}
        </button>
      </div>
      {saveState === "success" && <p className="text-sm font-medium text-success" role="status">Поточний сигнал успішно збережено.</p>}
    </section>
  );
};

export default TrafficLights;
