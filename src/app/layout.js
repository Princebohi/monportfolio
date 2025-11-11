// src/app/layout.js

import './globals.css';
import Header from './Header';
import Footer from './Footer';

export const metadata = {
  title: "Prince Bohui | Développeur d'Applications",
  description: "Portfolio professionnel d'un développeur Full Stack.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body>
        <Header />
        
        {/* Le 'children' sera le contenu de votre page.js */}
        <main className="min-h-screen container mx-auto px-4 md:px-8">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}
