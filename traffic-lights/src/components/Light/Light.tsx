import type { ColorLight } from "../../types/colorLight";

interface LightProps {
  color: ColorLight;
  isActive: boolean;
  disabled?: boolean;
  handleLightChange: (newLight: ColorLight) => void;
}

const LIGHT_STYLES: Record<ColorLight, { active: string; inactive: string; label: string }> = {
  red: {
    active: "bg-red-500 shadow-[0_0_24px_rgba(239,68,68,0.65)] ring-4 ring-red-300/30",
    inactive: "bg-red-950/70",
    label: "Червоний",
  },
  yellow: {
    active: "bg-yellow-400 shadow-[0_0_24px_rgba(250,204,21,0.6)] ring-4 ring-yellow-200/30",
    inactive: "bg-yellow-950/70",
    label: "Жовтий",
  },
  green: {
    active: "bg-green-500 shadow-[0_0_24px_rgba(34,197,94,0.6)] ring-4 ring-green-300/30",
    inactive: "bg-green-950/70",
    label: "Зелений",
  },
};

const Light = ({ color, isActive, disabled = false, handleLightChange }: LightProps) => {
  const styles = LIGHT_STYLES[color];
  return (
    <button
      type="button"
      className={`group flex min-w-20 flex-col items-center gap-2 rounded-xl p-2 transition focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 ${disabled ? "" : "hover:bg-white/5"}`}
      onClick={() => handleLightChange(color)}
      disabled={disabled}
      aria-pressed={isActive}
      aria-label={`${styles.label}${isActive ? ", активний сигнал" : ""}`}
    >
      <span
        aria-hidden="true"
        className={`size-12 rounded-full transition-all duration-300 sm:size-14 ${isActive ? styles.active : `${styles.inactive} ring-1 ring-white/10`}`}
      />
      <span className="text-xs font-medium text-white/80">{styles.label}</span>
    </button>
  );
};

export default Light;
