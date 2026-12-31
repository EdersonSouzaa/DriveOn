import { carPhoto } from '../../lib/carPhoto';

export default function CarPhoto({ car, sizes, alt = car.nome, className }) {
  const { src, srcSet } = carPhoto(car);
  return (
    <img
      className={className}
      src={src}
      srcSet={srcSet}
      sizes={srcSet && sizes}
      width="1280"
      height="800"
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
