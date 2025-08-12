// API utility for authentication
const API_URL = 'http://localhost:5000/api/v1/auth';

// Set auth token header
const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  }
};

// Register user
const register = async (userData) => {
  const config = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: config.headers,
    body: JSON.stringify(userData)
  });

  const data = await response.json();

  if (data.success) {
    setAuthToken(data.token);
  }

  return data;
};

// Login user
const login = async (userData) => {
  const config = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: config.headers,
    body: JSON.stringify(userData)
  });

  const data = await response.json();

  if (data.success) {
    setAuthToken(data.token);
  }

  return data;
};

// Get current user
const getCurrentUser = async () => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    return null;
  }

  const config = {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  };

  const response = await fetch(`${API_URL}/me`, config);
  const data = await response.json();

  return data;
};

// Update user profile
const updateProfile = async (profileData) => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    return { success: false, error: 'No token found' };
  }

  const config = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  };

  const response = await fetch(`${API_URL}/updateprofile`, {
    method: 'PUT',
    headers: config.headers,
    body: JSON.stringify(profileData)
  });

  const data = await response.json();

  if (data.success) {
    // Update user context with new data
    return data;
  }

  return data;
};

// Logout user
const logout = () => {
  setAuthToken(null);
};

export default {
  register,
  login,
  getCurrentUser,
  updateProfile,
  logout
};