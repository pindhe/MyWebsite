import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nour Hassan — Portfolio",
    short_name: "Nour Hassan",
    description: "Software Engineer & Full Stack Developer Portfolio",
    start_url: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#F2CA46",
    icons: [
      { src: "/logo.jpg", sizes: "any", type: "image/jpeg" },
      { src: "/icon.jpg", sizes: "any", type: "image/jpeg" },
    ],
  };
}
