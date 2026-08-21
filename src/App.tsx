import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { LoginPage } from './pages/auth/LoginPage';
import { ProfilePage } from './pages/profile/ProfilePage';
import { SellerProfilePage } from './pages/profile/SellerProfilePage';
import { SearchPage } from './pages/SearchPage';
import { AdDetailsPage } from './pages/ad/AdDetailsPage';
import { PostAdPage } from './pages/ad/PostAdPage';
import { MessagesPage } from './pages/messages/MessagesPage';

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
          <Route path="/ad/:id" element={<AdDetailsPage />} />
          <Route path="/category/:slug" element={<div className="p-8 text-center text-slate-500">Category view coming soon</div>} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/post-ad" element={<PostAdPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="*" element={<div className="p-8 text-center text-slate-500">Page not found</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}
