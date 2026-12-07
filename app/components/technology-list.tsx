import type { Locale } from "../i18n";
import type { Technology } from "../types";

export function TechnologyList({
  technologies,
  locale,
}: {
  technologies: Technology[];
  locale: Locale;
}) {
  return (
    <ul
      aria-label={locale === "pt-BR" ? "Tecnologias" : "Technologies"}
      className="flex flex-wrap gap-2"
    >
      {technologies.map(({ name, icon: Icon }) => (
        <li
          key={name}
          className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
        >
          <Icon aria-hidden="true" focusable="false" className="h-3.5 w-3.5" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}
