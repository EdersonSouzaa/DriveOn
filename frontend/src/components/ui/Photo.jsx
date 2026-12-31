// Foto local em duas larguras (`<name>-<largura>.webp`), com dimensões explícitas.
export default function Photo({ name, widths, ratio, sizes = '100vw', alt = '', eager = false, className }) {
  const largest = widths[widths.length - 1];
  return (
    <img
      className={className}
      src={`/assets/${name}-${largest}.webp`}
      srcSet={widths.map((w) => `/assets/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={largest}
      height={Math.round(largest / ratio)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
