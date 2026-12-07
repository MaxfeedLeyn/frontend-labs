import type {ColorLight} from './colorLight'

export interface TrafficLight {
  id: string;
  currentSignal: ColorLight;
}