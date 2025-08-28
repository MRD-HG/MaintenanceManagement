const API_BASE_URL = 'https://5000-il4lbgu7dahrw4kgl7ui3-439345b6.manus.computer/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      
      return response;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication
  async login(username, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    
    if (response.access_token) {
      this.setToken(response.access_token);
    }
    
    return response;
  }

  async logout() {
    this.setToken(null);
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  // Users
  async getUsers(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/users${queryString ? `?${queryString}` : ''}`);
  }

  async createUser(userData) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateUser(userId, userData) {
    return this.request(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUser(userId) {
    return this.request(`/users/${userId}`, {
      method: 'DELETE',
    });
  }

  // Equipment
  async getEquipment(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/equipment${queryString ? `?${queryString}` : ''}`);
  }

  async createEquipment(equipmentData) {
    return this.request('/equipment', {
      method: 'POST',
      body: JSON.stringify(equipmentData),
    });
  }

  async updateEquipment(equipmentId, equipmentData) {
    return this.request(`/equipment/${equipmentId}`, {
      method: 'PUT',
      body: JSON.stringify(equipmentData),
    });
  }

  async deleteEquipment(equipmentId) {
    return this.request(`/equipment/${equipmentId}`, {
      method: 'DELETE',
    });
  }

  // Categories
  async getCategories() {
    return this.request('/categories');
  }

  async createCategory(categoryData) {
    return this.request('/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData),
    });
  }

  // Interventions
  async getInterventions(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/interventions${queryString ? `?${queryString}` : ''}`);
  }

  async createIntervention(interventionData) {
    return this.request('/interventions', {
      method: 'POST',
      body: JSON.stringify(interventionData),
    });
  }

  async updateIntervention(interventionId, interventionData) {
    return this.request(`/interventions/${interventionId}`, {
      method: 'PUT',
      body: JSON.stringify(interventionData),
    });
  }

  async deleteIntervention(interventionId) {
    return this.request(`/interventions/${interventionId}`, {
      method: 'DELETE',
    });
  }

  // Intervention Requests
  async getInterventionRequests(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/intervention-requests${queryString ? `?${queryString}` : ''}`);
  }

  async createInterventionRequest(requestData) {
    return this.request('/intervention-requests', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  }

  // Calendar/Planning
  async getCalendarData(startDate, endDate) {
    const params = new URLSearchParams();
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    return this.request(`/planning/calendar?${params.toString()}`);
  }

  // Dashboard
  async getDashboardSummary() {
    return this.request('/dashboard/summary');
  }

  async getInterventionsByMonth() {
    return this.request('/dashboard/charts/interventions-by-month');
  }

  async getEquipmentStatusChart() {
    return this.request('/dashboard/charts/equipment-status');
  }

  async getMaintenanceCostsChart() {
    return this.request('/dashboard/charts/maintenance-costs');
  }

  async getRecentActivities(limit = 10) {
    return this.request(`/dashboard/recent-activities?limit=${limit}`);
  }

  async getUpcomingMaintenance() {
    return this.request('/dashboard/upcoming-maintenance');
  }

  // Master Data
  async getTeams() {
    return this.request('/teams');
  }

  async createTeam(teamData) {
    return this.request('/teams', {
      method: 'POST',
      body: JSON.stringify(teamData),
    });
  }

  async getSubcontractors() {
    return this.request('/subcontractors');
  }

  async createSubcontractor(subcontractorData) {
    return this.request('/subcontractors', {
      method: 'POST',
      body: JSON.stringify(subcontractorData),
    });
  }

  async getBreakdownCauses() {
    return this.request('/breakdown-causes');
  }

  async createBreakdownCause(causeData) {
    return this.request('/breakdown-causes', {
      method: 'POST',
      body: JSON.stringify(causeData),
    });
  }

  async getTriggers() {
    return this.request('/triggers');
  }

  async createTrigger(triggerData) {
    return this.request('/triggers', {
      method: 'POST',
      body: JSON.stringify(triggerData),
    });
  }

  async getWorkstations() {
    return this.request('/workstations');
  }

  async createWorkstation(workstationData) {
    return this.request('/workstations', {
      method: 'POST',
      body: JSON.stringify(workstationData),
    });
  }

  async getSpareParts(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/spare-parts${queryString ? `?${queryString}` : ''}`);
  }

  async createSparePart(sparePartData) {
    return this.request('/spare-parts', {
      method: 'POST',
      body: JSON.stringify(sparePartData),
    });
  }

  // Reports
  async getInterventionReports(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/reports/interventions${queryString ? `?${queryString}` : ''}`);
  }

  async getCostReports(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/reports/costs${queryString ? `?${queryString}` : ''}`);
  }

  async getStatistics(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/reports/statistics${queryString ? `?${queryString}` : ''}`);
  }

  async getKPIs(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/reports/kpis${queryString ? `?${queryString}` : ''}`);
  }

  async getStockRupture() {
    return this.request('/reports/stock-rupture');
  }

  async getOperationalStatus(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/reports/operational-status${queryString ? `?${queryString}` : ''}`);
  }
}

export const apiService = new ApiService();

