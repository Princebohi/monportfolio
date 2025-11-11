// src/app/components/Hero.jsx
import Link from 'next/link';
import { Button } from '@/components/ui/button'; // Pour les boutons
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'; // Icônes de Lucide

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center sm:pb-20 md:pb-50 md:px-8">
      {/* Contenu principal du Hero */}
      <div className="max-w-4xl mx-auto z-10">
        {/* Titre principal */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight">
          Prince Bohi
        </h1>
        {/* Sous-titre/Rôle */}
        <p className="text-2xl md:text-3xl text-indigo-400 font-semibold mb-6">
          Développeur d&apos;Applications
        </p>
        {/* Description */}
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Je conçois et développe des applications web et mobiles performantes,
          intuitives et élégantes. Passionné par les technologies modernes et l&apos;expérience utilisateur.
        </p>

        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
          <Button variant="default" size="lg" className="text-gray-900 font-semibold hover:bg-indigo-500 bg-indigo-700">
            <Link href="#projets">
              Voir mes projets
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-indigo-400 border-indigo-600 hover:bg-indigo-600 hover:text-white">
            <Link href="#contact">
              Me contacter
            </Link>
          </Button>
        </div>

        {/* Icônes de réseaux sociaux */}
        <div className="flex justify-center space-x-6 text-gray-400">
          <Link href="https://github.com/votre_profil" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition">
            <Github className="w-7 h-7" />
          </Link>
          <Link href="https://linkedin.com/in/votre_profil" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition">
            <Linkedin className="w-7 h-7" />
          </Link>
          <Link href="mailto:princebohi7@gmail.com" className="hover:text-indigo-400 transition">
            <Mail className="w-7 h-7" />
          </Link>
        </div>
      </div>

      {/* Icône de défilement vers le bas */}
      <div className="absolute sm:bottom-1 md:bottom-1 bottom-1 animate-bounce">
        <Link href="#a-propos">
          <ArrowDown className="w-8 h-8 text-indigo-400" />
        </Link>
      </div>
    </section>
  );
}

