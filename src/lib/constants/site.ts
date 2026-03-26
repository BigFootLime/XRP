export const siteConfig = {
  name: "XRP by Croix Rousse Précision",
  shortName: "XRP",
  description:
    "Stylos personnalisés haut de gamme, conçus par Croix Rousse Précision autour d'un savoir-faire mécanique exigeant et d'une expérience d'écriture premium.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "concierge@xrp-croixrousse.fr",
  phone: "+33 4 81 68 27 12",
  address: "12 montée de la Grande-Côte, 69004 Lyon",
  city: "Lyon",
  postalCode: "69004",
  country: "FR",
  navigation: [
    { href: "/boutique", label: "Boutique" },
    { href: "/personnalisation", label: "Personnalisation" },
    { href: "/savoir-faire", label: "Savoir-faire" },
    { href: "/atelier", label: "Atelier" },
    { href: "/contact", label: "Contact" }
  ],
  footerLinks: [
    { href: "/boutique", label: "Collections" },
    { href: "/checkout", label: "Paiement" },
    { href: "/merci", label: "Confirmation" },
    { href: "/contact", label: "Conciergerie" }
  ]
} as const;
