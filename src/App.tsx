import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/Home';
import ListingListPage from './pages/Listings';
import ListingDetailPage from './pages/ListingDetail';
import AdminPage from './pages/Admin';
import ComparisonPage from './pages/Compare';
import ToolsPage from './pages/Tools';
import Interactions from './components/Interactions';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Navbar />}
      <main>{children}</main>
      {!isAdmin && <Footer />}
      {!isAdmin && <Interactions />}
    </>
  );
};

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ilanlar" element={<ListingListPage />} />
          <Route path="/ilan/:id" element={<ListingDetailPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/karsilastir" element={<ComparisonPage />} />
          <Route path="/araclar" element={<ToolsPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}
