import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Logo from './Logo';

const Footer = () => (
  <footer className="site-footer">
    <Container>
      <Row className="align-items-center">
        <Col md={6} className="mb-3 mb-md-0">
          <Logo size="sm" variant="full" />
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 10, marginBottom: 0 }}>
            Платформа для поиска работы и стажировок в университете
          </p>
        </Col>
        <Col md={6} style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', margin: 0 }}>
            © 2024 UniWork. Все права защищены.
          </p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', margin: '4px 0 0' }}>
            Разработано для студентов университета
          </p>
        </Col>
      </Row>
    </Container>
  </footer>
);

export default Footer;
