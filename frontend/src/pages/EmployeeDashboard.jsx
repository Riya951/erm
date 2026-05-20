import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Rocket, ClipboardList, Calendar, DollarSign, Bell, Search, 
  CheckCircle, ArrowUpRight, FileText, Settings, User as UserIcon, Power,
  Download, Clock
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import api from '../api';
import toast from 'react-hot-toast';
import './EmployeeDashboard.css';

function EmployeeDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/employee/dashboard');
      setData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>Loading...</div>;
  }

  if (!data) return null;

  // Pie chart data
  const chartData = [
    { name: 'Completed', value: 98 },
    { name: 'Remaining', value: 2 }
  ];
  const COLORS = ['#4a61ff', '#f1f3f5'];

  return (
    <div className="emp-dashboard-layout">
      {/* Sidebar */}
      <aside className="emp-sidebar">
        <div className="emp-sidebar-header">
          <div className="emp-brand">
            <div className="emp-brand-icon"><Rocket size={18} color="#fff" /></div>
            <div className="emp-brand-text">
              <h2>ERMS</h2>
              <span>Workspace</span>
            </div>
          </div>
        </div>
        
        <ul className="emp-nav-list">
          <li className="emp-nav-item active"><Rocket size={18} /> Dashboard</li>
          <li className="emp-nav-item"><ClipboardList size={18} /> My Tasks</li>
          <li className="emp-nav-item"><Calendar size={18} /> Attendance</li>
          <li className="emp-nav-item"><DollarSign size={18} /> Payroll</li>
          <li className="emp-nav-item"><Bell size={18} /> Notifications</li>
          <div className="emp-nav-group-divider"></div>
          <li className="emp-nav-item"><UserIcon size={18} /> Profile</li>
          <li className="emp-nav-item"><Settings size={18} /> Settings</li>
        </ul>

        <div className="emp-sidebar-footer">
          <div className="emp-user-profile">
            <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=random" alt="Avatar" className="emp-user-avatar" />
            <div className="emp-user-info">
              <h4>{data.employeeName}</h4>
              <p>ID: {data.employeeIdString}</p>
            </div>
          </div>
          <button className="emp-logout-btn" onClick={handleLogout}>
            <Power size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="emp-main">
        {/* Top Header */}
        <header className="emp-top-header">
          <div className="emp-search-wrap">
            <Search size={16} color="#888" />
            <input type="text" placeholder="Search tasks, documents..." />
          </div>
          
          <div className="emp-header-actions">
            <div className="emp-datetime">
              <p className="emp-datetime-date">Monday, Oct 28, 2024</p>
              <p className="emp-datetime-time">09:41 AM</p>
            </div>
            <div className="emp-notification">
              <Bell size={20} />
              <span className="emp-notification-dot"></span>
            </div>
            <div className="emp-header-profile">
              <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=random" alt="Avatar" className="emp-user-avatar" style={{width: '32px', height: '32px'}} />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="emp-content">
          
          {/* Hero Section */}
          <div className="emp-hero">
            <div className="emp-hero-content">
              <span className="emp-hero-badge">Productivity Active</span>
              <span className="emp-hero-id">Employee ID: {data.employeeIdString}</span>
              <h1>Good morning, {data.employeeName.split(' ')[0]}</h1>
              <p>You have <strong>{data.upcomingDeadlines} urgent tasks</strong> and a performance review scheduled for later this week. Let's make today impactful.</p>
              
              <div className="emp-hero-actions">
                <button className="emp-btn-primary"><ClipboardList size={16}/> View My Tasks</button>
                <button className="emp-btn-secondary"><Clock size={16}/> Mark Attendance</button>
                <button className="emp-btn-secondary"><Download size={16}/> Download Payslip</button>
              </div>
            </div>
            <Rocket className="emp-hero-graphic" size={240} />
          </div>

          {/* Stats Grid */}
          <div className="emp-stats-grid">
            <div className="emp-stat-card">
              <span className="emp-stat-badge">Assigned</span>
              <div className="emp-stat-icon-wrap"><ClipboardList size={20} /></div>
              <p className="emp-stat-title">Total Tasks</p>
              <h3 className="emp-stat-value">{data.totalTasks}</h3>
              <p className="emp-stat-subtitle"><span className="highlight">{data.upcomingDeadlines} overdue</span> items</p>
            </div>
            
            <div className="emp-stat-card">
              <span className="emp-stat-badge trend-up"><ArrowUpRight size={14}/> +12%</span>
              <div className="emp-stat-icon-wrap"><CheckCircle size={20} /></div>
              <p className="emp-stat-title">Completed</p>
              <h3 className="emp-stat-value">{data.completedTasks}</h3>
              <p className="emp-stat-subtitle">This cycle</p>
            </div>

            <div className="emp-stat-card">
              <span className="emp-stat-badge">Monthly</span>
              <div className="emp-stat-icon-wrap"><Calendar size={20} /></div>
              <p className="emp-stat-title">Attendance</p>
              <h3 className="emp-stat-value">{data.attendancePercentage}%</h3>
              <p className="emp-stat-subtitle highlight" style={{color: '#eb2f96'}}>Top 5% of dept</p>
            </div>

            <div className="emp-stat-card">
              <span className="emp-stat-badge"><DollarSign size={10} /></span>
              <div className="emp-stat-icon-wrap"><DollarSign size={20} /></div>
              <p className="emp-stat-title">Current Salary</p>
              <h3 className="emp-stat-value">${data.currentSalary}</h3>
              <p className="emp-stat-subtitle">Net payable Oct</p>
            </div>

            <div className="emp-stat-card">
              <span className="emp-stat-badge trend-up"><ArrowUpRight size={14}/> 4 pts</span>
              <div className="emp-stat-icon-wrap"><Rocket size={20} /></div>
              <p className="emp-stat-title">Productivity Score</p>
              <h3 className="emp-stat-value">{data.productivityScore}</h3>
              <p className="emp-stat-subtitle">Target: 90</p>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="emp-bottom-row">
            
            {/* My Tasks List */}
            <div className="emp-tasks-section">
              <div className="emp-section-header">
                <h2>My Tasks <span className="emp-header-badge">{data.activeTasks.length} Active</span></h2>
                <a href="#" className="emp-view-all">View Workload &rarr;</a>
              </div>
              
              <div className="emp-task-list">
                {data.activeTasks.map((task, idx) => {
                  const priorityClass = task.priority.toLowerCase();
                  const statusClass = task.status.toLowerCase().replace('_', '-');
                  
                  return (
                    <div className="emp-task-item" key={task.id || idx}>
                      <div className={`emp-task-accent ${priorityClass}`}></div>
                      <div className="emp-task-content">
                        <div className="emp-task-row">
                          <div>
                            <h4 className="emp-task-title">{task.title}</h4>
                            <p className="emp-task-desc">{task.description}</p>
                          </div>
                          <div className="emp-task-meta">
                            <span className={`emp-badge priority-${priorityClass}`}>{task.priority}</span>
                            <span className={`emp-badge status-${statusClass}`}>{task.status.replace('_', ' ')}</span>
                            <span className="emp-task-date">
                              {task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-US', {month:'short', day:'numeric'}) : 'No date'}
                            </span>
                          </div>
                        </div>
                        <div className="emp-progress-wrap">
                          <span className="emp-progress-label">Progress</span>
                          <span className="emp-progress-pct">{task.progress}%</span>
                        </div>
                        <div className="emp-progress-bar-bg">
                          <div 
                            className={`emp-progress-bar-fill ${priorityClass}`} 
                            style={{width: `${task.progress}%`}}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Work Hours Chart */}
            <div className="emp-chart-section">
              <h2>Work Hours</h2>
              <div className="emp-chart-container">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={90}
                      startAngle={90}
                      endAngle={-270}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="emp-chart-center-label">
                  <h3 className="emp-chart-center-val">98%</h3>
                  <p className="emp-chart-center-sub">Monthly Goal</p>
                </div>
              </div>
              
              <div className="emp-punch-times">
                <div className="emp-punch-box">
                  <p className="emp-punch-label">CHECKED IN</p>
                  <p className="emp-punch-val">08:55 AM</p>
                </div>
                <div className="emp-punch-box">
                  <p className="emp-punch-label">CHECK OUT</p>
                  <p className="emp-punch-val empty">-- : --</p>
                </div>
              </div>
              
              <button className="emp-punch-btn">
                <Power size={18} /> Punch Out
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

export default EmployeeDashboard;
