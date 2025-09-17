"use client";
import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Phone, Mail, MapPin } from "lucide-react";
import Link from "next/link";

// Type definitions for better TypeScript support
export interface ServiceItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  features?: string[];
  price?: {
    amount: string;
    period: string;
    currency?: string;
  };
  popular?: boolean;
  external?: boolean;
  image?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  items: ServiceItem[];
  featured?: boolean;
}

export interface TelecomLayoutProps {
  categories?: ServiceCategory[];
  showPricing?: boolean;
  showCTA?: boolean;
  showContact?: boolean;
  className?: string;
  children?: ReactNode;
  title?: string;
  subtitle?: string;
  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
  ctaButtonHref?: string;
}

// Default service categories data
const defaultCategories: ServiceCategory[] = [
  {
    id: "mobile-solutions",
    title: "Solutions Mobiles",
    description: "Complete mobile communication solutions for your business",
    items: [
      {
        id: "mobile-telephony",
        label: "Téléphonie mobile",
        href: "/services/mobile-telephony",
        description: "Professional mobile phone services with enterprise features",
        features: ["Unlimited calls", "International roaming", "Device management"],
        price: { amount: "29", period: "month", currency: "€" }
      },
      {
        id: "mobile-internet",
        label: "Internet mobile",
        href: "/services/mobile-internet",
        description: "High-speed mobile internet for teams on the go",
        features: ["5G connectivity", "Unlimited data", "Hotspot sharing"],
        price: { amount: "39", period: "month", currency: "€" }
      },
      {
        id: "device-management",
        label: "Gestion et sécurité des terminaux mobiles",
        href: "/services/device-management",
        description: "Secure mobile device management and monitoring",
        features: ["Remote management", "Security policies", "App control"],
        price: { amount: "15", period: "device/month", currency: "€" }
      },
      {
        id: "smartphone-rental",
        label: "Location de smartphone",
        href: "/services/smartphone-rental",
        description: "Flexible smartphone rental solutions",
        features: ["Latest devices", "Insurance included", "Flexible terms"],
        popular: true
      }
    ],
    featured: true
  },
  {
    id: "communication",
    title: "Communication et Collaboration",
    description: "Modern communication tools for seamless collaboration",
    items: [
      {
        id: "hosted-telephony",
        label: "Téléphonie hébergée SFR",
        href: "/services/hosted-telephony",
        description: "Cloud-based telephony solution with advanced features",
        features: ["Cloud PBX", "Call routing", "Voicemail to email"],
        price: { amount: "25", period: "user/month", currency: "€" }
      },
      {
        id: "teams-telephony",
        label: "Téléphonie Teams",
        href: "/services/teams-telephony",
        description: "Integrated Microsoft Teams telephony solution",
        features: ["Teams integration", "Video calls", "Screen sharing"],
        price: { amount: "12", period: "user/month", currency: "€" }
      },
      {
        id: "videoconference",
        label: "Vidéoconférence et écran collaboratif",
        href: "/services/videoconference",
        description: "Professional video conferencing and collaboration displays",
        features: ["4K displays", "Wireless sharing", "Multi-platform support"]
      }
    ]
  },
  {
    id: "networks-security",
    title: "Réseaux et sécurité",
    description: "Secure and reliable network infrastructure solutions",
    items: [
      {
        id: "internet-access",
        label: "Accès internet",
        href: "/services/internet-access",
        description: "High-speed business internet connectivity",
        features: ["Fiber optic", "Guaranteed bandwidth", "24/7 support"],
        price: { amount: "89", period: "month", currency: "€" }
      },
      {
        id: "vpn-sdwan",
        label: "Réseaux VPN & SD-WAN",
        href: "/services/vpn-sdwan",
        description: "Secure network connections and SD-WAN solutions",
        features: ["Encrypted connections", "Load balancing", "Centralized management"]
      },
      {
        id: "wifi-solutions",
        label: "Solutions WiFi",
        href: "/services/wifi-solutions",
        description: "Enterprise-grade WiFi infrastructure",
        features: ["WiFi 6 technology", "Guest networks", "Usage analytics"]
      },
      {
        id: "cybersecurity",
        label: "Cybersécurité",
        href: "/services/cybersecurity",
        description: "Comprehensive cybersecurity protection",
        features: ["Threat detection", "Firewall management", "Security audits"],
        popular: true
      }
    ]
  }
];

