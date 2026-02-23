const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Helper function for API calls
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Projects API
export const projectsAPI = {
  getAll: () => apiCall('/api/projects'),
  getById: (id: number) => apiCall(`/api/projects/${id}`),
  create: (data: any) => apiCall('/api/projects', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: any) => apiCall(`/api/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  register: (data: any) => apiCall('/api/register-project', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// Credits API
export const creditsAPI = {
  getAll: () => apiCall('/api/credits'),
  getById: (id: string) => apiCall(`/api/credits/${id}`),
  create: (data: any) => apiCall('/api/credits', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  transfer: (data: any) => apiCall('/api/transfer-credits', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// MRV Reports API
export const mrvReportsAPI = {
  getAll: () => apiCall('/api/mrv-reports'),
  getById: (id: number) => apiCall(`/api/mrv-reports/${id}`),
  create: (data: any) => apiCall('/api/mrv-reports', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: any) => apiCall(`/api/mrv-reports/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  verify: (id: number, data: any) => apiCall(`/api/verify-report/${id}`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  submit: (data: any) => apiCall('/api/submit-mrv-report', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// Marketplace API
export const marketplaceAPI = {
  getAll: () => apiCall('/api/marketplace'),
  getById: (id: string) => apiCall(`/api/marketplace/${id}`),
  create: (data: any) => apiCall('/api/marketplace', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => apiCall('/api/dashboard'),
};

// Activity API
export const activityAPI = {
  getRecent: () => apiCall('/api/recent-activity'),
  getTransfers: () => apiCall('/api/transfers'),
};

// Health Check
export const healthAPI = {
  check: () => apiCall('/api/health'),
};
