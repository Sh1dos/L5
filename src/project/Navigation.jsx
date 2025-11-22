import React from 'react'
import './Navigation.css'

const Navigation = ({ onLabSelect, currentLab }) => {
  return (
    <nav className="navigation">
      <ul className="nav-links">
        <li onClick={() => onLabSelect(2)}>Лаб 2</li>
        <li onClick={() => onLabSelect(3)}>Лаб 3</li>
        <li onClick={() => onLabSelect(4)}>Лаб 4</li>
      </ul>
    </nav>
  )
}

export default Navigation