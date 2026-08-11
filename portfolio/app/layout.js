import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://danrow.tech"),

  title: {
    default: "Daniel Musyoki | Software Engineer",
    template: "%s | Daniel Musyoki",
  },

  description:
    "Software Engineer building production-ready SaaS platforms, cloud-native systems, monitoring infrastructure and scalable web applications.",

  keywords: [
    "Daniel Musyoki",
    "Software Engineer",
    "Full Stack Developer",
    "Next.js Developer",
    "Node.js Developer",
    "PostgreSQL",
    "DevOps",
    "Cloud Native",
    "Kubernetes",
    "Docker",
    "CI/CD",
  ],

  authors: [
    {
      name: "Daniel Musyoki",
    },
  ],

  creator: "Daniel Musyoki",

  openGraph: {
    title: "Daniel Musyoki | Software Engineer",
    description:
      "Building production SaaS platforms, cloud-native systems and scalable web applications.",
    url: "https://danrow.tech",
    siteName: "Daniel Musyoki",
    type: "website",
    locale: "en_US",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Daniel Musyoki — Software Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Daniel Musyoki | Software Engineer",
    description:
      "Software Engineer specializing in SaaS, cloud infrastructure and full-stack systems.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",

      name: "Daniel Musyoki",

      url: "https://danrow.tech",

      image: "https://danrow.tech/og-image.png",

      jobTitle: "Software Engineer",

      description:
        "Software Engineer building production SaaS platforms, cloud-native systems, monitoring infrastructure and scalable web applications.",

      sameAs: [
        "https://github.com/DanHexaForge",
        "https://linkedin.com/in/daniel-wambua-067653142/"
      ],

      knowsAbout: [
        "JavaScript",
        "React",
        "Next.js",
        "Node.js",
        "Fastify",
        "PostgreSQL",
        "Docker",
        "Kubernetes",
        "Linux",
        "DevOps",
        "CI/CD",
        "Cloud Native",
        "SaaS",
        "Infrastructure Monitoring",
      ],
    }),
  }}
/>
      <body>{children}</body>
      <script defer src="https://www.thunderbolt.com/gateway/api/v1/thunderbolt-ui/embed.js"></script>
    </html>
  );
}
