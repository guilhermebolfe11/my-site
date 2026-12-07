import type { Metadata, ResolvingMetadata } from "next";
import { getLocale } from "../i18n";
import { TechnologyList } from "../components/technology-list";
import { projects } from "./project-data";

export async function generateMetadata(
  _: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const locale = await getLocale();
  const title = locale === "pt-BR" ? "Projetos" : "Projects";
  const description =
    locale === "pt-BR"
      ? "Projetos pessoais e de código aberto de Guilherme Bolfe."
      : "Personal and open-source projects by Guilherme Bolfe.";
  return {
    title,
    description,
    alternates: { canonical: "/projects" },
    openGraph: {
      ...(await parent).openGraph,
      title: `${title} | Guilherme Bolfe`,
      description,
      url: "/projects",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Guilherme Bolfe`,
      description,
    },
  };
}

export default async function ProjectsPage() {
  const locale = await getLocale();
  const content =
    locale === "pt-BR"
      ? {
          title: "Projetos",
          intro: "Alguns projetos e experimentos que desenvolvi.",
          view: "Ver projeto",
        }
      : {
          title: "Projects",
          intro: "A selection of projects and experiments I've built.",
          view: "View project",
        };

  return (
    <section>
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">{content.title}</h1>
        <p className="text-neutral-600 dark:text-neutral-400">{content.intro}</p>
      </header>
      <div className="grid gap-4">
        {projects.map((project) => (
          <a
            key={project.url}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-neutral-200 p-5 transition-colors hover:border-sky-600 dark:border-neutral-800 dark:hover:border-sky-400"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-semibold tracking-tight text-neutral-900 dark:text-white">
                {project.title[locale]}
              </h2>
              <span className="shrink-0 text-sm text-neutral-500 transition-colors group-hover:text-sky-700 dark:text-neutral-400 dark:group-hover:text-sky-300">
                {content.view} <span aria-hidden="true">↗</span>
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
    </section>
  );
}
