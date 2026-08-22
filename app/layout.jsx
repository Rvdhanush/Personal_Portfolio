export const metadata = {
  title: 'Dhanush Rathinavelu — Data Scientist',
  description:
    'Data Scientist working on speech, multilingual NLP and geospatial systems. Bengaluru, India.',
}

/**
 * Bare root layout. The App Router requires one, but nothing renders through it:
 * the `beforeFiles` rewrite in next.config.js serves public/mockup.html at `/`.
 * That file carries its own <meta>, fonts and styles.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
