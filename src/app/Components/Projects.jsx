// src/app/components/Projects.jsx
import Link from 'next/link';
import Image from 'next/image';
import { Eye, Github } from 'lucide-react'; // Icônes pour Voir/Code
import { Button } from '@/components/ui/button'; // Composant Shadcn pour les boutons d'action

const projectsData = [
  {
    title: 'E-Commerce Platform',
    description: "Plateforme e-commerce complète avec gestion des paiements, système de panier et tableau de bord administrateur.",
    techs: ['Next.js', 'Stripe', 'PostgreSQL', 'TypeScript'],
    image: '/images/ecommerce-preview.jpg', // Assurez-vous d'avoir l'image dans /public/images
    demoLink: '#',
    codeLink: '#'
  },
  {
    title: 'Application de Fitness',
    description: "Application mobile de suivi d'entraînement avec plans personnalisés, statistiques et intégration Apple Health.",
    techs: ['React Native', 'Expo', 'Firebase', 'TypeScript'],
    image: '/images/fitness-preview.jpg',
    demoLink: '#',
    codeLink: '#'
  },
  // Ajoutez vos autres projets ici...
];

export default function Projects() {
  return (
    <div className="">
      <h2 className="text-4xl font-bold mb-1  pb-2 inline-block" id="projets">
        Projets
      </h2>
      <div className="w-18 h-1 bg-indigo-600 mb-12"></div>
      <p className="text-gray-400 mb-12 max-w-2xl">
        Une sélection de mes projets récents démontrant mes compétences en développement d&apos;applications web et mobiles.
      </p>

      {/* Grille des Projets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectsData.map((project, index) => (
          <div 
            key={index} 
            className="bg-black rounded-lg shadow-xl overflow-hidden border border-gray-700 hover:border-indigo-600 transition duration-300"
          >
            {/* Image du Projet */}
            <div className="relative h-64 w-full">
              {/* Utilisez le composant Image de Next.js pour l'optimisation */}
              {/* ⚠️ Assurez-vous d'avoir les images dans votre dossier /public ou d'utiliser un CDN */}
              <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-400">
                [Image du Projet: {project.title}] 
              </div>
              {/* Si vous avez l'image :
              <Image 
                src={project.image} 
                alt={`Aperçu du projet ${project.title}`} 
                layout="fill" 
                objectFit="cover" 
                className="hover:scale-105 transition duration-500"
              />
              */}
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2 text-white">
                {project.title}
              </h3>
              <p className="text-gray-300 mb-4 text-sm">
                {project.description}
              </p>

              {/* Technologies utilisées */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techs.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-2 py-0.5 bg-blue-500/10 text-blue-500 text-xs font-medium rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Liens (Boutons/Liens stylisés) */}
              <div className="flex space-x-4 mt-4">
                <Button variant="default" size="lg" className="text-indigo-400 border-2 border-indigo-600 hover:bg-indigo-600 hover:text-white">
                  <Link 
                    href={project.demoLink}
                    className="flex items-center text-indigo-400 hover:text-indigo-300 transition duration-150 font-medium group"
                  >
                    <Eye className="w-4 h-4 mr-2 group-hover:scale-110 transition" /> Voir le projet
                  </Link>
                </Button>
                  <Link 
                    href={project.codeLink}
                    className="flex items-center text-gray-400 hover:text-gray-300 transition duration-150 font-medium group"
                  >
                    <Github className="w-4 h-4 mr-2 group-hover:scale-110 transition" /> Code
                  </Link> 
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
