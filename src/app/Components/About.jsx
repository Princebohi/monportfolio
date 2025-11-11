// src/app/components/About.jsx
import Image from 'next/image';
import Link from 'next/link';
import { Download } from 'lucide-react'; // Icône pour le CV
import { Button } from '@/components/ui/button'; // Composant Shadcn

export default function About() {
  return (
    <div className="">
      <h2 className="text-4xl font-bold mb-1  pb-2 inline-block" id="a-propos">
        À Propos
      </h2>
      <div className="w-18 h-1 bg-indigo-600 mb-12"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        
        {/* Colonne 2: Texte et CV */}
        <div className="lg:col-span-2">
          <p className="  text-gray-400 mb-4">
            Développeur d&apos;application passionné avec plus de 1 an d&apos;expérience dans la création d&apos;expériences numériques exceptionnelles. Je me spécialise dans le développement d&apos;applications web modernes et d&apos;applications mobiles natives.
          </p>
          
          {/* Paragraphe 1 */}
          <p className="text-gray-400 mb-4 leading-relaxed">
            Mon approche combine une expertise technique solide avec une attention particulière portée au design et à l&apos;expérience utilisateur. Je crois fermement que la technologie doit être au service de l&apos;humain, et non l&apos;inverse.
          </p>
          
          {/* Paragraphe 2 */}
          <p className="text-gray-400 mb-6 leading-relaxed">
            Actuellement, je travaille sur des projets innovants utilisant  React, Next.js, React Native et TypeScript. J&apos;aime reveler des défis techniques complexes et transformer des idées en produits concrets et performants.
          </p>

          {/* Bouton Télécharger CV avec Shadcn Button */}
          {/* <Button 
            asChild 
            variant="default" 
            size="default" 
            className="shadow-lg mt-4" // Utilise la couleur primaire (Indigo) configurée dans tailwind.config.js
          >
            <a href="/downloads/CV_Prince_Bohui.pdf" download>
              <Download className="w-5 h-5 mr-2" />
              Télécharger mon CV
            </a>
          </Button> */}
        </div>
      </div>
    </div>
  );
}
