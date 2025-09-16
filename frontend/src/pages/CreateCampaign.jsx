import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import RuleBuilder from '../components/RuleBuilder';
import AudiencePreview from '../components/AudiencePreview';
import campaignService from '../services/campaignService';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const FormSection = styled.div`
  background: white;
  border-radius: 0.5rem;
  padding: 2rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  margin-bottom: 1rem;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  margin-bottom: 1rem;
  min-height: 100px;
  resize: vertical;
`;

const Button = styled.button`
  background-color: #2563eb;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  font-weight: 500;
  width: 100%;
  
  &:hover {
    background-color: #1d4ed8;
  }

  &:disabled {
    background-color: #93c5fd;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  color: #dc2626;
  font-size: 0.875rem;
  margin-bottom: 1rem;
`;

const CreateCampaign = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [campaign, setCampaign] = useState({
    name: '',
    description: '',
    message: '',
    rules: { condition: 'AND', rules: [] }
  });

  const handleRulesChange = (newRules) => {
    setCampaign(prev => ({
      ...prev,
      rules: newRules
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate form
      if (!campaign.name.trim()) {
        throw new Error('Campaign name is required');
      }
      if (!campaign.message.trim()) {
        throw new Error('Campaign message is required');
      }
      if (!campaign.rules || !campaign.rules.rules || campaign.rules.rules.length === 0) {
        throw new Error('At least one audience rule is required');
      }

      console.log('Submitting campaign:', campaign);

      // Create campaign
      const response = await campaignService.createCampaign(campaign);
      console.log('Campaign created:', response);
      
      // Show success message before navigation
      alert('Campaign created successfully!');
      navigate('/campaigns');
    } catch (err) {
      setError(err.message || 'Failed to create campaign');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h1>Create New Campaign</h1>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <form onSubmit={handleSubmit}>
        <FormSection>
          <h2>Campaign Details</h2>
          <Input
            type="text"
            placeholder="Campaign Name"
            value={campaign.name}
            onChange={(e) => setCampaign(prev => ({ ...prev, name: e.target.value }))}
          />
          <TextArea
            placeholder="Campaign Description (optional)"
            value={campaign.description}
            onChange={(e) => setCampaign(prev => ({ ...prev, description: e.target.value }))}
          />
        </FormSection>

        <FormSection>
          <h2>Audience Rules</h2>
          <RuleBuilder 
            rules={campaign.rules}
            onChange={handleRulesChange}
          />
          <AudiencePreview rules={campaign.rules} />
        </FormSection>

        <FormSection>
          <h2>Message</h2>
          <TextArea
            placeholder="Enter your campaign message. Use {firstName} for personalization."
            value={campaign.message}
            onChange={(e) => setCampaign(prev => ({ ...prev, message: e.target.value }))}
          />
          <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
            Example: "Hi {firstName}, here's 10% off on your next order!"
          </p>
        </FormSection>

        <Button type="submit" disabled={loading}>
          {loading ? 'Creating Campaign...' : 'Create Campaign'}
        </Button>
      </form>
    </Container>
  );
};

export default CreateCampaign;