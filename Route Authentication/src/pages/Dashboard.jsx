import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <div className="dashboard-card">
        <h1>Welcome, {user?.username}!</h1>
        <p>You are now logged in and can access the dashboard.</p>
        <div className="dashboard-info">
          <p><strong>Status:</strong> Authenticated</p>
          <p><strong>Session:</strong> Active</p>
        </div>
        <button onClick={logout} className="btn-danger">Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;