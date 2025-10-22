import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Kamenorezacka radnja Ilic</title>
        <meta
          name="description"
          content="Zvanična stranica kamenorezačke radnje Ilić, Koceljeva"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/ilic-ico.ico" />
      </Head>
      <div
        className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}
      >
        <main>
          <h1 className={styles.title}>Kamenorezacka radnja Ilic</h1>
        </main>
        <footer className={styles.footer}></footer>
      </div>
    </>
  );
}
