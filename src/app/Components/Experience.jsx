// src/app/components/Experience.jsx
import { Briefcase, Calendar } from 'lucide-react';

const experienceData = [
  {
    title: "Développeur Full-Stack Junior",
    company: "TechCorp Solutions",
    duration: "2022 - Présent",
    description: "Lead technique sur des projets d'applications web et mobiles. Mentorat d'équipe et architecture de solutions scalables.",
    points: [
      "Migration complète vers Next.js 14 et amélioration des performances de 60%",
      "Mise en place d'une architecture micro-frontend",
      "Formation et mentorat de 5 développeurs juniors"
    ]
  },
  {
    title: "Développeur Frontend",
    company: "StartupLab",
    duration: "2019 - 2020",
    description: "Création d'interfaces utilisateur modernes et responsives pour des startups en croissance.",
    points: [
      "Refonte complète de l'interface utilisateur principale",
      "Mise en place d'un design system avec Storybook",
      "Collaboration étroite avec l'équipe UX/UI"
    ]
  },
  // Répétez l'entrée 'StartupLab' si c'est une répétition dans votre CV
  {
    title: "Développeur Frontend",
    company: "StartupLab",
    duration: "2019 - 2020",
    description: "Création d'interfaces utilisateur modernes et responsives pour des startups en croissance.",
    points: [
      "Refonte complète de l'interface utilisateur principale",
      "Mise en place d'un design system avec Storybook",
      "Collaboration étroite avec l'équipe UX/UI"
    ]
  }
];

export default function Experience() {
  return (
    <div className="">
      <h2 className="text-4xl font-bold mb-1" id="experience">
        Expérience
      </h2>
      {/* Trait de soulignement */}
      <div className="w-24 h-1 bg-indigo-600 mb-12"></div>

      <div className="space-y-10 ">
        {experienceData.map((job, index) => (
          <div key={index} className="p-5 rounded-xl border-gray-700/20 border pl-6 relative">
            
            {/* En-tête de l'expérience */}
            <div className="flex justify-between items-start  mb-2">
              <div className="flex gap-2 justify-center items-center">
                <Briefcase className="w-5 h-5 text-blue-500 " />
                <h3 className="text-xl font-semibold text-white flex items-center">
                  {job.title}
                </h3>
              </div>
              
              <div className="text-sm text-gray-400 flex items-center whitespace-nowrap ml-4">
                <Calendar className="w-4 h-4 mr-1" />
                {job.duration}
              </div>
            </div>
            
            {/* Nom de l'entreprise (Couleur Indigo) */}
            <p className="text-blue-500 font-medium mb-3">
              {job.company}
            </p>
            
            {/* Description principale */}
            <p className="text-gray-300 mb-4">
              {job.description}
            </p>

            {/* Points clés (Liste à puces) */}
            <ul className="list-none space-y-2">
              {job.points.map((point, i) => (
                <li key={i} className="flex justify-start items-center text-gray-400">
                  {/* Point bleu/petit cercle pour la puce */}
                  <span className="text-indigo-400 mr-2 mt-1">•</span> 
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>

          </div>
        ))}
      </div>
    </div>
  );
}
