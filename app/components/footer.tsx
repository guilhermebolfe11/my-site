import { metaData } from "../config";
import type { Locale } from "../i18n";
import { FaGithub, FaGoogleDrive, FaLinkedinIn } from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
    >
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

function SocialLinks({ locale }: { locale: Locale }) {
  const links = {
    github: "https://github.com/guilhermebolfe11",
    email: "mailto:bolfeguilherme@gmail.com",
    resume:
      locale === "pt-BR"
        ? "https://drive.google.com/file/d/1T_cnOd4JnOxUfjLFCPk6BQwPoFZTecp5/view?usp=sharing"
        : "https://drive.google.com/file/d/18uB8glO1LFSUL1WMYNKSjjh8GqvlCt5Y/view?usp=sharing",
    linkedIn:
      locale === "pt-BR"
        ? "https://www.linkedin.com/in/guilherme-bolfe"
        : "https://www.linkedin.com/in/guilherme-bolfe/?locale=en_US",
  };
  const labels =
    locale === "pt-BR"
      ? { email: "E-mail", resume: "Currículo" }
      : { email: "Email", resume: "Résumé" };

  return (
    <nav
      aria-label={locale === "pt-BR" ? "Links sociais" : "Social links"}
      className="flex flex-wrap gap-x-5 gap-y-3"
    >
      <SocialLink href={links.github} icon={FaGithub} label="GitHub" />
      <SocialLink href={links.linkedIn} icon={FaLinkedinIn} label="LinkedIn" />
      <SocialLink href={links.email} icon={TbMailFilled} label={labels.email} />
      <SocialLink href={links.resume} icon={FaGoogleDrive} label={labels.resume} />
    </nav>
  );
}

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-16 border-t border-neutral-200 py-7 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400 lg:mt-24">
      <p className="mb-4 text-sm">
        © {new Date().getFullYear()} {metaData.name}
      </p>
      <SocialLinks locale={locale} />
    </footer>
  );
}
