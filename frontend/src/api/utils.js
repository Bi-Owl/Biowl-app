import { auth } from '@/auth';

let serverTimeOffsetMs = 0;

export const syncServerTime = (response) => {
  const dateHeader = response?.headers?.get?.('date');
  if (dateHeader) {
    const serverMs = Date.parse(dateHeader);
    if (!Number.isNaN(serverMs)) {
      serverTimeOffsetMs = serverMs - Date.now();
    }
  }
};

export const getServerNow = () => Date.now() + serverTimeOffsetMs;

export const getAuthHeaders = () => {
  const token = auth.state.token;
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }), // Only add auth header if token exists
  };
};

export const handleResponse = async (response) => {
  syncServerTime(response);
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || 'خطایی رخ داد.');
    error.status = response.status;
    throw error;
  }
  return data;
};
