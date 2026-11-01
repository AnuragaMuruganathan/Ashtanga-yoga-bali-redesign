import Image, { type StaticImageData } from "next/image";
import { Tile, cx } from "../ui";

/** An original photograph filling its bento cell. */
export function PhotoTile({
  image,
  alt,
  className,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  position,
  imgClassName,
  preload = false,
  reveal = false,
}: {
  image: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  /** object-position; leave unset to set it per breakpoint with imgClassName. */
  position?: string;
  /** Extra classes for the image, such as a different crop on small screens. */
  imgClassName?: string;
  preload?: boolean;
  /** First-view clip reveal (hero only). */
  reveal?: boolean;
}) {
  return (
    <Tile flush className={cx("group min-h-48 bg-indigo-soft", className)}>
      <Image
        src={image}
        alt={alt}
        fill
        preload={preload}
        placeholder="blur"
        sizes={sizes}
        style={position ? { objectPosition: position } : undefined}
        className={cx(
          "object-cover transition-transform duration-[1.2s] ease-[var(--ease-breath)] group-hover:scale-[1.03]",
          reveal && "intro-reveal",
          imgClassName,
        )}
      />
    </Tile>
  );
}
