import {
  Audiowide as FontDisplay,
  Fira_Code as FontMono,
  Inter as FontSans,
} from "next/font/google";

export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-fira-code",
});

export const fontDisplay = FontDisplay({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-audiowide",
});
