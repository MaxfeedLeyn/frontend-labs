import { SEQUENCE, useTrafficLightContext } from "../../components/TrafficLightProvider/TrafficLightProvider";
import TrafficLights from "../../components/TrafficLights/TrafficLights";

function ControlPage() {
  const {
    orientation,
    trafficLights,
    lightStates,
    toggleAuto,
    selectSignal,
    saveCurrentSignal,
    isLoading,
    isSaving,
    loadError,
    saveError,
    saveState,
    reloadTrafficLights,
  } = useTrafficLightContext();

  return (
    <div className="space-y-6">
      <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Керування світлофорами</h1>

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

      {saveError && (
        <div className="alert alert-error" role="alert">
          <span>Не вдалося зберегти сигнал. {saveError}</span>
        </div>
      )}

      {!loadError && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {trafficLights.map(({ id }) => {
            const { step, auto } = lightStates[id];
            const signal = SEQUENCE[step];
            return (
              <div key={id} className="card border border-base-300 bg-base-100 shadow-sm">
                <div className="card-body items-center gap-5 p-5 sm:p-7">
                  <TrafficLights
                    color={signal}
                    flexDirection={orientation}
                    handleLightChange={auto ? undefined : (next) => selectSignal(id, next)}
                  />
                  <div className="flex w-full flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      className={`btn ${auto ? "btn-outline" : "btn-primary"}`}
                      onClick={() => toggleAuto(id)}
                    >
                      {auto ? "Перейти в ручний режим" : "Запустити автоматичний режим"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => void saveCurrentSignal(id, signal)}
                      disabled={isSaving}
                      aria-busy={isSaving}
                    >
                      {isSaving && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
                      {isSaving ? "Збереження…" : "Зберегти поточний сигнал"}
                    </button>
                  </div>
                  {saveState === "success" && <p className="text-sm font-medium text-success" role="status">Поточний сигнал успішно збережено.</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ControlPage;
