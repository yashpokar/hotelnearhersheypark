import React from 'react';
import { Outlet } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import ScrollProgress from './ScrollProgress';

export default function Layout() {
  return (
    <>
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