export default function TelecomLayout({
  categories = defaultCategories,
  showPricing = true,
  showCTA = true,
  showContact = true,
  className = "",
  children,
  title = "Our Telecom Services",
  subtitle = "Comprehensive telecommunications solutions for modern businesses",
  ctaTitle = "Ready to Transform Your Communications?",
  ctaDescription = "Get started with our telecom solutions today and experience the difference.",
  ctaButtonText = "Get Started",
  ctaButtonHref = "/contact"
}: TelecomLayoutProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <div className={`w-full ${className}`}>
      {/* Header Section */}
      <section className="w-full padding-x padding-y bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl border border-gray-200/70 shadow-sm mt-[8vh]">
        <div className="text-center mb-12">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {title}
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Service Categories Navigation */}
        <nav aria-label="Service Categories" className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                className="relative bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setActiveCategory(category.id)}
                onMouseLeave={() => setActiveCategory(null)}
              >
                {/* Category Header */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {category.title}
                    </h3>
                    {category.featured && (
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  {category.description && (
                    <p className="text-sm text-gray-600">{category.description}</p>
                  )}
                </div>

                {/* Service Items */}
                <AnimatePresence>
                  <div className="space-y-2">
                    {category.items.slice(0, activeCategory === category.id ? category.items.length : 3).map((item, itemIndex) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, delay: itemIndex * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className="block p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                          onClick={() => setSelectedService(item)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                                  {item.label}
                                </span>
                                {item.popular && (
                                  <span className="px-1.5 py-0.5 text-xs font-medium bg-orange-100 text-orange-800 rounded">
                                    Popular
                                  </span>
                                )}
                              </div>
                              {item.description && activeCategory === category.id && (
                                <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                              )}
                              {showPricing && item.price && activeCategory === category.id && (
                                <div className="text-xs font-medium text-blue-600 mt-1">
                                  {item.price.currency}{item.price.amount}/{item.price.period}
                                </div>
                              )}
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                    
                    {category.items.length > 3 && activeCategory !== category.id && (
                      <div className="text-center pt-2">
                        <span className="text-xs text-gray-500">
                          +{category.items.length - 3} more services
                        </span>
                      </div>
                    )}
                  </div>
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </nav>
      </section>

      {/* Service Details Modal/Section */}
      <AnimatePresence>
        {selectedService && (
          <motion.section
            className="w-full padding-x py-8 bg-white rounded-xl shadow-lg border border-gray-200 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedService.label}</h3>
                {selectedService.description && (
                  <p className="text-gray-600">{selectedService.description}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Features */}
              {selectedService.features && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {selectedService.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pricing */}
              {showPricing && selectedService.price && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Pricing</h4>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-3xl font-bold text-blue-600">
                      {selectedService.price.currency}{selectedService.price.amount}
                    </div>
                    <div className="text-gray-600">per {selectedService.price.period}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex gap-4">
              <Link
                href={selectedService.href}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Learn More
              </Link>
              <Link
                href="/contact"
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Get Quote
              </Link>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Custom Content Area */}
      {children && (
        <section className="w-full padding-x py-8">
          {children}
        </section>
      )}

      {/* Call to Action Section */}
      {showCTA && (
        <section className="w-full padding-x py-12 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl text-white mt-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">{ctaTitle}</h2>
            <p className="text-xl mb-8 opacity-90">{ctaDescription}</p>
            <Link
              href={ctaButtonHref}
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              {ctaButtonText}
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      )}

      {/* Contact Information Section */}
      {showContact && (
        <section className="w-full padding-x py-8 bg-gray-50 rounded-xl mt-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Need Help Choosing?</h3>
            <p className="text-gray-600">Our experts are here to help you find the perfect solution</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Phone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-1">Call Us</h4>
              <p className="text-gray-600">+33 1 23 45 67 89</p>
            </div>
            <div className="text-center">
              <Mail className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-1">Email Us</h4>
              <p className="text-gray-600">contact@icomtelecom.com</p>
            </div>
            <div className="text-center">
              <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-1">Visit Us</h4>
              <p className="text-gray-600">Paris, France</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}