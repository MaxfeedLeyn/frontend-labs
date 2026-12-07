import type { F1State } from "../TrafficLightProvider/TrafficLightProvider";

interface F1TrafficLightProps {
  state: F1State;
}

// Світлофор Формули-1: «Стоп» — червоні вогні, «Старт» — зелені
function F1TrafficLight({ state }: F1TrafficLightProps) {
  const isStart = state === "start";
  const lamp = (on: boolean, color: string) =>
    `h-14 w-14 rounded-full border-4 border-neutral-700 transition-all duration-300 sm:h-16 sm:w-16 ${
      on ? `${color} shadow-lg` : "bg-neutral-800"
    }`;

  return (
    <div
      role="img"
      aria-label={isStart ? "Світлофор F1: старт" : "Світлофор F1: стоп"}
      className="inline-flex flex-col items-center gap-3"
    >
      <div className="flex gap-3 rounded-2xl bg-neutral-900 p-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col gap-3 rounded-xl bg-neutral-950 p-2">
            <div className={lamp(!isStart, "bg-red-500 shadow-red-500/60")} />
            <div className={lamp(isStart, "bg-green-500 shadow-green-500/60")} />
          </div>
        ))}
      </div>
      <span className={`badge badge-lg ${isStart ? "badge-success" : "badge-error"}`}>
        {isStart ? "Старт" : "Стоп"}
      </span>
    </div>
  );
}

export default F1TrafficLight;
