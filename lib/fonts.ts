import { Inter, Noto_Sans_Telugu } from "next/font/google";

const latin = Inter({ subsets: ["latin"], variable: "--font-latin", display: "swap" });
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], variable: "--font-telugu", display: "swap" });

export const fontVariables = `${latin.variable} ${telugu.variable}`;
