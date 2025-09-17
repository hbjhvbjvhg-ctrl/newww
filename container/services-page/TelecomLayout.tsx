"use client";
import { useState } from "react";

const sections = [
  {
    title: "Solutions Mobiles",
    items: [
      { label: "Téléphonie mobile", href: "https://www.groupesaph.com/telephonie-mobile/", image: "https://cdn.builder.io/api/v1/image/assets%2F0420d24dcfb8433a827ecc0dd2ad6661%2F9acc0bec6ff74c68be672fc8ca7fc0c6?format=webp&width=800" },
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
    <section className="w-full padding-x padding-y bg-white rounded-2xl border border-gray-200/70 shadow-sm mt-[8vh]">

      {/* Right: Menu grid */}
      <nav aria-label="Menu - principal" className="w-full">
        <ul className="flex flex-row justify-center gap-20">
          {sections.map((sec, index) => (
            <li
              key={sec.title}
              className={`relative ${
                index === 0 ? "ml-0" : ""   // Move Solutions Mobiles right
              } ${
                index === sections.length - 1 ? "mr-20" : "" // Move Réseaux et sécurité left
              }`}
              onMouseEnter={() => setActiveSection(index)}
              onMouseLeave={() => setActiveSection(null)}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2 cursor-pointer hover:text-blue-600 transition-colors">
                {sec.title}
              </h3>

              {/* Items container with animation */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  activeSection === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-2 pb-2">
                  {sec.items.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener"
                          className="text-gray-700 hover:text-blue-600 transition-colors block py-1"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <a
                          href={item.href}
                          className="text-gray-700 hover:text-blue-600 transition-colors block py-1"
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
