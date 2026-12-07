export function getContent<T>(
  translate: Record<string, Partial<T>>,
  locale: string,
  content: T
): T {
  const localeKey = locale.toLowerCase().startsWith("pt") ? "pt-BR" : "en";
  return {
    ...content,
    ...translate[localeKey],
  };
}

export const metaData = {
  baseUrl: "https://guilhermebolfe.com.br",
  title: "Guilherme Bolfe",
  name: "Guilherme Bolfe",
  ogImage: "/opengraph-image.png",
  description:
    "Senior Software Engineer focused on backend development, APIs, and cloud systems using C#/.NET, Node.js, and TypeScript.",
  keywords: [
    "Software Engineer",
    "Backend Developer",
    "C#",
    ".NET",
    "Node.js",
    "TypeScript",
    "API Development",
    "Cloud",
    "AWS",
    "MongoDB",
    "PostgreSQL",
    "Guilherme Bolfe",
  ],
};
