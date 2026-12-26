"use client";

/**
 * Native scrolling. The previous Lenis wheel-smoothing ran a JavaScript loop on every frame on
 * top of a heavy page (hundreds of blurred shapes and looping animations), which made the
 * scroll feel laggy and made animations stutter. The browser's own scrolling runs off the main
 * thread, so it stays smooth. In-page "#" links still glide via CSS `scroll-behavior: smooth`
 * (see globals.css) and clear the fixed navbar through `scroll-margin-top`.
 *
 * The component is kept so the layout and the useLenis() calls in Navbar/Footer keep working
 * (useLenis() simply returns undefined without a provider).
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
