import axios from "axios";
import { getToken } from "./auth";

// Create a configured axios instance for the .NET Backend
export const api = axios.create({
  baseURL: 'http://localhost:5001/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Opportunities ───
export const fetchOpportunities = async (type?: string) => {
  const response = await api.get('/opportunities', { params: { type } });
  return response.data;
};

export const fetchOpportunityById = async (id: number | string) => {
  const response = await api.get(`/opportunities/${id}`);
  return response.data;
};

// ─── Recommendations ───
export const fetchRecommendations = async (userId: number) => {
  const response = await api.get(`/recommendations/${userId}`);
  return response.data;
};

// ─── User Profile ───
export const fetchUserProfile = async (userId?: number) => {
  const endpoint = userId ? `/users/${userId}` : '/users/latest';
  const response = await api.get(endpoint);
  return response.data;
};

export const updateUserProfile = async (id: number, data: {
  name?: string; email?: string; year?: string;
  branch?: string; college?: string; careerGoal?: string; bio?: string;
}) => {
  const response = await api.patch(`/users/${id}`, data);
  return response.data;
};

// ─── Auth ───
export const loginUser = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data; // { token, user }
};

export const registerUser = async (data: {
  name: string; email: string; password: string;
  year: string; branch: string; college: string;
  careerGoal: string; bio: string;
}) => {
  const response = await api.post('/auth/register', data);
  return response.data; // { token, user }
};

// ─── Deadlines ───
export const fetchDeadlines = async (userId: number) => {
  const response = await api.get(`/deadlines?userId=${userId}`);
  return response.data;
};

export const createDeadline = async (title: string, dueDate: string, userId?: number) => {
  const response = await api.post('/deadlines', { title, dueDate, isCompleted: false, userId });
  return response.data;
};

export const markDeadlineComplete = async (id: number) => {
  const response = await api.patch(`/deadlines/${id}/complete`);
  return response.data;
};

export const deleteDeadline = async (id: number) => {
  await api.delete(`/deadlines/${id}`);
};

// ─── Skills ───
export const logPracticeSession = async (skillId: number) => {
  const response = await api.patch(`/skills/${skillId}/practice`);
  return response.data;
};

export const fetchSkillSuggestions = async () => {
  const response = await api.get('/skills/suggestions');
  return response.data; // array of strings
};

export const addSkill = async (userId: number, name: string) => {
  const response = await api.post('/skills', { userId, name });
  return response.data;
};
