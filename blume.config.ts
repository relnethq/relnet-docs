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
  // English is in docs/, and each other language in a folder of its own
  i18n: {
    defaultLocale: "en",
    locales: [
      { code: "en", label: "English" },
      {
        code: "es",
        label: "Español",
        style:
          "Spanish from Spain, informal tú, short and plain sentences, natural rather than literal. The relnet panel is only in English: keep the names of its buttons, menus and sections (the bold ones, such as **Machines** or **Access → Policy**) in English. Translate the title attributes of Card, Step and Tab too. Glossary: control server = servidor de control; machine = máquina; access policy = política de acceso; temporary access = acceso temporal; subnet router = router de subred; exit node = nodo de salida; auth key = clave de acceso; relay = relay; single sign-on = inicio de sesión único (SSO); backup = copia de seguridad; high availability = alta disponibilidad.",
      },
      {
        code: "de",
        label: "Deutsch",
        style:
          "German, informal du, short and plain sentences, natural rather than literal. The relnet panel is only in English: keep the names of its buttons, menus and sections (the bold ones, such as **Machines** or **Access → Policy**) in English. Translate the title attributes of Card, Step and Tab too. Glossary: control server = Control-Server; machine = Maschine; access policy = Zugriffsrichtlinie; temporary access = temporärer Zugriff; subnet router = Subnet-Router; exit node = Exit-Node; auth key = Auth-Key; relay = Relay; single sign-on = Single Sign-on (SSO); backup = Backup; high availability = Hochverfügbarkeit.",
      },
      {
        code: "fr",
        label: "Français",
        style:
          "French, vous, short and plain sentences, natural rather than literal. The relnet panel is only in English: keep the names of its buttons, menus and sections (the bold ones, such as **Machines** or **Access → Policy**) in English. Translate the title attributes of Card, Step and Tab too. Glossary: control server = serveur de contrôle; machine = machine; access policy = politique d'accès; temporary access = accès temporaire; subnet router = routeur de sous-réseau; exit node = nœud de sortie; auth key = clé d'authentification; relay = relais; single sign-on = authentification unique (SSO); backup = sauvegarde; high availability = haute disponibilité.",
      },
    ],
  },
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
