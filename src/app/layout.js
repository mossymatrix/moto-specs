import "./globals.css";

export const metadata = {
  title: "Moto Specs | Compare motorcycles",
  description: "Compare up to four motorcycles by power, weight, dimensions and equipment in US or metric units.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
