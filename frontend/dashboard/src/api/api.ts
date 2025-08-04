/**
 * API service for the InsightBoard dashboard
 * Handles all API requests to the backend
 */

// Base API URL - will be proxied to the backend in production
const API_BASE_URL = '/api';

// Default request headers
const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};

// Helper function to get auth headers
const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem('token');
  if (token) {
    return { Authorization: `Bearer ${token}` };
  }
  return {};
};

// Generic request function with error handling
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  try {
    const response = await fetch(url, options);
    
    // Handle non-2xx responses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Request failed with status ${response.status}`);
    }
    
    // Handle empty responses (like 204 No Content)
    if (response.status === 204) {
      return {} as T;
    }
    
    // Parse JSON response
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// Authentication API
export const authAPI = {
  login: async (email: string, password: string) => {
    return request<{ token: string, user: any }>(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: DEFAULT_HEADERS,
      body: JSON.stringify({ email, password }),
    });
  },
  
  register: async (userData: { firstName: string, lastName: string, email: string, password: string }) => {
    return request<{ token: string, user: any }>(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: DEFAULT_HEADERS,
      body: JSON.stringify(userData),
    });
  },
  
  logout: async () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    return Promise.resolve();
  },
  
  getCurrentUser: async () => {
    return request<{ user: any }>(`${API_BASE_URL}/auth/me`, {
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
};

// Events API
export const eventsAPI = {
  getEvents: async (params: { startDate?: string, endDate?: string, limit?: number, page?: number, type?: string }) => {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) queryParams.append(key, value.toString());
    });
    
    return request<{ events: any[], total: number, page: number, limit: number }>(
      `${API_BASE_URL}/events?${queryParams.toString()}`,
      {
        headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      }
    );
  },
  
  getEventTypes: async () => {
    return request<{ types: string[] }>(`${API_BASE_URL}/events/types`, {
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
  
  getEventStats: async (params: { startDate?: string, endDate?: string, type?: string }) => {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) queryParams.append(key, value.toString());
    });
    
    return request<{ totalEvents: number, uniqueUsers: number, stats: any[] }>(
      `${API_BASE_URL}/events/stats?${queryParams.toString()}`,
      {
        headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      }
    );
  },
};

// Dashboard API
export const dashboardAPI = {
  getOverview: async (timeRange: string) => {
    return request<{
      activeUsers: { current: number, previous: number },
      pageViews: { current: number, previous: number },
      events: { current: number, previous: number },
      conversionRate: { current: number, previous: number },
      timeOnSite: { current: number, previous: number },
      topPages: Array<{ path: string, views: number, avgTimeOnPage: number }>,
      activityTimeline: Array<{ date: string, events: number, users: number }>
    }>(`${API_BASE_URL}/dashboard/overview?timeRange=${timeRange}`, {
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
};

// Funnels API
export const funnelsAPI = {
  getFunnels: async () => {
    return request<{ funnels: any[] }>(`${API_BASE_URL}/funnels`, {
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
  
  getFunnelById: async (id: string) => {
    return request<{ funnel: any, steps: any[], conversionRates: any[] }>(
      `${API_BASE_URL}/funnels/${id}`,
      {
        headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      }
    );
  },
  
  createFunnel: async (funnelData: { name: string, description: string, steps: string[] }) => {
    return request<{ funnel: any }>(`${API_BASE_URL}/funnels`, {
      method: 'POST',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      body: JSON.stringify(funnelData),
    });
  },
  
  updateFunnel: async (id: string, funnelData: { name?: string, description?: string, steps?: string[] }) => {
    return request<{ funnel: any }>(`${API_BASE_URL}/funnels/${id}`, {
      method: 'PUT',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      body: JSON.stringify(funnelData),
    });
  },
  
  deleteFunnel: async (id: string) => {
    return request<void>(`${API_BASE_URL}/funnels/${id}`, {
      method: 'DELETE',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
};

// Heatmaps API
export const heatmapsAPI = {
  getHeatmaps: async () => {
    return request<{ heatmaps: any[] }>(`${API_BASE_URL}/heatmaps`, {
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
  
  getHeatmapById: async (id: string) => {
    return request<{ heatmap: any, clickData: any[] }>(
      `${API_BASE_URL}/heatmaps/${id}`,
      {
        headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      }
    );
  },
  
  createHeatmap: async (heatmapData: { name: string, url: string, selector?: string }) => {
    return request<{ heatmap: any }>(`${API_BASE_URL}/heatmaps`, {
      method: 'POST',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      body: JSON.stringify(heatmapData),
    });
  },
  
  deleteHeatmap: async (id: string) => {
    return request<void>(`${API_BASE_URL}/heatmaps/${id}`, {
      method: 'DELETE',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
};

// Custom Dashboards API
export const customDashboardsAPI = {
  getDashboards: async () => {
    return request<{ dashboards: any[] }>(`${API_BASE_URL}/custom-dashboards`, {
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
  
  getDashboardById: async (id: string) => {
    return request<{ dashboard: any, widgets: any[] }>(
      `${API_BASE_URL}/custom-dashboards/${id}`,
      {
        headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      }
    );
  },
  
  createDashboard: async (dashboardData: { name: string, description: string }) => {
    return request<{ dashboard: any }>(`${API_BASE_URL}/custom-dashboards`, {
      method: 'POST',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      body: JSON.stringify(dashboardData),
    });
  },
  
  updateDashboard: async (id: string, dashboardData: { name?: string, description?: string }) => {
    return request<{ dashboard: any }>(`${API_BASE_URL}/custom-dashboards/${id}`, {
      method: 'PUT',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      body: JSON.stringify(dashboardData),
    });
  },
  
  deleteDashboard: async (id: string) => {
    return request<void>(`${API_BASE_URL}/custom-dashboards/${id}`, {
      method: 'DELETE',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
  
  createWidget: async (dashboardId: string, widgetData: { type: string, name: string, config: any }) => {
    return request<{ widget: any }>(`${API_BASE_URL}/custom-dashboards/${dashboardId}/widgets`, {
      method: 'POST',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      body: JSON.stringify(widgetData),
    });
  },
  
  updateWidget: async (dashboardId: string, widgetId: string, widgetData: { name?: string, config?: any }) => {
    return request<{ widget: any }>(`${API_BASE_URL}/custom-dashboards/${dashboardId}/widgets/${widgetId}`, {
      method: 'PUT',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      body: JSON.stringify(widgetData),
    });
  },
  
  deleteWidget: async (dashboardId: string, widgetId: string) => {
    return request<void>(`${API_BASE_URL}/custom-dashboards/${dashboardId}/widgets/${widgetId}`, {
      method: 'DELETE',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
};

// Settings API
export const settingsAPI = {
  getSettings: async () => {
    return request<{ settings: any }>(`${API_BASE_URL}/settings`, {
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
  
  updateSettings: async (settingsData: any) => {
    return request<{ settings: any }>(`${API_BASE_URL}/settings`, {
      method: 'PUT',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
      body: JSON.stringify(settingsData),
    });
  },
  
  resetApiKey: async () => {
    return request<{ apiKey: string }>(`${API_BASE_URL}/settings/reset-api-key`, {
      method: 'POST',
      headers: { ...DEFAULT_HEADERS, ...getAuthHeaders() },
    });
  },
};

// Export a default API object with all services
const api = {
  auth: authAPI,
  events: eventsAPI,
  dashboard: dashboardAPI,
  funnels: funnelsAPI,
  heatmaps: heatmapsAPI,
  customDashboards: customDashboardsAPI,
  settings: settingsAPI,
};

export default api;