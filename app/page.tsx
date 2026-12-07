import Image from "next/image";
import Link from "next/link";
import { TechnologyList } from "./components/technology-list";
import { getLocale, type Locale } from "./i18n";
import { projects } from "./projects/project-data";
import { works } from "./works/work-data";

interface HomeContent {
  title: string;
  role: string;
  intro: string;
  story: string;
  contact: string;
  projects: string;
  about: string;
  focus: string;
  experience: string;
  experienceSince: string;
  currentRole: string;
  selectedProjects: string;
  projectsIntro: string;
  viewProject: string;
  viewAllProjects: string;
  approach: string;
  approachDescription: string;
  education: string;
  masters: string;
  bachelor: string;
  publications: string;
}

const homeContent: Record<Locale, HomeContent> = {
  en: {
    title: "Hi, I'm Guilherme.",
    role: "Senior Software Engineer focused on backend, APIs, and cloud systems.",
    intro:
      "I build APIs and backend systems with C#/.NET, Node.js, and TypeScript, focusing on maintainable software and solving real problems. C# is a major part of my work at Stone.",
    story:
      "I discovered programming at 13 in a web design course in Prudentópolis, Brazil. At 17, I moved to Alegrete to study Software Engineering at UNIPAMPA. That journey shaped how I work today: with curiosity, a collaborative mindset, and a focus on solving real problems.",
    contact: "Get in touch",
    projects: "Explore projects",
    about: "Areas of focus",
    focus: "Backend engineering · API design · Cloud systems",
    experience: "View experience",
    experienceSince: "Professional experience since 2019",
    currentRole: "Current role",
    selectedProjects: "Projects & experiments",
    projectsIntro: "A look at some of the code and ideas I've explored.",
    viewProject: "View project",
    viewAllProjects: "View all projects",
    approach: "How I work",
    approachDescription:
      "I use AI-assisted and spec-driven development in my workflow, including GitHub Copilot and Claude Code, to support documentation, tests, and technical specifications.",
    education: "Education",
    masters: "Master's in Software Engineering · UNIPAMPA · In progress since 2025",
    bachelor: "Bachelor's in Software Engineering · UNIPAMPA · 2016–2019",
    publications: "Publications",
  },
  "pt-BR": {
    title: "Olá, sou Guilherme.",
    role: "Engenheiro de Software Sênior com foco em backend, APIs e sistemas em nuvem.",
    intro:
      "Desenvolvo APIs e sistemas backend com C#/.NET, Node.js e TypeScript, com foco em software fácil de manter e na resolução de problemas reais. C# é uma parte importante do meu trabalho na Stone.",
    story:
      "Conheci a programação aos 13 anos, em um curso de web design em Prudentópolis. Aos 17, me mudei para Alegrete para estudar Engenharia de Software na UNIPAMPA. Essa trajetória moldou meu jeito de trabalhar: com curiosidade, colaboração e foco em resolver problemas reais.",
    contact: "Entre em contato",
    projects: "Ver projetos",
    about: "Áreas de atuação",
    focus: "Engenharia backend · Design de APIs · Sistemas em nuvem",
    experience: "Ver experiência",
    experienceSince: "Experiência profissional desde 2019",
    currentRole: "Cargo atual",
    selectedProjects: "Projetos e experimentos",
    projectsIntro: "Alguns exemplos de código e ideias que explorei.",
    viewProject: "Ver projeto",
    viewAllProjects: "Ver todos os projetos",
    approach: "Como trabalho",
    approachDescription:
      "Utilizo desenvolvimento assistido por IA e orientado por especificações, incluindo GitHub Copilot e Claude Code, para apoiar documentação, testes e especificações técnicas.",
    education: "Formação",
    masters: "Mestrado em Engenharia de Software · UNIPAMPA · Em andamento desde 2025",
    bachelor: "Graduação em Engenharia de Software · UNIPAMPA · 2016–2019",
    publications: "Publicações",
  },
};

