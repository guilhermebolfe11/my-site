import Image from "next/image";
import Link from "next/link";
import { getContent } from "./config";
import { getLocale } from "./i18n";

interface HomeContent {
  title: string;
  role: string;
  intro: string;
  story: string;
  contact: string;
  projects: string;
  about: string;
  focus: string;
}

const getHomeContent = (locale: string) => {
  const content: HomeContent = {
    title: "Hi, I'm Guilherme.",
    role: "Senior Software Engineer focused on backend, APIs, and cloud systems.",
    intro:
      "I build reliable software with Node.js and TypeScript, turning complex problems into clear, maintainable solutions.",
    story:
      "I discovered programming at 13 in a web design course in Prudentópolis, Brazil. At 17, I moved to Alegrete to study Software Engineering at UNIPAMPA. That journey shaped how I work today: with curiosity, a collaborative mindset, and a focus on solving real problems.",
    contact: "Get in touch",
    projects: "Explore projects",
    about: "Areas of focus",
    focus: "Backend engineering · API design · Cloud systems",
  };

  const translate: Record<string, Partial<HomeContent>> = {
    "pt-BR": {
      title: "Olá, sou Guilherme.",
      role: "Engenheiro de Software Sênior com foco em backend, APIs e sistemas em nuvem.",
      intro:
        "Desenvolvo software confiável com Node.js e TypeScript, transformando problemas complexos em soluções claras e fáceis de manter.",
      story:
        "Conheci a programação aos 13 anos, em um curso de web design em Prudentópolis. Aos 17, me mudei para Alegrete para estudar Engenharia de Software na UNIPAMPA. Essa trajetória moldou meu jeito de trabalhar: com curiosidade, colaboração e foco em resolver problemas reais.",
      contact: "Entre em contato",
      projects: "Ver projetos",
      about: "Áreas de atuação",
      focus: "Engenharia backend · Design de APIs · Sistemas em nuvem",
    },
  };

  return getContent<HomeContent>(translate, locale, content);
};

export default async function Page() {
  const content = getHomeContent(await getLocale());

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

      <div className="border-t border-neutral-200 pt-7 dark:border-neutral-800">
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
    </section>
  );
}
