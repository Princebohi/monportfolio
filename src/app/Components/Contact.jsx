// src/app/components/Contact.jsx
'use client';

import { Mail, Phone, MapPin, CheckSquare } from 'lucide-react'; 
import { Button } from '@/components/ui/button';

// Structure des informations de contact
const infoItems = [
  {
    icon: Mail,
    title: "Email",
    detail: "princebohi7@gmail.com",
    href: "mailto:princebohi7@gmail.com"
  },
  {
    icon: Phone,
    title: "Téléphone",
    detail: "+225 05 64 57 76 17",
    href: "tel:+2250564577617"
  },
  {
    icon: MapPin,
    title: "Localisation",
    detail: "Abidjan, Côte d'Ivoire",
    href: "#contact" // Pas de lien direct pour la localisation
  },
];

export default function Contact() {
  
  // Fonction de gestion de l'envoi du formulaire (à compléter plus tard)
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Fonctionnalité d'envoi à implémenter !");
    // ⚠️ NOTE: Ici, vous devrez ajouter la logique d'envoi à un backend/API
  };

  return (
    <div className=" text-center">
      <h2 className="text-4xl font-bold mb-4" id="contact">
        Contact
      </h2>
      {/* Trait de soulignement */}
      <div className="w-24 h-1 bg-indigo-600 mx-auto mb-4"></div>
      
      {/* Phrase d'accroche */}
      <p className="text-gray-400 mb-12 max-w-xl mx-auto">
        Vous avez un projet en tête ? N&apos;hésitez pas à me contacter. Je serai ravi d&apos;en discuter avec vous.
      </p>

      {/* Conteneur principal: Formulaire (Gauche) & Infos (Droite) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
        
        {/* Colonne 1: Formulaire "Envoyez-moi un message" */}
        <div className="p-6 bg-gray-950/20 rounded-lg shadow-xl border border-gray-800">
          <h3 className="text-2xl font-semibold text-gray-200 mb-6">
            Envoyez-moi un message
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Champ Nom */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">Nom</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                placeholder="Votre nom"
                className="mt-1 block w-full bg-gray-500/5 text-white border-gray-700 rounded-md p-3 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>

            {/* Champ Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                placeholder="votre@email.com"
                className="mt-1 block w-full bg-gray-500/5 text-white border-gray-700 rounded-md p-3 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>

            {/* Champ Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
              <textarea 
                id="message" 
                name="message"
                rows="4" 
                placeholder="Parlez-moi de votre projet..."
                className="mt-1 block w-full bg-gray-500/5 text-white border-gray-700 rounded-md p-3 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                required
              />
            </div>

            {/* Bouton d'envoi Shadcn */}
            <Button 
              type="submit" 
              className="w-full text-lg font-semibold text-gray-900 bg-blue-700 hover:bg-blue-700 shadow-md"
              size="lg"
            >
              Envoyer le message
            </Button>
          </form>
        </div>

        {/* Colonne 2: Informations & Disponibilité */}
        <div className="space-y-6">
          
          {/* Cartes d'informations (Email, Téléphone, Localisation) */}
          {infoItems.map((item, index) => (
            <div 
              key={index} 
              className="bg-gray-950/5 p-5 rounded-lg shadow-md border border-gray-800 flex items-center space-x-4 hover:border-indigo-500 transition duration-300"
            >
              <div className="bg-blue-600/10 p-2 rounded-md">
                <item.icon className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{item.title}</p>
                <a 
                  href={item.href}
                  className="text-white font-semibold hover:text-indigo-400 transition"
                >
                  {item.detail}
                </a>
              </div>
            </div>
          ))}

          {/* Carte "Disponibilité" (Bleu/Indigo plein) */}
          <div className="bg-blue-600 p-6 rounded-lg shadow-xl border border-blue-500">
            <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center">
              <CheckSquare className="w-6 h-6 mr-3" />
              Disponibilité
            </h3>
            <p className="text-gray-800">
              Actuellement disponible pour des missions freelance et des projets à long terme.
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}

