import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './project/Header'
import Footer from './project/Footer'
import { Provider, useTheme } from './context/Context' 
import useLoginState from './hooks/useLoginState'

import Lab2 from './pages/Lab2'
import Lab3 from './pages/Lab3'
import Lab4 from './pages/Lab4'
import Lab5 from './pages/Lab5'

function AppContent() {
  const { isDark } = useTheme()
  const { isLoggedIn, user, login, logout } = useLoginState() // ← ДОБАВЬ isLoggedIn и login

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Header user={user} onLogout={logout}/>
      <div className="content-area">
        <Routes>
          <Route path="/lab2" element={<Lab2 />} />
          <Route path="/lab3" element={<Lab3 />} />
          <Route path="/lab4" element={<Lab4 />} />
          <Route path="/lab5" element={
            <Lab5 
              isLoggedIn={isLoggedIn}  // ← ПЕРЕДАЙ ПРОПСЫ
              user={user} 
              onLogin={login} 
            />
          } />
          <Route path="/" element={<Lab2 />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Provider>
      <AppContent />
    </Provider>
  )
}

export default App