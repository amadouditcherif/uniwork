import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Alert, Form, Modal } from 'react-bootstrap';
import { vacanciesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

const VacancyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [vacancy, setVacancy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  useEffect(() => {
    loadVacancy();
  }, [id]);

  const loadVacancy = async () => {
    try {
      setLoading(true);
      const response = await vacanciesAPI.getById(id);
      setVacancy(response.data.data);
    } catch (err) {
      console.error('Error loading vacancy:', err);
      setError('Вакансия не найдена или была удалена.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setApplying(true);
    try {
      await vacanciesAPI.apply(id, { coverLetter });
      setApplySuccess(true);
      setShowApplyModal(false);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Ошибка при подаче заявки');
    } finally {
      setApplying(false);
    }
  };

  const formatSalary = (salary) => {
    if (!salary || (!salary.min && !salary.max)) return 'Не указана';
    if (salary.min && salary.max) return `${salary.min} - ${salary.max} ${salary.currency}`;
    if (salary.min) return `от ${salary.min} ${salary.currency}`;
    if (salary.max) return `до ${salary.max} ${salary.currency}`;
  };

  const getWorkTypeBadge = (workType) => {
    const variants = {
      'full-time': 'primary',
      'part-time': 'success',
      'internship': 'warning',
      'remote': 'info',
      'seasonal': 'secondary'
    };
    return variants[workType] || 'secondary';
  };

  const getWorkTypeLabel = (workType) => {
    const labels = {
      'full-time': 'Полный день',
      'part-time': 'Частичная занятость',
      'internship': 'Стажировка',
      'remote': 'Удаленная работа',
      'seasonal': 'Сезонная работа'
    };
    return labels[workType] || workType;
  };

  const getCategoryLabel = (category) => {
    const labels = {
      'teaching': 'Преподавание',
      'research': 'Исследования',
      'administrative': 'Административная',
      'technical': 'Техническая',
      'scientific': 'Научная',
      'cultural': 'Культурная',
      'sports': 'Спортивная',
      'other': 'Другая'
    };
    return labels[category] || category;
  };

  if (loading) return <LoadingSpinner message="Загрузка вакансии..." />;
  if (error) return <Alert variant="danger" className="m-4">{error}</Alert>;
  if (!vacancy) return <Alert variant="warning" className="m-4">Вакансия не найдена</Alert>;

  const isExpired = vacancy.deadline && new Date() > new Date(vacancy.deadline);

  return (
    <Container className="my-4">
      {/* Уведомления */}
      {applySuccess && (
        <Alert variant="success" className="mb-4">
          <h5>🎉 Заявка подана успешно!</h5>
          <p className="mb-0">Ваша заявка отправлена работодателю. Ожидайте ответа.</p>
        </Alert>
      )}

      {error && (
        <Alert variant="danger" className="mb-4">
          {error}
        </Alert>
      )}

      <Row>
        <Col lg={8}>
          {/* Основная информация о вакансии */}
          <Card className="mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h1 className="h2 mb-2">{vacancy.title}</h1>
                  <h5 className="text-muted mb-3">{vacancy.employer?.companyName}</h5>
                </div>
                <Badge bg={getWorkTypeBadge(vacancy.workType)} className="fs-6">
                  {getWorkTypeLabel(vacancy.workType)}
                </Badge>
              </div>

              <div className="mb-4">
                <Badge bg="secondary" className="me-2 mb-2">
                  🏛️ {vacancy.department}
                </Badge>
                <Badge bg="info" className="me-2 mb-2">
                  📁 {getCategoryLabel(vacancy.category)}
                </Badge>
                <Badge bg="success" className="me-2 mb-2">
                  💰 {formatSalary(vacancy.salary)}
                </Badge>
                {vacancy.location && (
                  <Badge bg="warning" className="me-2 mb-2">
                    📍 {vacancy.location}
                  </Badge>
                )}
                {isExpired && (
                  <Badge bg="danger" className="mb-2">
                    ⏰ Срок истек
                  </Badge>
                )}
              </div>

              {/* Описание */}
              <div className="mb-4">
                <h5>📝 Описание вакансии</h5>
                <p className="lead" style={{ whiteSpace: 'pre-wrap' }}>
                  {vacancy.description}
                </p>
              </div>

              {/* Требования */}
              {vacancy.requirements && vacancy.requirements.length > 0 && (
                <div className="mb-4">
                  <h5>🎯 Требования</h5>
                  <ul>
                    {vacancy.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Навыки */}
              {vacancy.skills && vacancy.skills.length > 0 && (
                <div className="mb-4">
                  <h5>🛠️ Требуемые навыки</h5>
                  <div>
                    {vacancy.skills.map((skill, index) => (
                      <Badge key={index} bg="outline-primary" className="me-2 mb-2 p-2">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Дедлайн */}
              {vacancy.deadline && (
                <div className="mb-4">
                  <h5>⏰ Срок подачи заявок</h5>
                  <p className={isExpired ? 'text-danger' : 'text-success'}>
                    {new Date(vacancy.deadline).toLocaleDateString('ru-RU')}
                    {isExpired && ' (истек)'}
                  </p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          {/* Боковая панель */}
          <Card className="sticky-top" style={{ top: '100px' }}>
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">📨 Подать заявку</h5>
            </Card.Header>
            <Card.Body>
              {/* Информация о работодателе */}
              {vacancy.employer && (
                <div className="mb-4">
                  <h6>💼 Работодатель</h6>
                  <p className="mb-1"><strong>{vacancy.employer.companyName}</strong></p>
                  {vacancy.employer.contactPerson && (
                    <p className="mb-1">Контактное лицо: {vacancy.employer.contactPerson}</p>
                  )}
                  {vacancy.employer.phone && (
                    <p className="mb-1">📞 {vacancy.employer.phone}</p>
                  )}
                  {vacancy.employer.description && (
                    <p className="small text-muted mt-2">{vacancy.employer.description}</p>
                  )}
                </div>
              )}

              {/* Кнопка подачи заявки */}
              {user ? (
                user.role === 'student' ? (
                  <>
                    {isExpired ? (
                      <Button variant="secondary" disabled className="w-100">
                        ⏰ Срок подачи истек
                      </Button>
                    ) : (
                      <Button 
                        variant="success" 
                        className="w-100"
                        onClick={() => setShowApplyModal(true)}
                      >
                        📨 Подать заявку
                      </Button>
                    )}
                    <div className="text-center mt-2">
                      <small className="text-muted">
                        Заявка будет отправлена работодателю
                      </small>
                    </div>
                  </>
                ) : (
                  <Alert variant="info" className="small">
                    Только студенты могут подавать заявки на вакансии
                  </Alert>
                )
              ) : (
                <>
                  <Button as={Link} to="/login" variant="primary" className="w-100 mb-2">
                    🔑 Войти для подачи заявки
                  </Button>
                  <Button as={Link} to="/register" variant="outline-primary" className="w-100">
                    📝 Зарегистрироваться
                  </Button>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Модальное окно подачи заявки */}
      <Modal show={showApplyModal} onHide={() => setShowApplyModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>📨 Подача заявки</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Сопроводительное письмо (необязательно)</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Расскажите, почему вы подходите для этой вакансии..."
              />
            </Form.Group>
          </Form>
          <Alert variant="info" className="small">
            📋 Ваши данные из профиля будут автоматически прикреплены к заявке.
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowApplyModal(false)}>
            Отмена
          </Button>
          <Button variant="success" onClick={handleApply} disabled={applying}>
            {applying ? 'Отправка...' : '📨 Отправить заявку'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default VacancyDetail;