import { useState, useEffect } from 'react';
import styled from 'styled-components';
import campaignService from '../services/campaignService';

const PreviewContainer = styled.div`
  background-color: #f3f4f6;
  border-radius: 0.5rem;
  padding: 1.5rem;
  margin: 1rem 0;
`;

const Stats = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const StatItem = styled.div`
  text-align: center;

  .label {
    font-size: 0.875rem;
    color: #6b7280;
  }

  .value {
    font-size: 1.5rem;
    font-weight: 600;
    color: #1f2937;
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

const AudiencePreview = ({ rules }) => {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalAudience: 0,
    activeCustomers: 0,
    avgSpent: 0
  });

  useEffect(() => {
    const previewAudience = async () => {
      if (!rules || rules.rules.length === 0) {
        setStats({
          totalAudience: 0,
          activeCustomers: 0,
          avgSpent: 0
        });
        return;
      }

      setLoading(true);
      try {
        const data = await campaignService.previewAudience(rules);
        setStats(data);
      } catch (error) {
        console.error('Error previewing audience:', error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce preview calls
    const timeoutId = setTimeout(() => {
      previewAudience();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [rules]);

  if (loading) {
    return (
      <PreviewContainer>
        <LoadingSpinner />
      </PreviewContainer>
    );
  }

  return (
    <PreviewContainer>
      <h3>Audience Preview</h3>
      <Stats>
        <StatItem>
          <div className="label">Total Audience</div>
          <div className="value">{stats.totalAudience.toLocaleString()}</div>
        </StatItem>
        <StatItem>
          <div className="label">Active Customers</div>
          <div className="value">{stats.activeCustomers.toLocaleString()}</div>
        </StatItem>
        <StatItem>
          <div className="label">Average Spent</div>
          <div className="value">₹{stats.avgSpent.toLocaleString()}</div>
        </StatItem>
      </Stats>
    </PreviewContainer>
  );
};

export default AudiencePreview;