import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { LoginPage } from './pages/auth/LoginPage';
import { ProfilePage } from './pages/profile/ProfilePage';
import { SellerProfilePage } from './pages/profile/SellerProfilePage';
import { SearchPage } from './pages/SearchPage';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/seller/:id" element={<SellerProfilePage />} />
          <Route path="/ad/:id" element={<div className="p-8 text-center text-slate-500">Ad Detail coming soon</div>} />
          <Route path="/category/:slug" element={<div className="p-8 text-center text-slate-500">Category view coming soon</div>} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/post-ad" element={<div className="p-8 text-center text-slate-500">Post Ad flow coming soon</div>} />
          <Route path="/messages" element={<div className="p-8 text-center text-slate-500">Messages coming soon</div>} />
          <Route path="*" element={<div className="p-8 text-center text-slate-500">Page not found</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}
