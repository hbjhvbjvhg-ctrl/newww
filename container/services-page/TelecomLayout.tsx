"use client";
import { useState } from "react";

const sections = [
  {
    title: "Solutions Mobiles",
    items: [
      { label: "Téléphonie mobile", href: "https://www.groupesaph.com/telephonie-mobile/" },
      { label: "Internet mobile", href: "https://www.groupesaph.com/internet-mobile/" },
      { label: "Gestion et sécurité des terminaux mobiles", href: "https://www.groupesaph.com/gestion-et-securite-des-terminaux-mobiles/" },
      { label: "Location de smartphone", href: "https://www.groupesaph.com/location-de-smartphone/" },
      { label: "Recyclage et équipements reconditionnés", href: "https://www.groupesaph.com/equipements-reconditionnes/" },
      { label: "Infogérance mobile", href: "https://www.groupesaph.com/flotte-mobile/" },
      { label: "Saphelec Studio", href: "https://www.idstudios.fr/audiovisuelle/saphelec/catalogue-de-musiques/", external: true },
    ],
  },
  {
    title: "Communication et Collaboration",
    items: [
      { label: "Téléphonie hébergée SFR", href: "https://www.groupesaph.com/telephonie-hebergee-sfr/" },
      { label: "Téléphonie Teams", href: "https://www.groupesaph.com/telephonie-teams/" },
      { label: "Téléphonie 3CX", href: "https://www.groupesaph.com/telephonie-3cx/" },
      { label: "Vidéoconférence et écran collaboratif", href: "https://www.groupesaph.com/ecran-collaboratif/" },
      { label: "Messagerie et Collaboration", href: "https://www.groupesaph.com/messagerie-et-collaboration/" },
    ],
  },
  {
    title: "Réseaux et sécurité",
    items: [
      { label: "Accès internet", href: "https://www.groupesaph.com/acces-internet/" },
      { label: "Réseaux VPN & SD-WAN", href: "https://www.groupesaph.com/reseaux-vpn-et-sd-wan/" },
      { label: "Solutions WiFi", href: "https://www.groupesaph.com/solutions-wifi/" },
      { label: "Cybersécurité", href: "https://www.groupesaph.com/cybersecurite/" },
    ],
  },
];

export default function TelecomLayout() {
  const [activeSection, setActiveSection] = useState<number | null>(null);

  return (
    <section className="w-full px-6 py-8 bg-white rounded-2xl border border-gray-200/70 shadow-sm mt-[8vh]">
      {/* Title for the section */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">ICON TELECOM</h2>
        <p className="text-gray-600 mt-2">Vos solutions de communication professionnelles</p>
      </div>

      {/* Menu grid with horizontal layout */}
      <nav aria-label="Menu - principal" className="w-full">
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-12 lg:gap-16">
          {sections.map((sec, index) => (
            <div 
              key={sec.title} 
              className="flex-1 min-w-[250px] relative group"
              onMouseEnter={() => setActiveSection(index)}
              onMouseLeave={() => setActiveSection(null)}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4 cursor-pointer hover:text-blue-600 transition-colors text-center md:text-left border-b-2 border-blue-100 pb-3">
                {sec.title}
              </h3>
              
              {/* Items container with animation */}
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  activeSection === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <ul className="space-y-3 pb-2">
                  {sec.items.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener"
                          className="text-gray-700 hover:text-blue-600 transition-colors block py-2 pl-3 border-l-2 border-transparent hover:border-blue-400"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <a
                          href={item.href}
                          className="text-gray-700 hover:text-blue-600 transition-colors block py-2 pl-3 border-l-2 border-transparent hover:border-blue-400"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* Additional services section */}
      <div className="mt-16 pt-8 border-t border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">SERVICES</h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto">
          Découvrez notre gamme complète de services télécoms pour professionnels, 
          allant des solutions mobiles aux infrastructures réseaux sécurisées.
        </p>
      </div>
    </section>
  );
}