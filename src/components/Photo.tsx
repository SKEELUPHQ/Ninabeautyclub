import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

/** Bestaat het beeldbestand in /public? Wordt bij de build gecontroleerd. */
export const hasImage = (src: string) => fs.existsSync(path.join(process.cwd(), "public", src));

const shapes = {
  arch: "rounded-t-[999px]",
  oval: "rounded-[50%]",
  "pill-right": "rounded-r-[999px] rounded-l-none",
  rect: "",
} as const;

type Props = {
  src: string;
  alt: string;
  shape?: keyof typeof shapes;
  /** CSS aspect-ratio, bijvoorbeeld "4/5". */
  ratio?: string;
  sizes?: string;
  className?: string;
  /** CSS object-position, bijvoorbeeld "60% 40%". */
  position?: string;
  /** Letter(s) in het kleurvlak zolang de echte foto er nog niet staat. */
  placeholder?: string;
};

/**
 * Foto in de vormen van de huidige site (boog, ovaal). Staat het bestand er nog niet,
 * dan toont het een zacht zandkleurig vlak, zodat de pagina al klopt.
 */
export function Photo({ src, alt, shape = "rect", ratio = "4/5", sizes = "(min-width: 768px) 33vw, 90vw", className = "", position, placeholder }: Props) {
  const has = hasImage(src);
  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#d8cdbb] via-[#ede6d9] to-[#c3b59d] ${shapes[shape]} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {has ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={position ? { objectPosition: position } : undefined} />
      ) : (
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-display text-5xl font-light text-white/80">
          {placeholder}
        </span>
      )}
    </div>
  );
}
