/**
 * Never reached. `/` is rewritten to /mockup.html in next.config.js under
 * `beforeFiles`, which runs ahead of the App Router — so this route exists only
 * because `next build` fails without at least one page.
 *
 * The site itself is public/mockup.html; edit design/mockup.html and copy it across.
 */
export default function Page() {
  return null
}
