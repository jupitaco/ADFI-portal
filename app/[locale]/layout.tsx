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

export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  return (
    <html lang={locale}>
      <ReactQueryProvider>
        <IndicatorContextProvider>
          <CountryContextProvider>
            <Head>
              <meta charSet="UTF-8" />
              <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
              <meta
                name="viewport"
                content="width=device-width, initial-scale=1, maximum-scale=1"
              />
            </Head>
            <body>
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
