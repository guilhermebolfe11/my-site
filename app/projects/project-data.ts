import type { LocalizedText } from "../i18n";
import type { Technology } from "../types";
import { FaNodeJs, FaAws } from "react-icons/fa6";
import {
  SiFastify,
  SiGithub,
  SiPnpm,
  SiPostgresql,
  SiPrisma,
  SiTerraform,
  SiTypescript,
  SiVitest,
  SiNextdotjs
} from "react-icons/si";
import { PiFileCSharp } from "react-icons/pi";

export interface Project {
  title: LocalizedText;
  description: LocalizedText;
  url: string;
  technologies: Technology[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    description: {
      en: "A collection of software design pattern examples implemented in TypeScript and C#.",
      "pt-BR": "Exemplos de padrões de projeto de software implementados em TypeScript e C#.",
    },
    title: { en: "Patterns", "pt-BR": "Patterns" },
    url: "https://github.com/guilhermebolfe11/patterns",
    featured: true,
    technologies: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "C#", icon: PiFileCSharp },
    ],
  },
  {
    description: {
      en: "A collection of practical utilities for everyday software engineering tasks.",
      "pt-BR": "Uma coleção de utilitários práticos para tarefas do dia a dia da engenharia de software.",
    },
    title: { en: "Utils", "pt-BR": "Utils" },
    url: "https://utils.guilhermebolfe.com.br",
    technologies: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Next.js", icon: SiNextdotjs },
    ],
  },
  {
    description: {
      en: "An API challenge focused on tracking website visits and supporting user accounts, built with Node.js and AWS.",
      "pt-BR": "Desafio de API para contabilizar acessos a sites e permitir a criação de contas, usando Node.js e AWS.",
    },
    title: {
      en: "Access Tracking API",
      "pt-BR": "API de Rastreamento de Acessos",
    },
    url: "https://github.com/guilhermebolfe11/challenge1",
    featured: true,
    technologies: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaNodeJs },
      { name: "AWS", icon: FaAws },
      { name: "Terraform", icon: SiTerraform },
      { name: "GitHub Actions", icon: SiGithub },
      { name: "Vitest", icon: SiVitest },
      { name: "pnpm", icon: SiPnpm },
    ],
  },
  {
    description: {
      en: "A backend challenge for an InsurTech, exploring more modern and flexible insurance products.",
      "pt-BR": "Desafio backend para uma InsurTech, explorando produtos de seguro mais modernos e flexíveis.",
    },
    title: {
      en: "InsurTech Backend API",
      "pt-BR": "API Backend para InsurTech",
    },
    url: "https://github.com/guilhermebolfe11/challenge2",
    technologies: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Fastify", icon: SiFastify },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Vitest", icon: SiVitest },
      { name: "pnpm", icon: SiPnpm },
    ],
  },
  {
    description: {
      en: "A TypeScript implementation inspired by TinyJS.",
      "pt-BR": "Uma implementação em TypeScript inspirada no TinyJS.",
    },
    title: { en: "TinyTS", "pt-BR": "TinyTS" },
    url: "https://github.com/guilhermebolfe11/TinyTS",
    technologies: [{ name: "TypeScript", icon: SiTypescript }],
  },
];
