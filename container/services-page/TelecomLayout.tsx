import Link from "next/link";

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
  return (
    <section className="w-full padding-x padding-y bg-white rounded-2xl border border-gray-200/70 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: Logo */}
        <div className="lg:w-1/3 w-full">
          <a
            href="https://www.groupesaph.com/"
            target="_self"
            aria-label="logo-final-400px"
            className="inline-block"
          >
            <img
              src="https://www.groupesaph.com/wp-content/uploads/2025/09/SAPHELEC-SFR-2-scaled.png"
              alt="SAPHELEC, Intégrateur IT & Télécom Logo"
              title="SAPHELEC, Intégrateur IT & Télécom Saphelec, Intégrateur Télécom et IT, partenaire SFR Business"
              className="max-w-full h-auto"
              loading="lazy"
            />
          </a>
        </div>

        {/* Right: Menu grid */}
        <nav aria-label="Menu - principal" className="lg:w-2/3 w-full">
          <ul className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((sec) => (
              <li key={sec.title} className="">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{sec.title}</h3>
                <ul className="space-y-2">
                  {sec.items.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener"
                          className="text-gray-700 hover:text-blue-600 transition-colors"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <a
                          href={item.href}
                          className="text-gray-700 hover:text-blue-600 transition-colors"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
