import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const campaignService = {
  // Create a new campaign
  createCampaign: async (campaignData) => {
    try {
      console.log('Creating campaign with data:', campaignData);
      const response = await axios.post(`${API_URL}/campaigns`, campaignData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('Campaign created successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error creating campaign:', error.response?.data || error.message);
      throw error;
    }
  },

  // Get all campaigns
  getCampaigns: async (page = 1, limit = 10) => {
    const response = await axios.get(`${API_URL}/campaigns`, {
      params: { page, limit }
    });
    return response.data;
  },

  // Get campaign by ID
  getCampaignById: async (id) => {
    const response = await axios.get(`${API_URL}/campaigns/${id}`);
    return response.data;
  },

  // Preview audience size
  previewAudience: async (rules) => {
    const response = await axios.post(`${API_URL}/campaigns/preview`, { rules });
    return response.data;
  }
};

export default campaignService;