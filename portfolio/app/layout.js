import "./globals.css";

export const metadata = {
  title: "Daniel Musyoki | Software Engineer",
  description:
    "Full-stack software engineer building production SaaS platforms, monitoring systems and scalable web applications.",

  metadataBase: new URL("https://danrow.tech"),

  openGraph: {
    title: "Daniel Musyoki",
    description:
      "Production-ready software engineer specializing in Next.js, Node.js, PostgreSQL and Cloud Infrastructure.",
    url: "https://danrow.tech",
    siteName: "Daniel Musyoki",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Daniel Musyoki",
    description:
      "Software Engineer • SaaS • Cloud • Monitoring Systems",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
