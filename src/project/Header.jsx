import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './header.css'
import { useTheme } from '../context/Context';

const Header = ({ user, onLogout }) => {  
  const {isDark, toggleTheme} = useTheme();
  const location = useLocation()

  return (
    <header className="header">
      <div className="nav-brand">Web Development Labs</div>
      <nav className="header-nav">
        <Link 
          to="/lab2" 
          className={location.pathname === '/lab2' ? 'nav-btn active' : 'nav-btn'}
        >
          Лаб 2
        </Link>
        <Link 
          to="/lab3" 
          className={location.pathname === '/lab3' ? 'nav-btn active' : 'nav-btn'}
        >
          Лаб 3
        </Link>
        <Link 
          to="/lab4" 
          className={location.pathname === '/lab4' ? 'nav-btn active' : 'nav-btn'}
        >
          Лаб 4
        </Link>
        <Link 
          to="/lab5" 
          className={location.pathname === '/lab5' ? 'nav-btn active' : 'nav-btn'}
        >
          Лаб 5
        </Link>
      </nav>
      
      <div className="header-right">
        {/* Профиль пользователя */}
        {user && (
          <div className="user-profile">
            <span className="username">Привет, {user.username}!</span>
            <button onClick={onLogout} className="logout-btn">
              Выйти
            </button>
          </div>
        )}
        
        {/* Переключатель темы */}
        <button onClick={toggleTheme} className="theme-toggle">
          {isDark ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  )
}

export default Header