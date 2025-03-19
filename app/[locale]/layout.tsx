import type { Metadata } from "next";
import Favicon from "@/app/[locale]/logo.png";

import "animate.css";
import "./app.css";
import "./globals.css";
import "./slick/slick.css";
import "./slick/slick-theme.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Subscribe from "./components/subscriptionBox/Subscribe";

import { ReactQueryProvider } from "./utils/queryProvider";
import { IndicatorContextProvider } from "./context/IndicatorContext";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
//import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { CountryContextProvider } from "./context/CountryContext";
import Head from "next/head";

export const metadata: Metadata = {
  title: "ADFI Portal",
  description: "Africa Digital Financial Inclusion Facility",
  icons: [{ rel: "icon", url: Favicon.src }],
};

/**
 * Root layout component that wraps the entire application
 * Handles internationalization, providers, and common layout elements
 */
export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  // Validate the locale parameter against supported locales
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Fetch messages for internationalization
  const messages = await getMessages();

  return (
    <html lang={locale}>
      {/* Wrap the application with necessary providers */}
      <ReactQueryProvider>
        <IndicatorContextProvider>
          <CountryContextProvider>
            {/* Add essential meta tags for proper rendering */}
            <Head>
              <meta charSet="UTF-8" />
              <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
              <meta
                name="viewport"
                content="width=device-width, initial-scale=1, maximum-scale=1"
              />
            </Head>
            <body>
              {/* Provide internationalization context to child components */}
              <NextIntlClientProvider messages={messages}>
                <Header />
                {children}
                <Subscribe />
                <Footer />
              </NextIntlClientProvider>
            </body>
          </CountryContextProvider>
        </IndicatorContextProvider>
      </ReactQueryProvider>
    </html>
  );
}
