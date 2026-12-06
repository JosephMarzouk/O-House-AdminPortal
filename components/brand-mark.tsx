import Image, { type StaticImageData } from 'next/image';

/**
 * The club's staff app icon (lib/brand.ts), the same file the app shows on its
 * splash, header and launcher: a rounded square with its own accent ground, so
 * it reads on the ink drawer, the dark login card, a printed QR label and the
 * browser tab alike. Square, so object-contain crops nothing.
 *
 * Decorative: the wordmark or the link's aria-label beside it names the club.
 */
export function BrandMark({ logo, className }: { logo: StaticImageData; className?: string }) {
  return <Image src={logo} alt="" aria-hidden className={`object-contain ${className ?? ''}`} />;
}
