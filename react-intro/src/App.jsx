// Задание 1. Карточка студента
import { useState } from 'react';
import './App.css';

export default function App() {
  const studentName = 'Песцов Патрик';
  const groupName = 'ПКС-21-1';

  const [showSkills, setShowSkills] = useState(false);

  function toggleSkills() {
    // меняем значение на противоположное
    setShowSkills(!showSkills);
  }

  return (
    <main className="card">
      <h1>Карточка студента</h1>
      <p className="name">{studentName}</p>
      <p>Группа: {groupName}</p>
      <p>Изучаю React, JS, C#, Python</p>

      <button onClick={toggleSkills}>
        {showSkills ? 'Скрыть навыки' : 'Показать навыки'}
      </button>

      {showSkills && (
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </ul>
      )}
    </main>
  );
}
