/** Clean portrait image with crisp face framing and zero hover distortion. */
export default function LiquidImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      className={`h-full w-full object-cover object-top ${className}`}
    />
  );
}
