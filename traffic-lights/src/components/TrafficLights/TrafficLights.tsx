import type { ColorLight } from "../../types/colorLight";
import Light from "../Light/Light";

interface TrafficLightsProps {
  color: ColorLight;
  flexDirection?: "row" | "column";
  handleLightChange?: (newLight: ColorLight) => void;
}

const COLORS: ColorLight[] = ["red", "yellow", "green"];

// Без handleLightChange світлофор працює лише на перегляд.
const TrafficLights = ({ color, flexDirection = "column", handleLightChange }: TrafficLightsProps) => (
  <div className="border border-neutral-700 bg-neutral-900 p-3 shadow-2xl sm:p-4">
    <div className={`flex ${flexDirection === "row" ? "flex-row" : "flex-col"} items-center justify-center gap-2 sm:gap-3`}>
      {COLORS.map((light) => (
        <Light
          key={light}
          color={light}
          isActive={color === light}
          disabled={!handleLightChange}
          handleLightChange={(next) => handleLightChange?.(next)}
        />
      ))}
    </div>
  </div>
);

export default TrafficLights;
