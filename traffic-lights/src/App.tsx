import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import Layout from "./templates/Layout";
import HomePage from "./pages/HomePage/HomePage";
import StatsPage from "./pages/StatsPage/StatsPage";
import TrafficLightPage from "./pages/TrafficLightPage/TrafficLightPage";
import NotFound from "./pages/NotFoundPage/NotFoundPage";
import { TrafficLightProvider } from "./components/TrafficLightProvider/TrafficLightProvider";

function App() {
  return (
    <BrowserRouter>
      <TrafficLightProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="traffic-light" element={<TrafficLightPage />} />
            <Route path="traffic-lights" element={<Navigate to="/traffic-light" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </TrafficLightProvider>
    </BrowserRouter>
  );
}

export default App;
