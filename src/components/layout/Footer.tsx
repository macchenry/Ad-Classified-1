import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold mb-4">About Ad Classified</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/billing" className="hover:text-white transition-colors">Billing Policy</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/support" className="hover:text-white transition-colors">Support Center</Link></li>
              <li><Link to="/safety" className="hover:text-white transition-colors">Safety Tips</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Our Apps</h3>
            <div className="space-y-3">
              <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center px-4 py-2 rounded-lg w-full transition-colors">
                <span className="text-sm font-medium">Download on App Store</span>
              </button>
              <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center px-4 py-2 rounded-lg w-full transition-colors">
                <span className="text-sm font-medium">Get it on Google Play</span>
              </button>
            </div>
          </div>
          
          <div>
            <Link to="/" className="text-white font-black text-3xl tracking-tighter flex items-center mb-4">
              Ad Classified
            </Link>
            <p className="text-sm text-slate-400">
              Ad Classified is the best place to sell anything to real people.
            </p>
            <p className="text-xs text-slate-500 mt-6">
              &copy; {new Date().getFullYear()} Ad Classified. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
