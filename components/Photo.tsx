/**
 * Photo — responsive <img> for an Unsplash photo (see lib/images.ts).
 * Renders width-based srcset, lazy-loads by default and fills its parent
 * (object-cover). Pass `priority` for above-the-fold images.
 */
import { photoUrl, type Photo as PhotoT } from "@/lib/images";

type Props = { img: PhotoT; w?: number; ratio?: number; sizes?: string; priority?: boolean; className?: string; alt?: string; style?: React.CSSProperties } & Record<`data-${string}`, string | undefined>;

export default function Photo({ img, w = 800, ratio, sizes = "(max-width: 768px) 100vw, 50vw", priority, className = "", alt, style, ...data }: Props) {
  const h = (x: number) => (ratio ? Math.round(x * ratio) : undefined);
  const set = [Math.round(w / 2), w, w * 2].map((x) => `${photoUrl(img, x, h(x))} ${x}w`).join(", ");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photoUrl(img, w, h(w))} srcSet={set} sizes={sizes} alt={alt ?? img.alt} loading={priority ? "eager" : "lazy"} decoding="async"
      className={`h-full w-full object-cover ${className}`} style={style} {...data} />
  );
}
