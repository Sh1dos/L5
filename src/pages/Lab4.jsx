import React, { useEffect, useState } from 'react' 
import { useLocation } from 'react-router-dom'   
import Container from '../project/Container'
import { useTheme } from '../context/Context' 

const Lab4 = () => {
  const [notification, setNotification] = useState('')
  const location = useLocation()
  const { isDark } = useTheme()  

  useEffect(() => {
    setNotification('Переключились на Лаб 4')
    const timer = setTimeout(() => setNotification(''), 2000)
    return () => clearTimeout(timer)
  }, [location.pathname])

  const textColor = isDark ? '#ecf0f1' : '#2c3e50'

  return (
    <div>
      {notification && (
        <div className="page-notification">
          {notification}
        </div>
      )}
      <Container>
        <h2>React Hooks & State Management</h2>
      
        <div style={{ 
          height: '200px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: '#375a7dff',
          borderRadius: '10px',
          border: '2px solid #000000ff',
          margin: '2rem 0'
        }}>
          <div style={{ textAlign: 'center', color: textColor }}>  {/* ← ДИНАМИЧЕСКИЙ ЦВЕТ */}
            <h3>Реализованные технологии</h3>
            <p>Context API • React Router • Redux • Hooks</p>
          </div>
        </div>

        <div style={{ 
          height: '150px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: '#4c6c8fff',  
          borderRadius: '10px',
          border: '2px solid #000000ff',
          margin: '1rem 0'
        }}>
          <div style={{ textAlign: 'center', color: textColor }}>  {/* ← ДИНАМИЧЕСКИЙ ЦВЕТ */}
            <h4>Основные функции:</h4>
            <p>Смена темы • Навигация • Глобальное состояние • Счетчик</p>
          </div>
        </div>
      
      </Container>
    </div>
  )
}

export default Lab4