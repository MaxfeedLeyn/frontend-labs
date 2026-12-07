import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import Layout from "./templates/Layout";
import HomePage from "./pages/HomePage/HomePage";
import StatsPage from "./pages/StatsPage/StatsPage";
import TrafficLightPage from "./pages/TrafficLightPage/TrafficLightPage";
import NotFound from "./pages/NotFoundPage/NotFoundPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import ControlPage from "./pages/ControlPage/ControlPage";
import F1TrafficLightPage from "./pages/F1TrafficLightPage/F1TrafficLightPage";
import { AuthProvider } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import { TrafficLightProvider } from "./components/TrafficLightProvider/TrafficLightProvider";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <TrafficLightProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="traffic-light" element={<TrafficLightPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route element={<RequireAuth />}>
              <Route path="control" element={<ControlPage />} />
              <Route path="f1-traffic-light" element={<F1TrafficLightPage />} />
            </Route>
            <Route path="traffic-lights" element={<Navigate to="/traffic-light" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </TrafficLightProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
