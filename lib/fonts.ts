import { Inter, Noto_Sans_Telugu } from "next/font/google";

const latin = Inter({ subsets: ["latin"], variable: "--font-latin", display: "swap" });
// Not preloaded: English pages would pay for it without using it. Telugu pages fetch it on first use.
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], variable: "--font-telugu", display: "swap", preload: false });

export const fontVariables = `${latin.variable} ${telugu.variable}`;
