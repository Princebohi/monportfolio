'use client'; 

import Link from 'next/link';
import { Menu, X } from 'lucide-react'; 
import { Button } from '@/components/ui/button'; 
import { useState } from 'react';

const navItems = [
  { name: 'À propos', href: '#a-propos' },
  { name: 'Compétences', href: '#competences' },
  { name: 'Projets', href: '#projets' },
  { name: 'Expérience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  
  // État pour gérer l'ouverture et la fermeture du menu mobile
    const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm shadow-md border-b border-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <nav className="flex items-center justify-between h-20">
          {/* Logo/Nom (PB) */}
          <p className="text-2xl font-extrabold text-indigo-400">PB</p>

          {/* Navigation Desktop - Masquée sur mobile */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className="text-foreground hover:text-indigo-400 transition duration-150 font-medium"
              >
                {item.name}
              </Link>
            ))}
            
          </div>
        
          {/* Icône de Menu Mobile */}
          <Button 
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
                  <X className="h-20 w-20 text-blue-900 " /> // Icône de fermeture (X)
                ) : (
                    <Menu className="w-6 h-6" /> // Icône Hamburger
            )}
          </Button>
        </nav>
         
      {/* Menu Mobile (S'affiche conditionnellement) */}
             {isMenuOpen && (
                <div 
                    // Utilisez un fond sombre pour rester cohérent avec la maquette
                    className="absolute top-20 left-0 w-full bg-gray-900 border-b border-gray-700 flex flex-col items-center py-6 shadow-lg z-40 lg:hidden"
                  >
                    <nav className="flex flex-col items-center gap-6">
                       {navItems.map((item) => (
                            <Link 
                              key={item.name}
                              href={item.href} 
                                // Adaptez les couleurs du texte au fond sombre du menu
                              className="text-white text-xl font-semibold hover:text-indigo-400 transition duration-150"
                              onClick={() => setIsMenuOpen(false)} 
                            >
                              {item.name}
                            </Link>
                     ))}
                   </nav>
              </div>
             )}
      </div>
    </header>
  );
}
