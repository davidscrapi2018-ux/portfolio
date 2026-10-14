export type Project = {
  title: string;
  year: string;
  description: string;
  tags: string[];
  url: string;
  repoUrl?: string;
};

// Más reciente primero.
export const projects: Project[] = [
  {
    title: "Tanzaku",
    year: "2026",
    description:
      "Red social para registrar anime y manga, al estilo Letterboxd: listas, diario, reseñas y amigos, con todo el catálogo de AniList.",
    tags: ["Next.js", "TypeScript", "AniList API", "Vercel"],
    url: "https://tanzaku.vercel.app",
  },
  {
    title: "Mixy Blink",
    year: "2026",
    description:
      "Tienda online de extensiones de pestañas: catálogo, carrito y pasarela de pago con Stripe.",
    tags: ["Next.js", "TypeScript", "Stripe", "Vercel"],
    url: "https://mixy-blink.vercel.app",
  },
];
