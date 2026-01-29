
import { Project, ServiceCluster, Package } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Identidade Visual – Tecla T",
    subtitle: "Manual de marca e materiais digitais. Branding estratégico completo.",
    image: "https://i.ibb.co/pqf3dCK/Capa-Post-MIV-Linkedin.png",
    link: "https://www.behance.net/gallery/241250879/Tecla-T-Reestruturacao-de-Marca-e-Identidade-Visual"
  },
  {
    id: 2,
    title: "METARH",
    subtitle: "Criativos para anúncios e campanhas estratégicas de alto impacto.",
    image: "https://i.ibb.co/PvgWLDmx/METARH-Behance-Social-Media-2025-01.png",
    link: "https://www.behance.net/gallery/240770039/METARH-Criativos"
  },
  {
    id: 3,
    title: "Sites e Landing Page",
    subtitle: "Páginas de captura e sites institucionais com foco em conversão.",
    image: "https://i.ibb.co/ymstWjG6/04.png",
    link: "https://www.behance.net/rodrigoaquino"
  },
  {
    id: 4,
    title: "Social Media - Kelly Arnold",
    subtitle: "Gestão visual e posicionamento de autoridade para consultoria.",
    image: "https://i.ibb.co/HLDX3v0k/Capa-Behance-Kelly-Arnold.png",
    link: "https://www.behance.net/gallery/241945083/Social-Media-Kelly-Arnold-Consultora-de-RH"
  }
];

export const SERVICE_CLUSTERS: ServiceCluster[] = [
  {
    id: 1,
    title: "Branding & Corporativo",
    icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
    items: [
      { title: "Identidade Visual", description: "Logotipo, manual de marca e sistemas visuais" },
      { title: "Apresentação Institucional", description: "Design de slides para reuniões de alto nível" },
      { title: "Propostas Comerciais", description: "Documentos estratégicos para fechamento de vendas" },
      { title: "Aplicação de Marca", description: "Unificação visual em todos os pontos de contato" }
    ]
  },
  {
    id: 2,
    title: "Materiais Offline",
    icon: "M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z",
    items: [
      { title: "Folder & Editorial", description: "Apresentação institucional dobrada e catálogos" },
      { title: "Banner & PDV", description: "Destaque visual para eventos e pontos de venda" },
      { title: "Materiais Impressos", description: "Cartões, envelopes e papelaria corporativa" },
      { title: "Comunicação Visual", description: "Materiais gráficos diversos para campanhas físicas" }
    ]
  }
];

export const PACKAGES: Package[] = [
  {
    id: 1,
    name: "Essencial",
    price: "sob consulta",
    description: "Ideal para começar sua presença digital",
    features: ["8 peças/mês", "6 posts únicos", "2 carrosséis (até 4 lâminas)", "Direção visual aplicada", "Entrega programada"]
  },
  {
    id: 2,
    name: "Estratégico",
    price: "sob consulta",
    description: "Para marcas que querem crescer consistentemente",
    features: ["12 peças/mês", "4 posts únicos", "4 carrosséis (até 6 lâminas)", "Planejamento estratégico", "Suporte VIP via WhatsApp", "Ideal para presença constante"],
    isPopular: true
  },
  {
    id: 3,
    name: "Personalizado",
    price: "sob consulta",
    description: "Para quem precisa de alta demanda ou projetos únicos",
    features: ["Projeto teste", "Pacotes de alta demanda", "Totalmente customizável", "Adaptado aos seus objetivos", "Orçamento sob medida"]
  }
];

export const LINKS = {
  WHATSAPP: "https://wa.me/5551999520281",
  BEHANCE: "https://www.behance.net/rodrigoaquino",
  LINKEDIN: "https://www.linkedin.com/in/rodrigo-de-bem-aquino/"
};
