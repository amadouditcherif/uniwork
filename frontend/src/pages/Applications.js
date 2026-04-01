import React from 'react';
import { Container, Row, Col, Card, Alert, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Applications = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <Container className="my-5">
        <Alert variant="warning">
          Пожалуйста, войдите в систему для просмотра ваших заявок.
        </Alert>
      </Container>
    );
  }

  if (user.role !== 'student') {
    return (
      <Container className="my-5">
        <Alert variant="info">
          Эта страница доступна только для студентов.
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>📨 Мои заявки</h1>
            <Button as={Link} to="/vacancies" variant="primary">
              🔍 Найти еще вакансии
            </Button>
          </div>

          {/* Заглушка - в реальном приложении здесь будут реальные заявки */}
          <Card>
            <Card.Body className="text-center py-5">
              <div className="fs-1 mb-3">📋</div>
              <h4>У вас пока нет заявок</h4>
              <p className="text-muted mb-4">
                Найдите интересные вакансии и подайте заявку, чтобы отслеживать их здесь.
              </p>
              <Button as={Link} to="/vacancies" variant="primary" size="lg">
                🔍 Найти вакансии
              </Button>
            </Card.Body>
          </Card>

          {/* Пример заявки (для демонстрации) */}
          <Card className="mt-4">
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Пример заявки</h5>
                <span className="badge bg-warning">На рассмотрении</span>
              </div>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={8}>
                  <h6>Ассистент преподавателя по программированию</h6>
                  <p className="text-muted mb-2">Университетский IT-центр</p>
                  <p className="mb-0">
                    <small>Подана: {new Date().toLocaleDateString('ru-RU')}</small>
                  </p>
                </Col>
                <Col md={4} className="text-end">
                  <Button variant="outline-primary" size="sm" disabled>
                    📊 Отслеживать
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Applications;