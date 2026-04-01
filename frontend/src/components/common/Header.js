import React from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Logo from './Logo';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initial = user?.email ? user.email[0].toUpperCase() : '?';

  return (
    <Navbar expand="lg" className="uni-navbar" style={{ minHeight: 64 }}>
      <Container style={{ display: 'flex', alignItems: 'center' }}>
        <Navbar.Brand as={Link} to="/" style={{ marginRight: 32 }}>
          <Logo size="md" variant="full" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav"
          style={{ border: '1px solid rgba(255,255,255,0.25)', padding: '5px 9px' }} />

        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto" style={{ gap: 2 }}>
            <Nav.Link as={Link} to="/vacancies">Вакансии</Nav.Link>
            {user && user.role === 'student' && (
              <Nav.Link as={Link} to="/applications">Мои заявки</Nav.Link>
            )}
            {user && (
              <Nav.Link as={Link} to="/dashboard">Кабинет</Nav.Link>
            )}
          </Nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {user ? (
              <>
                <Link to="/dashboard" className="user-pill">
                  <div className="avatar-circle">{initial}</div>
                  <span style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.email}
                  </span>
                </Link>
                <button onClick={handleLogout} className="btn-nav-outline" style={{ cursor: 'pointer' }}>
                  Выйти
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-nav-outline">Войти</Link>
                <Link to="/register" className="btn-nav-solid">Регистрация</Link>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
