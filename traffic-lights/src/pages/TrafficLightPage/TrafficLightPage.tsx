import css from "./TrafficLightPage.module.css";

import { useTrafficLightContext } from "../../components/TrafficLightProvider/TrafficLightProvider";
import TrafficLights from "../../components/TrafficLights/TrafficLights";
import type { TrafficLight } from "../../types/trafficLight";

function TrafficLightPage() {
  const {
    orientation,
    setOrientation,
    handleLightChange,
    trafficLights,
    saveCurrentSignal,
    isLoading,
    isSaving,
  } = useTrafficLightContext();

  return (
    <div className={css.trafficLightPage}>
      <h1>Traffic Light Page</h1>
      <section className={css.hero}>
        <div className={css.trafficLightsContainer}>
          {isLoading && <p>Loading...</p>}
          {!isLoading &&
            trafficLights.map((trafficLights: TrafficLight) => {
              return (
                <TrafficLights
                  key={trafficLights.id}
                  color = {trafficLights.currentSignal}
                  flexDirection={orientation}
                  handleLightChange={handleLightChange}
                  saveCurrentSignal={(currentSignal) =>
                    saveCurrentSignal(trafficLights.id, currentSignal)
                  }
                />
              );
            })}
        </div>
        <div className={css.orientationButtons}>
          <button
            className={css.orientationButton}
            onClick={() => setOrientation("row")}
          >
            Horizontal
          </button>
          <button
            className={css.orientationButton}
            onClick={() => setOrientation("column")}
          >
            Vertical
          </button>
        </div>
      </section>
    </div>
  );
}

export default TrafficLightPage;
