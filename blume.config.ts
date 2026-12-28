import { defineConfig } from "blume";
import { openapi } from "blume/reference";

export default defineConfig({
  title: "relnet",
  description: "Documentation for relnet, a self-hosted private network built on WireGuard.",
  logo: "/logo.svg",
  theme: {
    accent: { light: "#0a0a0a", dark: "#ededed" },
    background: { light: "#ffffff", dark: "#111111" },
    radius: "md",
    fonts: { display: "inter", body: "inter", mono: "jetbrains-mono" },
  },
  // "Edit on GitHub", and where the pages are
  github: { owner: "relnethq", repo: "relnet-docs" },
  navigation: {
    tabs: [
      { label: "Docs", path: "/" },
      { label: "API", path: "/api" },
      { label: "Changelog", path: "/changelog", href: "https://relnet.dev/changelog/" },
    ],
  },
  reference: [
    openapi({
      route: "/api",
      spec: "./openapi.yaml",
      overlays: ["./overlays/docs.yaml"],
      codeSamples: ["curl", "python", "go"],
    }),
  ],
  footer: {
    links: [
      { label: "relnet.dev", href: "https://relnet.dev" },
      { label: "Changelog", href: "https://relnet.dev/changelog/" },
    ],
    socials: { github: "https://github.com/relnethq/relnet" },
  },
  agents: { llmsTxt: true },
  deployment: { site: "https://docs.relnet.dev" },
});
