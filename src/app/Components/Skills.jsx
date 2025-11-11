// src/app/components/Skills.jsx
import { CodeXmlIcon, Smartphone, Database, PaletteIcon } from 'lucide-react'; 

const skillsData = [
    { 
        id: 'web', 
        title: 'Développement Web', 
        icon: CodeXmlIcon,
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS'] 
    },
    { 
        id: 'mobile', 
        title: 'Développement Mobile', 
        icon: Smartphone,
        technologies: ['React Native', 'Expo', 'iOS', 'Android', 'Progressive Web Apps'] 
    },
    { 
        id: 'backend', 
        title: 'Backend & Base de données', 
        icon: Database,
        technologies: ['PostgreSQL', 'MongoDB', 'Supabase', 'REST API', 'GraphQL'] 
    },
    { 
        id: 'design', 
        title: 'Design & UX', 
        icon: PaletteIcon,
        technologies: ['Figma', 'UI/UX Design', 'Prototypage', 'Design Systems', 'Accessibilité'] 
    },
];

export default function Skills() {
    return (
        <div className="">
            <h2 className="text-4xl font-bold mb-1 pb-2 inline-block">
                Compétences
            </h2>
            <div className="w-18 h-1 bg-indigo-600 mb-12"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skillsData.map((skill) => (
                    <div 
                        key={skill.id} 
                        className=" p-6 rounded-lg shadow-xl border border-gray-700 hover:border-indigo-600 transition duration-300"
                    >
                        <div className="flex items-center mb-4">
                            <skill.icon className="w-6 h-6 text-indigo-400 mr-3" />
                            <h3 className="text-xl font-semibold text-white">
                                {skill.title}
                            </h3>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-4">
                            {skill.technologies.map((tech) => (
                                <span 
                                    key={tech} 
                                    className="px-3 py-1 bg-indigo-600/20 text-indigo-300 text-sm font-medium rounded-full"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
