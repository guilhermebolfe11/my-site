import Link from "next/link";
import { ThemeSwitch } from "./theme-switch";
import type { Locale } from "../i18n";

const labels = {
  en: {
    navigation: "Main navigation",
    works: "Experience",
    projects: "Projects",
  },
  "pt-BR": {
    navigation: "Navegação principal",
    works: "Experiência",
    projects: "Projetos",
  },
} satisfies Record<Locale, { navigation: string; works: string; projects: string }>;

export function Navbar({ locale }: { locale: Locale }) {
  const content = labels[locale];

  return (
    <nav
      aria-label={content.navigation}
      className="mb-12 flex flex-col gap-5 py-4 md:mb-16 md:flex-row md:items-center md:justify-between"
    >
      <Link href="/" className="text-2xl font-semibold tracking-tight">
        Guilherme Bolfe
      </Link>
      <div className="flex items-center gap-5 text-sm">
        <Link
          href="/works"
          className="text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
        >
          {content.works}
        </Link>
        <Link
          href="/projects"
          className="text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
        >
          {content.projects}
        </Link>
        <ThemeSwitch locale={locale} />
      </div>
    </nav>
  );
}
