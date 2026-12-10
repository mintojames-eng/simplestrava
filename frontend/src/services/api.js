import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Convert API and network errors into safe, user-friendly messages.
 */
export function getFriendlyErrorMessage(error, fallbackMessage = 'Something went wrong. Please try again.') {
  // Network error or backend server unreachable
  if (!error?.response) {
    return 'Server is unavailable. Please try again.';
  }

  // Never expose internal 5xx technical details to users
  if (error.response.status >= 500) {
    return fallbackMessage;
  }

  if (error.response.data?.message) {
    return error.response.data.message;
  }

  return fallbackMessage;
}

export async function checkHealth() {
  const response = await apiClient.get('/health');
  return response.data;
}

export async function fetchActivities(params = {}) {
  const response = await apiClient.get('/activities', { params });
  return response.data;
}

export async function fetchActivityById(id) {
  const response = await apiClient.get(`/activities/${id}`);
  return response.data;
}

export async function createActivity(activityData) {
  const response = await apiClient.post('/activities', activityData);
  return response.data;
}

export async function updateActivity(id, activityData) {
  const response = await apiClient.put(`/activities/${id}`, activityData);
  return response.data;
}

export async function deleteActivity(id) {
  const response = await apiClient.delete(`/activities/${id}`);
  return response.data;
}

export default apiClient;
