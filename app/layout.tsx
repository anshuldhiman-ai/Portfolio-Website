import type { Metadata } from 'next'
import { ThemeProvider } from './context/ThemeContext'
import './globals.css'
import { siteUrl } from './data/site'

const title = 'Anshul Dhiman - AI / ML Engineer & Computer Vision Developer'
const description = '2nd-year B.Tech CSE (AI & ML) student at LPU Phagwara. Building real-time computer vision pipelines (YOLOv8, ONNX), privacy-first LLM applications (Ollama, scikit-learn), and evaluated RAG systems.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Anshul Dhiman',
    'AI Engineer',
    'Machine Learning Engineer',
    'Computer Vision',
    'YOLOv8',
    'OpenCV',
    'ONNX Runtime',
    'PyTorch',
    'RAG',
    'LPU',
    'Portfolio'
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Anshul Dhiman's Engineering Portfolio",
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Anshul Dhiman - AI / ML Engineer Portfolio Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${siteUrl}/og-image.png`],
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Anshul Dhiman',
  url: siteUrl,
  image: `${siteUrl}/og-image.png`,
  jobTitle: 'AI / ML Engineer & B.Tech CSE (AI & ML) Student',
  worksFor: {
    '@type': 'EducationalOrganization',
    name: 'Lovely Professional University',
  },
  knowsAbout: [
    'Machine Learning',
    'Artificial Intelligence',
    'Computer Vision',
    'YOLOv8',
    'OpenCV',
    'ONNX Runtime',
    'PyTorch',
    'RAG & LLMs',
    'Python',
    'FastAPI',
    'Docker',
    'Data Structures & Algorithms',
  ],
  email: 'anshul.dhiman.ml@gmail.com',
  sameAs: [
    'https://github.com/anshuldhiman-ai',
    'https://linkedin.com/in/anshul-dhiman-ai',
  ],
}

// Blocking inline script to prevent flash-of-wrong-theme (FOWT)
// Runs before React hydrates, reads localStorage, and sets the class immediately
const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio_theme');
    if (saved === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      if (prefersLight) {
        document.documentElement.classList.add('light');
      } else {
        document.documentElement.classList.add('dark');
      }
    }
    document.documentElement.setAttribute('data-theme', 
      document.documentElement.classList.contains('light') ? 'light' : 'dark'
    );
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        {/* Blocking theme initialization — prevents flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amaranth:wght@400;700&family=Archivo+Narrow:wght@400;500;600;700&family=Gruppo&family=Handlee&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
