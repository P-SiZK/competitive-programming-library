import type { Metadata } from "next";
import "./globals.css";

import { Container } from "~/components/layout/Container";
import { Header } from "~/components/layout/Header";

export const metadata: Metadata = {
  title: "P-SiZK's competitive programming library",
  description:
    "競技プログラミング用のライブラリです。様々なアルゴリズムやデータ構造の実装を含みます。C++23での使用を想定しています。",
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html lang="ja">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,500,0..1,-25..0&display=swap"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <Header />
        <Container>{children}</Container>
      </body>
    </html>
  );
}
