import styled from 'styled-components';

const DashboardContainer = styled.div`
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
`;

const Card = styled.div`
  background: white;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
`;

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <DashboardContainer>
        <Card>
          <h3>Total Customers</h3>
          {/* Add customer stats */}
        </Card>
        <Card>
          <h3>Active Campaigns</h3>
          {/* Add campaign stats */}
        </Card>
        <Card>
          <h3>Recent Orders</h3>
          {/* Add order stats */}
        </Card>
      </DashboardContainer>
    </div>
  );
};

export default Dashboard;