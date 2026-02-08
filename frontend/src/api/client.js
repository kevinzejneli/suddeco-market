const API_BASE_URL = 'https://professionals.suddeco.com/api';

// Token management
let authToken = localStorage.getItem('auth_token');

export const setAuthToken = (token) => {
  authToken = token;
  if (token) {
    localStorage.setItem('auth_token', token);
  } else {
    localStorage.removeItem('auth_token');
  }
};

export const getAuthToken = () => authToken;

// API client
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
};

// Create entity wrapper with standard CRUD operations
const createEntity = (basePath) => ({
  async list(sortBy, limit) {
    const params = new URLSearchParams();
    if (sortBy) params.append('sort', sortBy);
    if (limit) params.append('limit', limit);
    const query = params.toString();
    return apiRequest(`${basePath}${query ? `?${query}` : ''}`);
  },

  async get(id) {
    return apiRequest(`${basePath}/${id}`);
  },

  async filter(query = {}, sortBy, limit) {
    return apiRequest(`${basePath}/filter`, {
      method: 'POST',
      body: JSON.stringify({ query, sort: sortBy, limit }),
    });
  },

  async create(data) {
    return apiRequest(basePath, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async update(id, data) {
    return apiRequest(`${basePath}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  async delete(id) {
    return apiRequest(`${basePath}/${id}`, {
      method: 'DELETE',
    });
  },
});

// Auth methods
export const auth = {
  async login(email, password) {
    const result = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (result.token) {
      setAuthToken(result.token);
    }
    return result;
  },

  async register(userData) {
    // userData should include: email, password, firstName, lastName, phone, city, zipCode
    // Optional: address, companyName, website, role, logo
    const result = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (result.token) {
      setAuthToken(result.token);
    }
    return result;
  },

  async me() {
    return apiRequest('/auth/me');
  },

  async updateProfile(data) {
    return apiRequest('/auth/me', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  async changePassword(currentPassword, newPassword) {
    return apiRequest('/auth/me/password', {
      method: 'PATCH',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },

  logout() {
    setAuthToken(null);
  },
};

// Export entities
export const Professional = createEntity('/professionals');
export const Project = createEntity('/projects');
export const DesignImage = createEntity('/design-images');
export const Review = createEntity('/reviews');
export const Message = {
  ...createEntity('/messages'),
  async getConversations() {
    return apiRequest('/messages/conversations');
  },
};

// Showcase Projects - custom entity for professional showcases
export const ShowcaseProject = {
  // Get all showcase projects for a professional (returns full project data)
  async getByEmail(email) {
    return apiRequest(`/showcase/${encodeURIComponent(email)}`);
  },

  // Get just the project IDs for a professional
  async getIdsByEmail(email) {
    return apiRequest(`/showcase/${encodeURIComponent(email)}/ids`);
  },

  // Add a project to showcase
  async add(professionalEmail, projectId, displayOrder = 0) {
    return apiRequest('/showcase', {
      method: 'POST',
      body: JSON.stringify({ professionalEmail, projectId, displayOrder }),
    });
  },

  // Remove a project from showcase
  async remove(professionalEmail, projectId) {
    return apiRequest(`/showcase/${encodeURIComponent(professionalEmail)}/${projectId}`, {
      method: 'DELETE',
    });
  },

  // Update display order
  async updateOrder(professionalEmail, projectIds) {
    return apiRequest('/showcase/order', {
      method: 'PUT',
      body: JSON.stringify({ professionalEmail, projectIds }),
    });
  },
};

// Project Rooms - areas within a project
export const ProjectRoom = {
  ...createEntity('/project-rooms'),

  // Get all rooms for a project
  async getByProject(projectId) {
    return apiRequest(`/project-rooms/project/${projectId}`);
  },

  // Bulk update rooms
  async bulkUpdate(rooms) {
    return apiRequest('/project-rooms/bulk', {
      method: 'PUT',
      body: JSON.stringify({ rooms }),
    });
  },
};

// Elements - scope of works items
export const Elements = {
  ...createEntity('/elements'),

  // Get all elements for a project
  async getByProject(projectId) {
    return apiRequest(`/elements/project/${projectId}`);
  },

  // Get elements for a specific room
  async getByRoom(roomId) {
    return apiRequest(`/elements/room/${roomId}`);
  },

  // Get project summary (totals and stats)
  async getSummary(projectId) {
    return apiRequest(`/elements/summary/${projectId}`);
  },

  // Get lookup data
  async getStages() {
    return apiRequest('/elements/lookup/stages');
  },

  async getTasks() {
    return apiRequest('/elements/lookup/tasks');
  },

  async getMaterials() {
    return apiRequest('/elements/lookup/materials');
  },
};

// Leads - project clients
export const Lead = {
  ...createEntity('/leads'),

  // Get leads by professional email
  async getByProfessional(email) {
    return apiRequest(`/leads/professional/${encodeURIComponent(email)}`);
  },
};

// Export as default for easy import
export default {
  auth,
  Professional,
  Project,
  DesignImage,
  Review,
  Message,
  ShowcaseProject,
  ProjectRoom,
  Elements,
  Lead,
};
