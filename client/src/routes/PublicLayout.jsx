import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Outlet } from 'react-router-dom';

const PublicLayout = ({ onSearch }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar at the top */}
      <Navbar onSearch={onSearch} />

      {/* Main Content */}
      <main > {/* pt-16 to offset fixed navbar height */}
        <Outlet />
      </main>

      {/* Footer at the bottom */}
      <Footer />
    </div>
  );
};

export default PublicLayout;
