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
    startDate: "2021-11",
    endDate: "2023-11",
  },
  {
    role: {
      en: "IT Analyst",
      "pt-BR": "Analista de TI",
    },
    company: "BTG Pactual",
    url: "https://www.linkedin.com/company/btgpactual/posts/?feedView=all",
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
    endDate: "2020-07",
  },
  {
    role: {
      en: "Full Stack Developer",
      "pt-BR": "Desenvolvedor Full Stack",
    },
    company: "Ditech",
    url: "https://www.linkedin.com/company/ditech/",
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
