import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import campaignService from '../services/campaignService';

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const Button = styled.button`
  background-color: #2563eb;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  font-weight: 500;
  
  &:hover {
    background-color: #1d4ed8;
  }
`;

const CampaignCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  margin-bottom: 1rem;
`;

const CampaignHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const CampaignTitle = styled.h3`
  margin: 0;
  color: #1f2937;
`;

const CampaignDate = styled.span`
  font-size: 0.875rem;
  color: #6b7280;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
`;

const StatItem = styled.div`
  text-align: center;

  .label {
    font-size: 0.875rem;
    color: #6b7280;
    margin-bottom: 0.25rem;
  }

  .value {
    font-size: 1.25rem;
    font-weight: 600;
    color: ${props => props.color || '#1f2937'};
  }
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  border: 3px solid #f3f4f6;
  border-radius: 50%;
  border-top: 3px solid #2563eb;
  width: 24px;
  height: 24px;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const CampaignList = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const data = await campaignService.getCampaigns();
        setCampaigns(data.campaigns);
      } catch (err) {
        setError('Failed to load campaigns');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ color: '#dc2626', padding: '2rem' }}>
        {error}
      </div>
    );
  }

  return (
    <div>
      <PageHeader>
        <h1>Campaigns</h1>
        <Link to="/campaigns/new">
          <Button>Create Campaign</Button>
        </Link>
      </PageHeader>
      
      {campaigns.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
          No campaigns found. Create your first campaign!
        </div>
      ) : (
        <div>
          {campaigns.map(campaign => (
            <CampaignCard key={campaign._id}>
              <CampaignHeader>
                <div>
                  <CampaignTitle>{campaign.name}</CampaignTitle>
                  <CampaignDate>
                    {new Date(campaign.createdAt).toLocaleDateString()}
                  </CampaignDate>
                </div>
                <span
                  style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.875rem',
                    backgroundColor: campaign.status === 'completed' ? '#dcfce7' : '#fee2e2',
                    color: campaign.status === 'completed' ? '#166534' : '#991b1b'
                  }}
                >
                  {campaign.status}
                </span>
              </CampaignHeader>

              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
                {campaign.description || 'No description provided'}
              </p>

              <StatsGrid>
                <StatItem>
                  <div className="label">Audience Size</div>
                  <div className="value">{campaign.audienceSize.toLocaleString()}</div>
                </StatItem>
                <StatItem color="#16a34a">
                  <div className="label">Delivered</div>
                  <div className="value">{campaign.stats.delivered.toLocaleString()}</div>
                </StatItem>
                <StatItem color="#dc2626">
                  <div className="label">Failed</div>
                  <div className="value">{campaign.stats.failed.toLocaleString()}</div>
                </StatItem>
                <StatItem>
                  <div className="label">Success Rate</div>
                  <div className="value">
                    {((campaign.stats.delivered / campaign.audienceSize) * 100).toFixed(1)}%
                  </div>
                </StatItem>
              </StatsGrid>
            </CampaignCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default CampaignList;