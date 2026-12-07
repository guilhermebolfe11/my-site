import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import Footer from "./components/footer";
import { Navbar } from "./components/nav";
import { ThemeProvider } from "./components/theme-switch";
import { metaData } from "./config";
import { getLocale } from "./i18n";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./global.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const description =
    locale === "pt-BR"
      ? "Engenheiro de Software Sênior com foco em backend, APIs e sistemas em nuvem usando C#/.NET, Node.js e TypeScript."
      : metaData.description;

  return {
    metadataBase: new URL(metaData.baseUrl),
    title: {
      default:
        locale === "pt-BR"
          ? `${metaData.name} | Engenheiro de Software Sênior`
          : `${metaData.name} | Senior Software Engineer`,
      template: `%s | ${metaData.title}`,
    },
    description,
    alternates: {
      canonical: "/",
    },
    keywords: metaData.keywords,
    openGraph: {
      images: metaData.ogImage,
      title:
        locale === "pt-BR"
          ? `${metaData.name} | Engenheiro de Software Sênior`
          : `${metaData.name} | Senior Software Engineer`,
      description,
      url: metaData.baseUrl,
      siteName: metaData.name,
      locale: locale === "pt-BR" ? "pt_BR" : "en_US",
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    twitter: {
      title: metaData.name,
      description,
      card: "summary_large_image",
    },
    icons: {
      icon: "/favicon.ico",
    },
  };
}

const cx = (...classes: (string | undefined | null | false)[]) =>
  classes.filter(Boolean).join(" ");

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cx(GeistSans.variable, GeistMono.variable)}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: metaData.name,
              url: metaData.baseUrl,
              image: `${metaData.baseUrl}/profile.png`,
              jobTitle: "Software Engineer",
              sameAs: [
                "https://github.com/guilhermebolfe11",
                "https://www.linkedin.com/in/guilherme-bolfe",
              ],
              knowsAbout: [
                "C#",
                ".NET",
                "Node.js",
                "TypeScript",
                "Backend Development",
                "API Design",
                "Cloud Computing",
                "AWS",
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased mx-auto mt-2 mb-20 flex flex-col items-center justify-center lg:mt-8 lg:mb-40">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:dark:bg-neutral-900 focus:text-black focus:dark:text-white focus:rounded focus:shadow-lg"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main
            id="main-content"
            className="mt-2 flex w-full min-w-0 max-w-160 flex-auto flex-col px-6 md:mt-6 md:px-0 sm:px-4"
          >
            <Navbar locale={locale} />
            {children}
            <Footer locale={locale} />
          </main>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
