import React from 'react';
import Header from '../common/Header';
import ToastContainer from '../common/ToastContainer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <ToastContainer />
    </div>
  );
};

export default Layout;