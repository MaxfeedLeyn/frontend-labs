import { createContext, useCallback, useContext, useEffect, useState } from "react";

import type { StatsManager } from "../../types/StatManager";
import type { Orientation } from "../../types/orientations";
import type { ColorLight } from "../../types/colorLight";
import type { TrafficLight } from "../../types/trafficLight";

import { getTrafficLights, updateTrafficLight } from "../../api/trafficLightsApi";

type SaveState = "idle" | "loading" | "success" | "error";

// Цикл автоматичного режиму: червоний → жовтий → зелений → жовтий
export const SEQUENCE: ColorLight[] = ["red", "yellow", "green", "yellow"];

interface LightState {
  step: number;
  auto: boolean;
}

interface TrafficLightContextType {
  orientation: Orientation;
  setOrientation: (orientation: Orientation) => void;
  StatsManager: StatsManager;
  lightStates: Record<string, LightState>;
  toggleAuto: (id: string) => void;
  selectSignal: (id: string, color: ColorLight) => void;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  loadError: string | null;
  saveError: string | null;
  saveState: SaveState;
  reloadTrafficLight: (id: string) => Promise<ColorLight | null>;
  reloadTrafficLights: () => Promise<void>;
  saveCurrentSignal: (id: string, currentColor: ColorLight) => Promise<void>;
  trafficLights: TrafficLight[];
}

const TrafficLightContext = createContext<TrafficLightContextType | undefined>(undefined);

export const useTrafficLightContext = () => {
  const context = useContext(TrafficLightContext);
  if (!context) {
    throw new Error("useTrafficLightContext must be used within a TrafficLightProvider");
  }
  return context;
};

export function TrafficLightProvider({ children }: { children: React.ReactNode }) {
  const [orientation, setOrientation] = useState<Orientation>("column");
  const [trafficLights, setTrafficLights] = useState<TrafficLight[]>([]);
  const [StatsManager, setStatsManager] = useState<StatsManager>({
    redCount: 0,
    yellowCount: 0,
    greenCount: 0,
    totalCount: 0,
  });
  const [lightStates, setLightStates] = useState<Record<string, LightState>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<SaveState>("idle");

  const reloadTrafficLights = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const lights = await getTrafficLights();
      setTrafficLights(lights);
      setLightStates((prev) =>
        Object.fromEntries(
          lights.map((light) => [light.id, prev[light.id] ?? { step: SEQUENCE.indexOf(light.currentSignal), auto: true }]),
        ),
      );
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Не вдалося завантажити світлофори");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reloadTrafficLight = async (id: string): Promise<ColorLight | null> => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const lights = await getTrafficLights();
      const mainLight = lights.find((light) => light.id === id);
      if (!mainLight) throw new Error("Main traffic light not found");
      return mainLight.currentSignal;
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Не вдалося завантажити сигнал");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const saveCurrentSignal = async (id: string, currentLight: ColorLight): Promise<void> => {
    setIsSaving(true);
    setSaveError(null);
    setSaveState("loading");
    try {
      await updateTrafficLight(id, currentLight);
      setSaveState("success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Не вдалося зберегти сигнал";
      setSaveError(message);
      setSaveState("error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLightChange = (newLight: ColorLight) => {
    setStatsManager((prevStats) => {
      const updatedStats = { ...prevStats, totalCount: prevStats.totalCount + 1 };
      switch (newLight) {
        case "red": updatedStats.redCount += 1; break;
        case "yellow": updatedStats.yellowCount += 1; break;
        case "green": updatedStats.greenCount += 1; break;
      }
      return updatedStats;
    });
  };

  const toggleAuto = (id: string) => {
    setLightStates((prev) => ({ ...prev, [id]: { ...prev[id], auto: !prev[id].auto } }));
  };

  const selectSignal = (id: string, color: ColorLight) => {
    setLightStates((prev) => ({ ...prev, [id]: { ...prev[id], step: SEQUENCE.indexOf(color) } }));
    handleLightChange(color);
  };

  useEffect(() => {
    void reloadTrafficLights();
  }, [reloadTrafficLights]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLightStates((prev) =>
        Object.fromEntries(
          Object.entries(prev).map(([id, state]) => [id, state.auto ? { ...state, step: (state.step + 1) % SEQUENCE.length } : state]),
        ),
      );
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <TrafficLightContext.Provider value={{
      orientation,
      setOrientation,
      StatsManager,
      lightStates,
      toggleAuto,
      selectSignal,
      isLoading,
      isSaving,
      error: loadError ?? saveError,
      loadError,
      saveError,
      saveState,
      reloadTrafficLight,
      reloadTrafficLights,
      saveCurrentSignal,
      trafficLights,
    }}>
      {children}
    </TrafficLightContext.Provider>
  );
}
