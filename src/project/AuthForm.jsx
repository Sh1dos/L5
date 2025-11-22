import React from 'react';
import { useForm } from 'react-hook-form';
import { useCallback } from 'react';
import './AuthForm.css';

const AuthForm = ({ onToggleForm, isLogin = true, onLoginSuccess }) => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors },
    setError 
  } = useForm();

  const onSubmit = useCallback((data) => {
  if (isLogin) {
    const savedUser = localStorage.getItem('user');
    
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user.email === data.email && user.password === data.password) {
        onLoginSuccess(user); 
        return;
      }
    }
      
      setError('password', { 
        type: 'manual', 
        message: 'Неверный email или пароль' 
      });
      
    } else {
      const userData = {
        email: data.email,
        password: data.password,
        username: data.username,
        registeredAt: new Date().toISOString()
      };
      
      onLoginSuccess(userData);
  }
}, [isLogin, setError, onLoginSuccess]);

  return (
    <div className="auth-form">
      <h2>{isLogin ? 'Авторизация' : 'Регистрация'}</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Email поле */}
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: 'Email обязателен',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Некорректный email'
              }
            })}
          />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>

        {/* Пароль поле */}
        <div className="form-group">
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            type="password"
            {...register('password', {
              required: 'Пароль обязателен',
              minLength: {
                value: 6,
                message: 'Пароль должен быть минимум 6 символов'
              }
            })}
          />
          {errors.password && <span className="error">{errors.password.message}</span>}
        </div>

        {/* Дополнительные поля для регистрации */}
        {!isLogin && (
          <div className="form-group">
            <label htmlFor="username">Имя пользователя</label>
            <input
              id="username"
              type="text"
              {...register('username', {
                required: 'Имя пользователя обязательно',
                minLength: {
                  value: 3,
                  message: 'Имя должно быть минимум 3 символа'
                }
              })}
            />
            {errors.username && <span className="error">{errors.username.message}</span>}
          </div>
        )}

        <button type="submit" className="submit-btn">
          {isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>
      </form>

      <div className="form-toggle">
        <button type="button" onClick={onToggleForm} className="toggle-btn">
          {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Есть аккаунт? Войти'}
        </button>
      </div>
    </div>
  );
};

export default AuthForm;