
import React, { useState } from 'react';

function Welcome({ name }) {
  return (
    <div style={{ 
      backgroundColor: '#f0f8ff', 
      margin: '10px', 
      padding: '15px', 
      borderRadius: '8px', 
      boxShadow: '0 0 5px rgba(0,0,0,0.1)' 
    }}>
      <h2>Welcome, {name}!</h2>
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState(['Deepak', 'Sara', 'John']);
  const [newName, setNewName] = useState('');

  // Handle input change
  const handleInputChange = (e) => {
    setNewName(e.target.value);
  };

  // Add new student to list
  const addStudent = () => {
    if (newName.trim() === '') return;
    setStudents([...students, newName.trim()]);
    setNewName('');
  };

  // Handle enter key press in input box
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addStudent();
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Student Dashboard</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={newName} 
          onChange={handleInputChange} 
          onKeyPress={handleKeyPress}
          placeholder="Enter new student name"
          style={{ padding: '10px', width: '70%', fontSize: '16px' }}
        />
        <button 
          onClick={addStudent} 
          style={{ padding: '10px', fontSize: '16px', marginLeft: '10px' }}
        >
          Add
        </button>
      </div>

      {/* Render personalized Welcome messages */}
      {students.map((student, index) => (
        <Welcome key={index} name={student} />
      ))}
    </div>
  );
}
