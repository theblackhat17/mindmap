import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Mindmaps
export const getMindmaps = () => api.get('/mindmaps');
export const getMindmap = (id) => api.get(`/mindmaps/${id}`);
export const createMindmap = (data) => api.post('/mindmaps', data);
export const updateMindmap = (id, data) => api.put(`/mindmaps/${id}`, data);
export const deleteMindmap = (id) => api.delete(`/mindmaps/${id}`);

// Nodes
export const getNodes = (params) => api.get('/nodes', { params });
export const getNode = (id) => api.get(`/nodes/${id}`);
export const createNode = (data) => api.post('/nodes', data);
export const updateNode = (id, data) => api.put(`/nodes/${id}`, data);
export const deleteNode = (id) => api.delete(`/nodes/${id}`);
export const searchNodes = (query) => api.post('/nodes/search', { query });

// Links
export const getLinks = (params) => api.get('/links', { params });
export const getNodeLinks = (nodeId) => api.get(`/links/node/${nodeId}`);
export const createLink = (data) => api.post('/links', data);
export const deleteLink = (id) => api.delete(`/links/${id}`);

// AI
export const suggestLinks = () => api.post('/ai/suggest-links');
export const applySuggestion = (data) => api.post('/ai/apply-suggestion', data);
export const analyzeNode = (data) => api.post('/ai/analyze-node', data);

// Templates
export const getTemplates = () => api.get('/templates');
export const loadTemplate = (templateId) => api.post(`/templates/load/${templateId}`);

// Share
export const createShare = (data) => api.post('/share', data);
export const getShare = (token) => api.get(`/share/${token}`);
export const deleteShare = (token) => api.delete(`/share/${token}`);

export default api;
