export const siteConfig = {
  name: "NerdZone Solutions",
  tagline: "Desenvolvendo para conectar você",
  description:
    "Engenharia de software com alma nerd: unimos código, produto e IA para transformar ideias em soluções digitais que resolvem problemas reais de negócio. Outsourcing de talentos, o ZoneManager e o ZoneGo para a sua empresa.",
  url: "https://www.nerdzonesolutions.com",
  email: "contato@nerdzone.com.br",
  whatsapp: "5511939117113",
  whatsappMessage: "Olá! Vim pelo site da NerdZone e gostaria de saber mais.",
  linkedin: "https://linkedin.com/company/nerdzone-solutions",
  instagram: "https://instagram.com/nerdzone.solutions",
  youtube: "https://www.youtube.com/@NerdzoneIA",
}

/**
 * Decorações temporárias, no horário de Brasília: cada tema entra em `inicio` e sai sozinho em `fim`.
 * Depois de 04/01/2027, remover com `components/festas` e as pastas dos temas em `public/images`.
 */
export const decoracoes = [
  { tema: "natal", inicio: "2026-12-28T00:00:00-03:00", fim: "2026-12-31T00:00:00-03:00" },
  { tema: "ano-novo", inicio: "2026-12-31T00:00:00-03:00", fim: "2027-01-05T00:00:00-03:00" },
]

export const navLinks = [
  { label: "Início", href: "#hero" },
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Nossa Missão", href: "#mvv" },
  { label: "Produtos", href: "#produtos" },
  { label: "Contato", href: "#contato" },
]

export const mvv = [
  {
    icon: "rocket",
    title: "Missão",
    text: "Incentivar o uso do conhecimento com uma dose extra de adrenalina, entregando soluções que fazem diferença real no dia a dia das empresas.",
  },
  {
    icon: "binoculars",
    title: "Visão",
    text: "Coisas grandes nunca são feitas por uma pessoa só — são feitas por uma equipe. Queremos ser a equipe que faz a diferença no seu negócio.",
  },
  {
    icon: "diamond",
    title: "Valores",
    text: "Os colaboradores são a primeira fronteira para a lealdade dos clientes. Investimos em pessoas antes de investir em publicidade.",
  },
]

export const produtos = [
  {
    slug: "zonemanager",
    name: "ZoneManager",
    tagline: "Gestão completa para sua empresa",
    shortDescription:
      "Sistema de gestão moderno e intuitivo para centralizar pedidos, clientes, produtos, financeiro e muito mais em um só lugar.",
    icon: "monitor",
    color: "purple",
    cta: "Conhecer o ZoneManager",
  },
  {
    slug: "zonego",
    name: "ZoneGo",
    tagline: "O app do seu cliente, sempre à mão",
    shortDescription:
      "Aplicativo mobile complementar ao ZoneManager para o cliente final acompanhar pedidos, status e notificações em tempo real.",
    icon: "smartphone",
    color: "lime",
    cta: "Conhecer o ZoneGo",
  },
  {
    slug: "outsourcing",
    name: "Outsourcing",
    tagline: "Profissionais e equipes sob demanda",
    shortDescription:
      "Alocação de desenvolvedores, designers e analistas experientes para acelerar seus projetos sem a burocracia de uma contratação.",
    icon: "users",
    color: "teal",
    cta: "Conhecer o Outsourcing",
  },
]
