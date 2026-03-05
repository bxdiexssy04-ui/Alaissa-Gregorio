import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import './MainLayout.css'; // Create a CSS file for styling

const MainLayout = ({ children }) => {
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;