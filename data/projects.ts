export type Project = {
  title: string;
  url: string;
  previewGradient: string;
  screenshotUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Mixy Blink",
    url: "https://mixy-blink.vercel.app",
    previewGradient: "linear-gradient(135deg,#3a2540,#8a4a6a)",
  },
];
