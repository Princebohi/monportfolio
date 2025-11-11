// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  // Obtenez l'année actuelle pour le copyright
  const currentYear = new Date().getFullYear(); 

  return (
    <footer className="bg-gray-950/20 border-t border-gray-800 py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        
        <p className="text-sm text-gray-500">
          © {currentYear} Prince Bohi. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;