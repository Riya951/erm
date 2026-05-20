import { 
  Users, CheckCircle, CreditCard, Shield, Key, FileJson, 
  Activity, Star, Clock 
} from 'lucide-react';
import './Home.css';

import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <h1>Enterprise Resource Management System</h1>
        <p>The next generation of workforce management. Streamline payroll processing, employee lifecycle management, and task allocation in a unified, high-performance portal.</p>
        <div className="hero-buttons">
          <Link to="/register" className="btn-dark" style={{ textDecoration: 'none', display: 'inline-block' }}>Get Started</Link>
          <Link to="/login" className="btn-light" style={{ textDecoration: 'none', display: 'inline-block' }}>Log In</Link>
        </div>
        <div className="hero-image-wrapper">
          <img src="/src/assets/hero-dashboard.png" alt="Dashboard Preview" className="hero-image" />
        </div>
      </section>

      {/* Stats Row */}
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
            <CheckCircle className="stat-icon" size={24} />
            <span className="stat-trend">+8.4%</span>
          </div>
          <h3>Active Tasks</h3>
          <div className="stat-value">452</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <CreditCard className="stat-icon" size={24} />
            <span className="stat-trend stable">Stable</span>
          </div>
          <h3>Payroll Processed</h3>
          <div className="stat-value">$2.4M</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <Activity className="stat-icon" size={24} />
            <span className="stat-trend">+2 New</span>
          </div>
          <h3>Departments</h3>
          <div className="stat-value">24</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <Star className="stat-icon" size={24} />
            <span className="stat-trend">+3.8%</span>
          </div>
          <h3>Monthly Productivity</h3>
          <div className="stat-value">94.8%</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Engineered for Operational Excellence</h2>
        <p className="section-subtitle">Advanced tools to power your corporate operations at scale.</p>
        
        <div className="features-grid">
          <div className="feature-card">
            <Users className="feature-icon" size={28} />
            <h3>Employee Management</h3>
            <p>Comprehensive lifecycle tracking from onboarding to offboarding with automated documentation.</p>
          </div>
          <div className="feature-card">
            <CheckCircle className="feature-icon" size={28} />
            <h3>Task Tracking</h3>
            <p>Dynamic project allocation with real-time progress reporting and bottleneck identification.</p>
          </div>
          <div className="feature-card">
            <CreditCard className="feature-icon" size={28} />
            <h3>Payroll Automation</h3>
            <p>Zero-error processing with automated tax calculations and instant direct deposits.</p>
          </div>
          <div className="feature-card">
            <Shield className="feature-icon" size={28} />
            <h3>Role-Based Access</h3>
            <p>Granular permission settings ensuring data privacy and operational security for sensitive info.</p>
          </div>
          <div className="feature-card">
            <Key className="feature-icon" size={28} />
            <h3>Secure JWT Login</h3>
            <p>State-of-the-art authentication protocols protecting your enterprise assets and employee data.</p>
          </div>
          <div className="feature-card">
            <FileJson className="feature-icon" size={28} />
            <h3>REST API Integration</h3>
            <p>Seamlessly connect ERM Portal with your existing software stack via robust API endpoints.</p>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="workflow-section">
        <h2 className="section-title">Streamlined Workflow Process</h2>
        <p className="section-subtitle">Optimized steps to manage your global workforce.</p>
        
        <div className="workflow-steps">
          <div className="workflow-line"></div>
          
          <div className="workflow-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Add Employee</h3>
              <p>Frictionless onboarding</p>
            </div>
          </div>
          
          <div className="workflow-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Assign Tasks</h3>
              <p>Allocate resources</p>
            </div>
          </div>
          
          <div className="workflow-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Track Progress</h3>
              <p>Monitor workflows</p>
            </div>
          </div>
          
          <div className="workflow-step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h3>Generate Payroll</h3>
              <p>Automate payments</p>
            </div>
          </div>
          
          <div className="workflow-step">
            <div className="step-number">5</div>
            <div className="step-content">
              <h3>Analyze Reports</h3>
              <p>Optimize growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="dashboard-preview-section">
        <h2 className="section-title">Real-time Dashboard Visibility</h2>
        <p className="section-subtitle">Data-driven insights at your fingertips with customizable widgets.</p>
        
        <div className="preview-grid">
          {/* Employee Directory Table Mock */}
          <div className="preview-card">
            <div className="preview-header">
              <h3>Employee Directory</h3>
              <span className="view-all">View All</span>
            </div>
            <table className="directory-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Performance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar blue">JD</div>
                      <span>Jane Doe</span>
                    </div>
                  </td>
                  <td>Engineering</td>
                  <td><span className="status-badge active">ACTIVE</span></td>
                  <td>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '85%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar purple">WS</div>
                      <span>Will Smith</span>
                    </div>
                  </td>
                  <td>Marketing</td>
                  <td><span className="status-badge active">ACTIVE</span></td>
                  <td>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '70%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar gray">AL</div>
                      <span>Anna Lee</span>
                    </div>
                  </td>
                  <td>Operations</td>
                  <td><span className="status-badge offline">OFFLINE</span></td>
                  <td>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '92%'}}></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          {/* Budget Allocation Donut Mock */}
          <div className="preview-card">
            <div className="preview-header">
              <h3>Budget Allocation</h3>
            </div>
            <div className="donut-chart-container">
              <div className="donut-chart">
                <span className="donut-value">74%</span>
                <span className="donut-label">Utilized</span>
              </div>
            </div>
            <div className="chart-legend">
              <div className="legend-item"><div className="dot blue"></div> Operations</div>
              <div className="legend-item"><div className="dot navy"></div> Development</div>
            </div>
          </div>
        </div>
        
        {/* Critical Tasks List Mock */}
        <div className="preview-card" style={{marginTop: '24px'}}>
          <div className="preview-header">
            <h3>Critical Tasks</h3>
            <span className="status-badge" style={{background: '#fee2e2', color: '#991b1b'}}>3 OVERDUE</span>
          </div>
          <div className="tasks-row">
            <div className="task-item">
              <div className="task-icon"><FileJson size={20} /></div>
              <div className="task-info">
                <h4>Quarterly Tax Filing</h4>
                <p>Due in 2 days</p>
              </div>
            </div>
            <div className="task-item">
              <div className="task-icon"><Star size={20} /></div>
              <div className="task-info">
                <h4>New Office Setup</h4>
                <p>Ongoing</p>
              </div>
            </div>
            <div className="task-item">
              <div className="task-icon"><Shield size={20} /></div>
              <div className="task-info">
                <h4>API Security Audit</h4>
                <p>Starting soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
