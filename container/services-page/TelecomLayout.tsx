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
      {/* Right: Menu grid */}
      <nav aria-label="Menu - principal" className="w-full">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-15">
          {sections.map((sec, index) => (
            <li 
              key={sec.title} 
              className="relative p-7 bg-gray-50 rounded-lg transition-all duration-300 hover:bg-blue-50 hover:shadow-md"
              onMouseEnter={() => setActiveSection(index)}
              onMouseLeave={() => setActiveSection(null)}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6 cursor-pointer hover:text-blue-600 transition-colors border-b-2 border-blue-100 pb-3">
                {sec.title}
              </h3>
              
              {/* Items container with animation */}
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  activeSection === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <ul className="space-y-4 pb-2">
                  {sec.items.map((item) => (
                    <li key={item.label} className="transition-transform duration-300 hover:translate-x-1">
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
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}