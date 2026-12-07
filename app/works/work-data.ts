import type { LocalizedText } from "../i18n";
import type { Technology } from "../types";
import { FaNodeJs, FaAws } from "react-icons/fa6";
import { PiFileCSharp, PiDatabase } from "react-icons/pi";
import {
  SiFlutter,
  SiGithub,
  SiGitlab,
  SiGoland,
  SiGoogledataproc,
  SiJavascript,
  SiMongodb,
  SiPhp,
  SiPostgresql,
  SiRabbitmq,
  SiReact,
  SiTerraform,
  SiTypescript,
  SiDotnet,
  SiGithubactions  
} from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";

export interface Work {
  role: LocalizedText;
  company: string;
  highlights: LocalizedText[];
  technologies: Technology[];
  startDate: string;
  endDate?: string;
  url: string;
}

export const works: Work[] = [
  {
    role: {
      en: "Senior Software Engineer",
      "pt-BR": "Engenheiro de Software Sênior",
    },
    company: "Stone.co",
    url: "https://www.linkedin.com/company/stone-co/posts/?feedView=all",
    highlights: [
      {
        en: "Design and develop backend solutions for the credit business, and lead product and technology initiatives.",
        "pt-BR": "Projeto e desenvolvo soluções backend para a área de crédito e lidero iniciativas de produto e tecnologia.",
      },
      {
        en: "Build integrations with financial partners, external systems and internal applications, as well as shared services used across teams.",
        "pt-BR": "Desenvolvo integrações com parceiros financeiros, sistemas externos e aplicações internas, além de serviços compartilhados entre equipes.",
      },
    ],
    technologies: [
      { name: "C#", icon: PiFileCSharp },
      { name: ".NET", icon: SiDotnet },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaNodeJs },
      { name: "RabbitMQ", icon: SiRabbitmq },
      { name: "GitHub", icon: SiGithub },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Google Cloud", icon: SiGoogledataproc },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
    startDate: "2023-12",
  },
  {
    role: {
      en: "Senior Backend Developer",
      "pt-BR": "Desenvolvedor Backend Sênior",
    },
    company: "Gavea Tech",
    url: "https://www.linkedin.com/company/vireomarketplace/",
    highlights: [
      {
        en: "Led technical planning and provided guidance to the team on complex systems and architecture.",
        "pt-BR": "Liderei o planejamento técnico e apoiei a equipe em decisões sobre sistemas complexos e arquitetura.",
      },
      {
        en: "Led the order system refactoring, redesigning its architecture for scalability and extensibility.",
        "pt-BR": "Liderei a refatoração do sistema de pedidos, redesenhando sua arquitetura para favorecer escalabilidade e extensibilidade.",
      },
    ],
    technologies: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaNodeJs },
      { name: "C#", icon: PiFileCSharp },
      { name: "AWS", icon: FaAws },
      { name: "Azure DevOps", icon: VscAzureDevops },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Go", icon: SiGoland },
      { name: "Terraform", icon: SiTerraform },
    ],
    startDate: "2022-08",
    endDate: "2023-11",
  },
  {
    role: {
      en: "Mid-level Backend Developer",
      "pt-BR": "Desenvolvedor Backend Pleno",
    },
    company: "Gavea Tech",
    url: "https://www.linkedin.com/company/vireomarketplace/",
    highlights: [
      {
        en: "Contributed to planning and development of a private commodity trading platform.",
        "pt-BR": "Participei do planejamento e desenvolvimento de uma plataforma privada de negociação de commodities.",
      },
      {
        en: "Led a refactoring of the trading system to support scalability and extensibility.",
        "pt-BR": "Liderei uma refatoração do sistema de negociação para favorecer escalabilidade e extensibilidade.",
      },
    ],
    technologies: [],
    startDate: "2021-11",
    endDate: "2022-08",
  },
  {
    role: {
      en: "IT Analyst",
      "pt-BR": "Analista de TI",
    },
    company: "BTG Pactual",
    url: "https://www.linkedin.com/company/btgpactual/posts/?feedView=all",
    highlights: [
      {
        en: "Developed internal banking systems and participated in project planning.",
        "pt-BR": "Desenvolvi sistemas internos do banco e participei do planejamento de projetos.",
      },
      {
        en: "Participated in the migration of an on-premises surety system to AWS.",
        "pt-BR": "Participei da migração de um sistema de fiança, de infraestrutura local para a AWS.",
      },
    ],
    technologies: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "C#", icon: PiFileCSharp },
      { name: "AWS", icon: FaAws },
      { name: "Azure DevOps", icon: VscAzureDevops },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
    startDate: "2020-08",
    endDate: "2021-10",
  },
  {
    role: {
      en: "Software Engineer",
      "pt-BR": "Engenheiro de Software",
    },
    company: "Qualis",
    url: "https://www.linkedin.com/company/qualisinfectologia/posts/?feedView=all",
    highlights: [
      {
        en: "Led the technology team and helped define technologies and architecture for healthcare projects.",
        "pt-BR": "Liderei a equipe de tecnologia e participei da definição de tecnologias e arquitetura para projetos de saúde.",
      },
      {
        en: "Contributed to a medical prescription validation system and a COVID-19 symptom monitoring project.",
        "pt-BR": "Contribuí para um sistema de validação de prescrições médicas e um projeto de monitoramento de sintomas de COVID-19.",
      },
    ],
    technologies: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaNodeJs },
      { name: "React", icon: SiReact },
      { name: "GitHub", icon: SiGithub },
      { name: "PHP", icon: SiPhp },
      { name: "GitLab", icon: SiGitlab },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
    startDate: "2020-03",
    endDate: "2020-08",
  },
  {
    role: {
      en: "Full Stack Developer",
      "pt-BR": "Desenvolvedor Full Stack",
    },
    company: "Ditech",
    url: "https://www.linkedin.com/company/ditech/",
    highlights: [
      {
        en: "Worked across development, testing and maintenance on software projects in different domains.",
        "pt-BR": "Atuei no desenvolvimento, nos testes e na manutenção de projetos de software em diferentes setores.",
      },
      {
        en: "Helped develop a document management system for a credit cooperative.",
        "pt-BR": "Participei do desenvolvimento de um sistema de gestão de documentos para uma cooperativa de crédito.",
      },
    ],
    technologies: [
      { name: "PHP", icon: SiPhp },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Flutter", icon: SiFlutter },
      { name: "Azure DevOps", icon: VscAzureDevops },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Database", icon: PiDatabase },
    ],
    startDate: "2019-10",
    endDate: "2020-03",
  },
];
