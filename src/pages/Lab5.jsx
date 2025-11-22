import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Container from '../project/Container';
import AuthForm from '../project/AuthForm';
import FeedbackForm from '../project/FeedbackForm';
import FeedbackList from '../project/FeedbackList';

const Lab5 = ({ isLoggedIn, user, onLogin }) => {  // ← ИСПРАВЬ onlogin НА onLogin
  const [isLogin, setIsLogin] = useState(true);
  const [feedbacks, setFeedbacks] = useState([]);
  const [notification, setNotification] = useState('');
  const location = useLocation();

  useEffect(() => {
    setNotification('Переключились на Лаб 5');
    const timer = setTimeout(() => setNotification(''), 2000);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleToggleForm = () => {
    setIsLogin(!isLogin);
  };

  const handleAddFeedback = (newFeedback) => {
    setFeedbacks(prev => [newFeedback, ...prev]);
  };

  const handleDeleteFeedback = (feedbackId) => {
    setFeedbacks(prev => prev.filter(feedback => feedback.id !== feedbackId));
  };

  const handleLoginSuccess = (userData) => {
    onLogin(userData);  // ← ТЕПЕРЬ ФУНКЦИЯ СУЩЕСТВУЕТ
  };

  return (
    <div>
      {notification && (
        <div className="page-notification">
          {notification}
        </div>
      )}
      
      <Container>
        <h2>Формы и Авторизация</h2>
        
        {isLoggedIn ? (
          <div style={{ borderTop: '2px solid #ecf0f1', paddingTop: '3rem' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>
              Система обратной связи
            </h3>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center',
              gap: '3rem',
              flexWrap: 'wrap'
            }}>
              <FeedbackForm 
                onAddFeedback={handleAddFeedback} 
                currentUser={user} 
              />
              <FeedbackList 
                feedbacks={feedbacks} 
                onDeleteFeedback={handleDeleteFeedback} 
              />
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: '3rem' }}>
            <AuthForm 
              isLogin={isLogin} 
              onToggleForm={handleToggleForm} 
              onLoginSuccess={handleLoginSuccess} 
            />
          </div>
        )}
      </Container>
    </div>
  );
};

export default Lab5;