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
    title: "Mixy Blink",
    year: "2026",
    description:
      "Tienda online de extensiones de pestañas: catálogo, carrito y pasarela de pago con Stripe.",
    tags: ["Next.js", "TypeScript", "Stripe", "Vercel"],
    url: "https://mixy-blink.vercel.app",
  },
];
