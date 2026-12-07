import type { Metadata, ResolvingMetadata } from "next";
import { getLocale } from "../i18n";
import { TechnologyList } from "../components/technology-list";
import { works } from "./work-data";

export async function generateMetadata(
  _: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const locale = await getLocale();
  const title = locale === "pt-BR" ? "Experiência" : "Experience";
  const description =
    locale === "pt-BR"
      ? "Experiência profissional de Guilherme Bolfe em engenharia de software."
      : "Professional software engineering experience of Guilherme Bolfe.";
  return {
    title,
    description,
    alternates: { canonical: "/works" },
    openGraph: {
      ...(await parent).openGraph,
      title: `${title} | Guilherme Bolfe`,
      description,
      url: "/works",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Guilherme Bolfe`,
      description,
    },
  };
}

function formatMonth(date: string, locale: string) {
  const [year, month] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export default async function Works() {
  const locale = await getLocale();
  const content =
    locale === "pt-BR"
      ? {
          title: "Experiência",
          intro: "Minha trajetória profissional em engenharia de software.",
          present: "Atual",
        }
      : {
          title: "Experience",
          intro: "My professional journey in software engineering.",
          present: "Present",
        };

  return (
    <section>
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">{content.title}</h1>
        <p className="text-neutral-600 dark:text-neutral-400">{content.intro}</p>
      </header>
      <div className="grid gap-4">
        {works.map((work) => (
          <a
            key={`${work.company}-${work.startDate}`}
            href={work.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-neutral-200 p-5 transition-colors hover:border-sky-600 dark:border-neutral-800 dark:hover:border-sky-400"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="font-semibold tracking-tight text-neutral-900 dark:text-white">
                  {work.role[locale]}
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  {work.company}
                </p>
              </div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {formatMonth(work.startDate, locale)} –{" "}
                {work.endDate
                  ? formatMonth(work.endDate, locale)
                  : content.present}
              </p>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
              {work.highlights.map((highlight) => (
                <li key={highlight.en}>{highlight[locale]}</li>
              ))}
            </ul>
            {work.technologies.length > 0 && (
              <div className="mt-4">
                <TechnologyList technologies={work.technologies} locale={locale} />
              </div>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
