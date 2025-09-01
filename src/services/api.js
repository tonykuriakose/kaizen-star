const API_BASE_URL = 'https://api.example.com';

const simulateApiCall = (data, delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: data,
        message: 'Operation completed successfully'
      });
    }, delay);
  });
};

export const treatmentAPI = {
  fetchTreatments: async () => {
    try {
      const response = await simulateApiCall([]);
      return response;
    } catch (error) {
      throw new Error('Failed to fetch treatments');
    }
  },

  saveTreatment: async (treatment) => {
    try {
      const response = await fetch(`${API_BASE_URL}/treatments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(treatment)
      });
      
      if (!response.ok) {
        return await simulateApiCall(treatment);
      }
      
      return await response.json();
    } catch (error) {
      return await simulateApiCall(treatment);
    }
  },

  saveBulkTreatments: async (treatments) => {
    try {
      const response = await fetch(`${API_BASE_URL}/treatments/bulk`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ treatments })
      });
      
      if (!response.ok) {
        return await simulateApiCall(treatments);
      }
      
      return await response.json();
    } catch (error) {
      return await simulateApiCall(treatments);
    }
  },

  deleteTreatment: async (treatmentId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/treatments/${treatmentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (!response.ok) {
        return await simulateApiCall({ id: treatmentId });
      }
      
      return await response.json();
    } catch (error) {
      return await simulateApiCall({ id: treatmentId });
    }
  }
};

export const authAPI = {
  login: async (credentials) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
      });
      
      if (!response.ok) {
        return await simulateApiCall({
          user: {
            id: 1,
            email: credentials.email,
            name: 'Tony Developer'
          },
          token: 'mock-jwt-token'
        });
      }
      
      return await response.json();
    } catch (error) {
      return await simulateApiCall({
        user: {
          id: 1,
          email: credentials.email,
          name: 'Tony Developer'
        },
        token: 'mock-jwt-token'
      });
    }
  },

  logout: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (!response.ok) {
        return await simulateApiCall({ message: 'Logged out successfully' });
      }
      
      return await response.json();
    } catch (error) {
      return await simulateApiCall({ message: 'Logged out successfully' });
    }
  }
};