import React from "react";
import "../styles/global.css";
import { Header } from "@/app/components/Header/Header";
import Footer from "@/app/components/Footer/Footer";
import styles from "./layout.module.css";
import { Providers } from "./providers";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Providers>
          <Header />
          <main className={styles.container}>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
