import { Cormorant_Garamond, Playfair_Display } from "next/font/google";

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600"],
});