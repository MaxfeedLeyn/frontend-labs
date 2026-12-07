import F1TrafficLight from "../../components/F1TrafficLight/F1TrafficLight";
import TrafficLights from "../../components/TrafficLights/TrafficLights";
import { F1_AUTO_INTERVAL_MS, useTrafficLightContext } from "../../components/TrafficLightProvider/TrafficLightProvider";

const carSignalText = {
  red: "Червоний",
  yellow: "Жовтий",
  green: "Зелений",
} as const;

function F1TrafficLightPage() {
  const { carSignal, f1State, isF1Locked, toggleF1, orientation, isLoading, loadError, reloadTrafficLights } =
    useTrafficLightContext();

  return (
    <div className="space-y-6">
      <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Світлофор F1</h1>

      {isLoading && (
        <div className="alert alert-info" role="status">
          <span className="loading loading-spinner loading-md" aria-hidden="true" />
          <span>Завантажуємо дані світлофора з сервера…</span>
        </div>
      )}

      {loadError && !isLoading && (
        <div className="alert alert-error" role="alert">
          <span>{loadError}</span>
          <button type="button" className="btn btn-sm" onClick={() => void reloadTrafficLights()}>Повторити</button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="card border border-base-300 bg-base-100 shadow-sm" aria-labelledby="car-light-title">
          <div className="card-body items-center gap-4 p-5 sm:p-7">
            <h2 id="car-light-title" className="card-title">Автомобільний світлофор</h2>
            <TrafficLights color={carSignal} flexDirection={orientation} />
            <p className="text-sm">
              Поточний стан: <strong>{carSignalText[carSignal]}</strong>
            </p>
          </div>
        </section>

        <section className="card border border-base-300 bg-base-100 shadow-sm" aria-labelledby="f1-light-title">
          <div className="card-body items-center gap-4 p-5 sm:p-7">
            <h2 id="f1-light-title" className="card-title">Світлофор Формули-1</h2>
            <F1TrafficLight state={f1State} />
            <button
              type="button"
              className="btn btn-primary"
              onClick={toggleF1}
              disabled={isF1Locked}
            >
              {f1State === "stop" ? "Увімкнути «Старт»" : "Увімкнути «Стоп»"}
            </button>
            {isF1Locked ? (
              <p className="text-center text-sm font-medium text-warning" role="status">
                Не можна змінювати, коли авто-світлофор зелений
              </p>
            ) : (
              <p className="text-center text-sm text-base-content/60">
                Автоматична зміна кожні {F1_AUTO_INTERVAL_MS / 1000} с або вручну кнопкою
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default F1TrafficLightPage;
