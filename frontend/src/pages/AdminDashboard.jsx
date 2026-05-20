import React from 'react';
import { Users, Activity } from 'lucide-react';
import './Home.css';

function AdminDashboard() {
  return (
    <div className="home-page" style={{ padding: '40px 20px', minHeight: '80vh' }}>
      <h1 style={{ color: 'var(--text-primary)', marginBottom: '20px' }}>Admin Dashboard</h1>
      
      <section className="stats-row">
        <div className="stat-card">
          <div className="stat-header">
            <Users className="stat-icon" size={24} />
            <span className="stat-trend">+12%</span>
          </div>
          <h3>Total Employees</h3>
          <div className="stat-value">1,284</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <Activity className="stat-icon" size={24} />
            <span className="stat-trend stable">System</span>
          </div>
          <h3>System Health</h3>
          <div className="stat-value">99.9%</div>
        </div>
      </section>

      <section className="dashboard-preview-section" style={{ marginTop: '40px' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>Recent Activity</h2>
        <div className="preview-card" style={{ width: '100%', maxWidth: '100%' }}>
          <table className="directory-table">
            <thead>
              <tr>
                <th>Action</th>
                <th>User</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>New employee registered</td>
                <td>System</td>
                <td>2 mins ago</td>
              </tr>
              <tr>
                <td>Payroll processed</td>
                <td>Admin</td>
                <td>1 hour ago</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
