import { headers } from "next/headers";

export type Locale = "en" | "pt-BR";
export type LocalizedText = Record<Locale, string>;

export async function getLocale(): Promise<Locale> {
  const acceptLanguage = (await headers()).get("accept-language");
  if (!acceptLanguage) {
    return "en";
  }

  const preferences = acceptLanguage
    .split(",")
    .map((preference, index) => {
      const [languageTag, ...parameters] = preference.trim().split(";");
      const qualityParameter = parameters.find((parameter) =>
        parameter.trim().startsWith("q=")
      );
      const quality = qualityParameter
        ? Number(qualityParameter.trim().slice(2))
        : 1;

      return {
        languageTag: languageTag.toLowerCase(),
        quality,
        index,
      };
    })
    .filter(({ quality }) => Number.isFinite(quality) && quality > 0)
    .sort(
      (left, right) =>
        right.quality - left.quality || left.index - right.index
    );

  const preferredLanguage = preferences.find(
    ({ languageTag }) =>
      languageTag.startsWith("pt") ||
      languageTag === "en" ||
      languageTag.startsWith("en-")
  )?.languageTag;

  return preferredLanguage?.startsWith("pt") ? "pt-BR" : "en";
}
