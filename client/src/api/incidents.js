
import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const getIncidents = (params) =>
  api.get('/incidents', { params }).then((r) => r.data);

export const getStats = () =>
  api.get('/incidents/stats').then((r) => r.data);

export const createIncident = (data) =>
  api.post('/incidents', data).then((r) => r.data);

export const updateIncident = (id, data) =>
  api.put(`/incidents/${id}`, data).then((r) => r.data);

export const changeStatus = (id, status, note) =>
  api.patch(`/incidents/${id}/status`, { status, note }).then((r) => r.data);

export const deleteIncident = (id) =>
  api.delete(`/incidents/${id}`);

// Turns any axios error into a readable string for the UI
export const getErrorMessage = (err) => {
  const data = err.response && err.response.data;

  if (data && data.errors) {
    return data.errors.map((e) => e.message).join(', ');
  }

  if (data && data.message) {
    return data.message;
  }

  return 'Cannot reach the server. Is it running?';
};
