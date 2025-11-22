import React from 'react';
import './menu.css';

const Menu = ({ onLabSelect, currentLab }) => {
  const labs = [
  { id: 2, title: 'Lab 2: Hello World & Components' },
  { id: 3, title: 'Lab 3: Page Layout' },
  { id: 4, title: 'Lab 4: React Hooks & State Management' },
];

  return (
    <nav className="menu">
      <h3>Laboratory Works</h3>
      <ul>
        {labs.map(lab => (
          <li 
            key={lab.id}
            className={currentLab === lab.id ? 'active' : ''}
            onClick={() => onLabSelect(lab.id)}
          >
            {lab.title}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;