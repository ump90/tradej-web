import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
});

export type StartSimulationRequest = {
  symbol?: string;
  startTime?: string;
  endTime?: string;
  interval?: string;
  startMoney?: number;
  model?: string;
};

export type BasicResponse<T = any> = {
  success: boolean;
  message?: string;
  data?: T;
  total?: string;
};

export async function startSimulation(payload: StartSimulationRequest): Promise<BasicResponse> {
  const { data } = await client.post('/api/simulation/start', payload);
  return data;
}

export async function getDecisionLogs(simulationId?: string): Promise<BasicResponse<any[]>> {
  const { data } = await client.get('/api/simulation/decision-logs', { params: { simulationId } });
  return data;
}

export async function getTradeLogs(tradeId?: string): Promise<BasicResponse<any[]>> {
  const { data } = await client.get('/api/simulation/trade-logs', { params: { tradeId } });
  return data;
}

export async function getAllLogs(simulationId?: string): Promise<BasicResponse<{ decisionLogs: any[]; tradeLogs: any[] }>> {
  const { data } = await client.get('/api/simulation/all-logs', { params: { simulationId } });
  return data;
}

export async function getResults(simulationId: string): Promise<BasicResponse<any[]>> {
  const { data } = await client.get('/api/simulation/results', { params: { simulationId } });
  return data;
}

export type CurrentSimulationResponse = {
  success: boolean;
  simulationId?: string | null;
  isRunning?: boolean;
  message?: string;
};

export async function getCurrentSimulation(): Promise<CurrentSimulationResponse> {
  const { data } = await client.get('/api/simulation/current');
  return data;
}


