export const siteConfig = {
  name: "Plano Irlanda",
  shortDescription:
    "Um guia vivo para planejar a imigração familiar para a Irlanda.",
  author: "Jonatha Teixeira",
  locale: "pt_BR",
  language: "pt-BR",
  url: "",
  indexingEnabled: true,
  socialImage: "/assets/og/home/plano-irlanda-home.webp",
  googleAnalyticsId: "G-HG33TCBPLH",
};

export function absoluteUrl(path = "/") {
  if (!siteConfig.url) {
    return path;
  }

  return new URL(path, siteConfig.url).toString();
}