const publications: { title: string; language: string; url?: string; venue?: string }[] = [
  {
    title:
      "Empirical insights on the use of large language models in software verification and validation: evidence from the Brazilian IT industry",
    language: "en",
    url: "https://link.springer.com/article/10.1007/s10664-026-10971-8",
    venue: "Empirical Software Engineering · 2026",
  },
  {
    title: "Um Relato Sobre Fomento da Postura Empreededora em Sala de Aula",
    language: "pt-BR",
  },
  {
    title: "Thoth: A Web-based Tool to Support Systematic Reviews",
    language: "en",
    url: "https://doi.org/10.1109/esem.2019.8870160",
  },
  {
    title: "Engenharia Reversa: Transformador de Código C++ para Modelo",
    language: "pt-BR",
  },
  {
    title: "Em Direção à Engenharia Reversa Adaptativa de Binários e Códigos para Modelo",
    language: "pt-BR",
  },
];

export default async function Page() {
  const locale = await getLocale();
  const content = homeContent[locale];
  const currentWork = works.find((work) => !work.endDate);
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section className="space-y-12">
      <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_180px] sm:gap-10">
        <div className="space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
            {content.role}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {content.title}
          </h1>
          <p className="max-w-prose text-lg leading-8 text-neutral-700 dark:text-neutral-300">
            {content.intro}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="mailto:bolfeguilherme@gmail.com"
              className="inline-flex min-h-11 items-center rounded-full bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-sky-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-sky-200"
            >
              {content.contact}
            </a>
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center rounded-full border border-neutral-300 px-5 text-sm font-medium transition-colors hover:border-neutral-500 dark:border-neutral-700 dark:hover:border-neutral-400"
            >
              {content.projects}
            </Link>
          </div>
        </div>
        <Image
          src="/profile.png"
          alt="Guilherme Bolfe"
          className="order-first mx-auto h-40 w-40 rounded-full object-cover ring-1 ring-neutral-200 dark:ring-neutral-700 sm:order-none sm:h-44 sm:w-44"
          width={176}
          height={176}
          priority
        />
      </div>

      <div className="grid gap-4 border-y border-neutral-200 py-6 dark:border-neutral-800 sm:grid-cols-2">
        {currentWork && (
          <div>
            <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              {content.currentRole}
            </p>
            <p className="mt-1 font-medium">
              {currentWork.role[locale]} · {currentWork.company}
            </p>
          </div>
        )}
        <div>
          <p className="font-medium">{content.experienceSince}</p>
          <Link
            href="/works"
            className="mt-1 inline-block text-sm text-sky-700 underline underline-offset-4 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200"
          >
            {content.experience} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
          {content.about}
        </h2>
        <p className="mt-3 text-base leading-7 text-neutral-700 dark:text-neutral-300">
          {content.focus}
        </p>
        <p className="mt-5 max-w-prose leading-7 text-neutral-600 dark:text-neutral-400">
          {content.story}
        </p>
      </div>

      <div className="grid gap-8 border-t border-neutral-200 pt-7 dark:border-neutral-800 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            {content.approach}
          </h2>
          <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
            {content.approachDescription}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            {content.education}
          </h2>
          <ul className="mt-3 space-y-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
            <li>{content.masters}</li>
            <li>{content.bachelor}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-7 dark:border-neutral-800">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
          {content.publications}
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
          {publications.map((publication) => (
            <li key={publication.title} lang={publication.language}>
              {publication.url ? (
                <a
                  href={publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 underline underline-offset-4 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200"
                >
                  {publication.title} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                publication.title
              )}
              {publication.venue && (
                <span className="block text-neutral-500 dark:text-neutral-400">
                  {publication.venue}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-neutral-200 pt-7 dark:border-neutral-800">
        <h2 className="text-2xl font-semibold tracking-tight">
          {content.selectedProjects}
        </h2>
        <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
          {content.projectsIntro}
        </p>
        <div className="mt-5 grid gap-4">
          {featuredProjects.map((project) => (
            <a
              key={project.url}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-neutral-200 p-5 transition-colors hover:border-sky-600 dark:border-neutral-800 dark:hover:border-sky-400"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold tracking-tight">
                  {project.title[locale]}
                </h3>
                <span className="text-sm text-neutral-500 group-hover:text-sky-700 dark:text-neutral-400 dark:group-hover:text-sky-300">
                  {content.viewProject} <span aria-hidden="true">↗</span>
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                {project.description[locale]}
              </p>
              <div className="mt-4">
                <TechnologyList technologies={project.technologies} locale={locale} />
              </div>
            </a>
          ))}
        </div>
        <Link
          href="/projects"
          className="mt-5 inline-block text-sm font-medium text-sky-700 underline underline-offset-4 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200"
        >
          {content.viewAllProjects} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
