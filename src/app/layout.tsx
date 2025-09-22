import React from "react";
import "../styles/global.css";
import { Header } from "@/app/components/Header/Header";
import Footer from "@/app/components/Footer/Footer";
import styles from "./layout.module.css";
import { Providers } from "./providers";
import { getServerUserData } from "@/lib/api/serverUsers";
import { NotFullUser } from "@/types/userTypes";

export default async function layout({ children }: { children: React.ReactNode }) {
  const user: NotFullUser = await getServerUserData() 

  return (
    <html lang="ru">
      <body>
        <Providers>
          <Header user={user}/>
          <main className={styles.container}>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
