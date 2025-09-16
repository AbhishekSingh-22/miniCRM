import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const NavContainer = styled.nav`
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 1rem 2rem;
`;

const NavList = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
`;

const NavItem = styled.li`
  a {
    text-decoration: none;
    color: ${props => props.active ? '#2563eb' : '#4b5563'};
    font-weight: ${props => props.active ? '600' : '500'};
    &:hover {
      color: #2563eb;
    }
  }
`;

const Navbar = () => {
  const location = useLocation();

  return (
    <NavContainer>
      <NavList>
        <NavItem active={location.pathname === '/'}>
          <Link to="/">Dashboard</Link>
        </NavItem>
        <NavItem active={location.pathname === '/campaigns'}>
          <Link to="/campaigns">Campaigns</Link>
        </NavItem>
        <NavItem active={location.pathname === '/customers'}>
          <Link to="/customers">Customers</Link>
        </NavItem>
        <NavItem active={location.pathname === '/orders'}>
          <Link to="/orders">Orders</Link>
        </NavItem>
      </NavList>
    </NavContainer>
  );
};

export default Navbar;