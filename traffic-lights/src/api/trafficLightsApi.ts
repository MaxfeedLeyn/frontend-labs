import axios from 'axios'
import type { ColorLight } from '../types/colorLight'
import type { TrafficLight } from '../types/trafficLight';
const API_URL = "https://script.google.com/macros/s/AKfycbwYunrwiD3y3Txtzt9jrgiKhsA5D3qUNnnJLxNNYjbyF7qZ0C_yue-zbgddpMaqKPO7Lw/exec"

interface ApiResponse<T> {
  ok: boolean;
  data: T | null;
  error: {
    code: string;
    message: string;
  } | null;
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "text/plain;charset=utf-8",
  },
});

function handleApiResponse<T>(response: ApiResponse<T>): T {
  if (!response.ok || response.data === null) {
    throw new Error(
      response.error?.message ?? "Unknown API error"
    );
  }

  return response.data;
}


interface TrafficLightsData {
  trafficLights: TrafficLight[];
}

export async function getTrafficLights(): Promise<TrafficLight[]>{
    const response = await api.get<ApiResponse<TrafficLightsData>>("", {
        params: {
            action: "list",
        },
    });

    const data = handleApiResponse(response.data);

    return data.trafficLights;
}

interface UpdateTrafficLightData {
  trafficLight: TrafficLight;
}

export async function updateTrafficLight(id: string, currentSignal: ColorLight) {
    const response = await api.post<ApiResponse<UpdateTrafficLightData>>("", {
        action: "updateState",
        id,
        currentSignal
    });

    const data = handleApiResponse(response.data);

    return data.trafficLight;
}