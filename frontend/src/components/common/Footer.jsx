import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => (
  <footer id="about" className="border-t border-civic-100 bg-civic-900 text-civic-100">
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-signal-500 text-white">
              <Building2 size={18} />
            </span>
            <span className="font-display text-lg font-semibold text-white">
              Smart<span className="text-signal-400">City</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-civic-300">
            A digital civic platform connecting citizens with municipal departments to report, track, and resolve
            local issues faster.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Platform</h4>
          <ul className="mt-4 space-y-2 text-sm text-civic-300">
            <li><a href="/#how-it-works" className="hover:text-white">How it works</a></li>
            <li><a href="/#services" className="hover:text-white">Complaint categories</a></li>
            <li><Link to="/track" className="hover:text-white">Track a complaint</Link></li>
            <li><Link to="/register" className="hover:text-white">Register as citizen</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Municipal Access</h4>
          <ul className="mt-4 space-y-2 text-sm text-civic-300">
            <li><Link to="/admin/login" className="hover:text-white">Admin portal login</Link></li>
            <li><Link to="/login" className="hover:text-white">Citizen login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-civic-300">
            <li className="flex items-center gap-2"><Mail size={15} /> support@smartcity.gov.in</li>
            <li className="flex items-center gap-2"><Phone size={15} /> 1800-000-0000</li>
            <li className="flex items-center gap-2"><MapPin size={15} /> Municipal Corporation, Pune</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-civic-700 pt-6 text-xs text-civic-400 sm:flex-row">
        <p>© {new Date().getFullYear()} Smart City Complaint Management System. College demonstration project.</p>
        <p>Built with React, Node.js &amp; MongoDB</p>
      </div>
    </div>
  </footer>
);

export default Footer;
