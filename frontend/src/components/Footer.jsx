import { Globe, Shield, FileText } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>ERM Portal</h2>
          <p>The ultimate platform for enterprise management. Ensuring precision in every operation, from payroll to task tracking.</p>
        </div>
        <div className="footer-col">
          <h3>PLATFORM</h3>
          <ul>
            <li><a href="#">Dashboard</a></li>
            <li><a href="#">HR Tools</a></li>
            <li><a href="#">Payroll Processing</a></li>
            <li><a href="#">Analytics</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>COMPANY</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Support</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>LEGAL</h3>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Security</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 ERM Portal. All rights reserved.</p>
        <div className="footer-socials">
          <Globe size={18} />
          <Shield size={18} />
          <FileText size={18} />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
