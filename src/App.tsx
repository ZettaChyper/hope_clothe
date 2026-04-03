/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SocialBubble from './components/SocialBubble';
import { lazy, Suspense, useEffect, useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';

const Home = lazy(() => import('./pages/Home'));
const Mens = lazy(() => import('./pages/Mens'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminProducts = lazy(() => import('./pages/admin/Products'));
const AdminCategories = lazy(() => import('./pages/admin/Categories'));
const AdminBrand = lazy(() => import('./pages/admin/Brand'));

type AppData = {
  brand?: any;
  categories?: any[];
  clothing?: any[];
};

function ClientLayout({ brandData }: { brandData: any }) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans selection:bg-zinc-200 dark:selection:bg-zinc-800 transition-colors duration-300">
      <Navbar brandData={brandData} />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer brandData={brandData} />
      <SocialBubble brandData={brandData} />
    </div>
  );
}

export default function App() {
  const [appData, setAppData] = useState<AppData>({});

  useEffect(() => {
    fetch('/api/data')
      .then((res) => res.json())
      .then((data) => setAppData(data || {}))
      .catch((err) => console.error('Failed to fetch app data:', err));
  }, []);

  const brandData = appData.brand ?? null;
  const categories = appData.categories ?? [];
  const clothing = appData.clothing ?? [];

  const fallback = (
    <div className="min-h-[40vh] flex items-center justify-center text-zinc-500 dark:text-zinc-400">
      Loading...
    </div>
  );

  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <Router>
        <Suspense fallback={fallback}>
          <Routes>
            <Route element={<ClientLayout brandData={brandData} />}>
              <Route path="/" element={<Home clothing={clothing} categories={categories} />} />
              <Route path="/mens" element={<Mens clothing={clothing} />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact brandData={brandData} />} />
            </Route>

            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<Navigate to="/admin/products" replace />} />
              <Route path="/admin/products" element={<AdminProducts />} />
              <Route path="/admin/categories" element={<AdminCategories />} />
              <Route path="/admin/brand" element={<AdminBrand />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
}
