import { createContext, useContext, useEffect, useState } from "react";

import type { StatsManager } from "../../types/StatManager";
import type { Orientation } from "../../types/orientations";
import type { ColorLight } from "../../types/colorLight";
import type { TrafficLight } from "../../types/trafficLight";

import {
  getTrafficLights,
  updateTrafficLight,
} from "../../api/trafficLightsApi";

interface TrafficLightContextType {
  orientation: Orientation;
  setOrientation: (orientation: Orientation) => void;
  StatsManager: StatsManager;
  handleLightChange: (newLight: ColorLight) => void;

  isLoading: boolean;
  isSaving: boolean;
  error: string | null;

  reloadTrafficLights: () => Promise<void>;
  saveCurrentSignal: () => Promise<void>;
}

const TrafficLightContext = createContext<TrafficLightContextType | undefined>(
  undefined,
);

export const useTrafficLightContext = () => {
  const context = useContext(TrafficLightContext);
  if (!context) {
    throw new Error(
      "useTrafficLightContext must be used within a TrafficLightProvider",
    );
  }
  return context;
};

export function TrafficLightProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [orientation, setOrientation] = useState<Orientation>("column");

  const [StatsManager, setStatsManager] = useState<StatsManager>({
    redCount: 0,
    yellowCount: 0,
    greenCount: 0,
    totalCount: 0,
  });

  const [currentLight, setCurrentLight] = useState<ColorLight>("red");

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reloadTrafficLights = async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const lights = await getTrafficLights();

      const mainLight = lights.find(
        (light: TrafficLight) => light.id === "main",
      );

      if (!mainLight) {
        throw new Error("Main traffic light not found");
      }

      setCurrentLight(mainLight.currentSignal);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load traffic lights",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void reloadTrafficLights();
  }, []);

  const saveCurrentSignal = async () => {
    setIsSaving(true);
    setError(null);

    try {
      const updatedLight: TrafficLight = await updateTrafficLight("main", currentLight);

      setCurrentLight(updatedLight.currentSignal);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save traffic light",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleLightChange = (newLight: ColorLight) => {
    setCurrentLight(newLight);
    setStatsManager((prevStats) => {
      const updatedStats = { ...prevStats };
      updatedStats.totalCount += 1;

      switch (newLight) {
        case "red":
          updatedStats.redCount += 1;
          break;
        case "yellow":
          updatedStats.yellowCount += 1;
          break;
        case "green":
          updatedStats.greenCount += 1;
          break;
      }

      return updatedStats;
    });
  };

  return (
    <TrafficLightContext.Provider
      value={{
        orientation,
        setOrientation,
        StatsManager,
        handleLightChange,
        isLoading,
        isSaving,
        error,
        reloadTrafficLights,
        saveCurrentSignal,
      }}
    >
      {children}
    </TrafficLightContext.Provider>
  );
}
