import React from 'react';
import Footer from "../footer/Footer";
import { Outlet } from 'react-router';

const PublicLayout = () => {
  return (
    <>
      <div>
        <Outlet /> 
        <Footer />
      </div>
    </>
  );
};

export default PublicLayout;
