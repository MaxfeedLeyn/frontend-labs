import { useTrafficLightContext } from "../../components/TrafficLightProvider/TrafficLightProvider";
import TrafficLights from "../../components/TrafficLights/TrafficLights";

function TrafficLightPage() {
  const {
    orientation,
    setOrientation,
    handleLightChange,
    trafficLights,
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
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Світлофор</h1>
        </div>
        <div className="flex items-center gap-2 self-start rounded-xl border border-base-300 bg-base-100 p-1 sm:self-auto">
          <span className="px-2 text-xs font-semibold uppercase tracking-wide text-base-content/60">Орієнтація</span>
          <button
            type="button"
            className={`btn btn-sm ${orientation === "column" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setOrientation("column")}
            aria-pressed={orientation === "column"}
          >
            Вертикальна
          </button>
          <button
            type="button"
            className={`btn btn-sm ${orientation === "row" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setOrientation("row")}
            aria-pressed={orientation === "row"}
          >
            Горизонтальна
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="alert alert-info" role="status">
          <span className="loading loading-spinner loading-md" aria-hidden="true" />
          <span>Завантажуємо дані світлофора з сервера…</span>
        </div>
      )}

      {loadError && !isLoading && (
        <div className="alert alert-error items-start" role="alert">
          <div className="flex-1">
            <h2 className="font-bold">Не вдалося завантажити дані</h2>
            <p className="text-sm">{loadError}</p>
          </div>
          <button type="button" className="btn btn-sm" onClick={() => void reloadTrafficLights()}>
            Повторити
          </button>
        </div>
      )}

      {saveError && (
        <div className="alert alert-error" role="alert">
          <div className="flex-1">
            <span className="font-semibold">Не вдалося зберегти сигнал.</span>
            <span className="block text-sm">{saveError}</span>
          </div>
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => void reloadTrafficLights()}>
            Оновити дані
          </button>
        </div>
      )}

      {!isLoading && !loadError && trafficLights.length === 0 && (
        <div className="alert alert-warning" role="status">
          <span>Сервер не повернув жодного світлофора.</span>
          <button type="button" className="btn btn-sm" onClick={() => void reloadTrafficLights()}>Оновити</button>
        </div>
      )}

      {!loadError && trafficLights.length > 0 && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {trafficLights.map((trafficLight, index) => (
            <div key={trafficLight.id} className="card border border-base-300 bg-base-100 shadow-sm">
              <div className="card-body items-center gap-5 p-5 sm:p-7">
                <TrafficLights
                  color={trafficLight.currentSignal}
                  flexDirection={orientation}
                  handleLightChange={handleLightChange}
                  saveCurrentSignal={(currentSignal) => saveCurrentSignal(trafficLight.id, currentSignal)}
                  isSaving={isSaving}
                  saveState={saveState}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TrafficLightPage;
