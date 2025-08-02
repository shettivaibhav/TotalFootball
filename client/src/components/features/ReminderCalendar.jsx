import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaTrash } from 'react-icons/fa'; // Importing the delete icon

const ReminderCalendar = () => {
  const [reminders, setReminders] = useState([]);
  const [newReminder, setNewReminder] = useState({ title: '', description: '', date: '' });
  const token = sessionStorage.getItem('token');

  const fetchReminders = async () => {
    if (!token) return;
    try {
      const res = await axios.get('http://localhost:3001/api/reminders', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setReminders(res.data);
    } catch (err) {
      console.error('Failed to fetch reminders:', err);
    }
  };

  const handleAddReminder = async () => {
    if (!newReminder.title || !newReminder.date || !token) return;

    try {
      await axios.post('http://localhost:3001/api/reminders', newReminder, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setNewReminder({ title: '', description: '', date: '' });
      fetchReminders();
    } catch (err) {
      console.error('Failed to add reminder:', err);
    }
  };

  const handleDeleteReminder = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/api/reminders/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchReminders(); // Refresh list after deletion
    } catch (err) {
      console.error('Failed to delete reminder:', err);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  return (
    <div style={{ maxWidth: '100%', margin: '40px auto', padding: '20px', backgroundColor: '#000', borderRadius: '10px', color: '#fff' }}>
      <h1 className="text-2xl font-bold mb-4" style={{ color: "#b8b8b8" }}>My Reminders</h1>

      {/* Add Reminder Form */}
      <div style={{ marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="Title"
          value={newReminder.title}
          onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
          style={{
            width: '100%',
            padding: '8px',
            marginBottom: '10px',
            borderRadius: '4px',
            backgroundColor: '#222',
            color: '#fff',
            border: '1px solid #555',
          }}
        />
        <textarea
          placeholder="Description"
          value={newReminder.description}
          onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
          rows="3"
          style={{
            width: '100%',
            padding: '8px',
            marginBottom: '10px',
            borderRadius: '4px',
            backgroundColor: '#222',
            color: '#fff',
            border: '1px solid #555',
          }}
        />
        <input
          type="date"
          value={newReminder.date}
          onChange={(e) => setNewReminder({ ...newReminder, date: e.target.value })}
          style={{
            width: '100%',
            padding: '8px',
            marginBottom: '10px',
            borderRadius: '4px',
            backgroundColor: '#222',
            color: '#fff',
            border: '1px solid #555',
          }}
        />
        <button
          onClick={handleAddReminder}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: 'crimson',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
          }}
        >
          Add Reminder
        </button>
      </div>

      {/* Reminder List */}
      <h3 style={{ marginBottom: '10px' }}>Upcoming Reminders:</h3>
      {reminders.length === 0 ? (
        <p style={{ color: '#aaa' }}>No reminders found.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {reminders.map((reminder) => (
            <li
              key={reminder._id}
              style={{
                backgroundColor: '#111',
                padding: '10px',
                borderRadius: '5px',
                marginBottom: '10px',
                boxShadow: '0 0 5px rgba(255, 255, 255, 0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <strong>{reminder.title}</strong><br />
                <span>{reminder.date}</span>
                <p style={{ marginTop: '5px', color: '#ccc' }}>{reminder.description}</p>
              </div>
              <FaTrash
                onClick={() => handleDeleteReminder(reminder._id)}
                style={{
                  marginLeft: '15px',
                  color: 'crimson',
                  cursor: 'pointer',
                  fontSize: '1.3rem',
                  transition: 'transform 0.2s ease',
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                title="Delete Reminder"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReminderCalendar;
