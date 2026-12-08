import React from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * The storefront hero: a three-line headline on the left ("Congratulations!"
 * in brand red), two CTAs; on the right, two tilted product
 * cards (crewneck on deep red, mug on maroon), with three enamel pin designs scattered around them.
 *
 * Warm cream background (hackclub-cream) to match the nav. The cards use the
 * real gift photos from /public/gifts; swap the src to change products.
 */


// Enamel pin cutouts placed around the two product cards (decorative).
const PINS = [
  { src: "/gifts/pins/pin-christmas-wreath-gold.png", w: 269, h: 264, tilt: -10, className: "left-[-1%] sm:left-[-7%] top-[-4%] w-[22%]" },
  { src: "/gifts/pins/pin-raccoon-laptop-gold.png", w: 363, h: 371, tilt: 6, className: "left-[78%] bottom-[6%] w-[24%]" },
  { src: "/gifts/pins/pin-flag-bird-gold.png", w: 332, h: 275, tilt: 10, className: "left-[57%] top-[0%] w-[24%]" },
];

function ProductCard({
  src,
  alt,
  label,
  className,
  color,
  tilt,
  sizes,
  cutout = false,
  cream = false,
}: {
  src: string;
  alt: string;
  label: string;
  className: string;
  color: string;
  tilt: number;
  sizes: string;
  /** Transparent-background photo: sits straight on the card colour, uncropped. */
  cutout?: boolean;
  /** White-background photo: show the white as cream (multiply blend on a cream box). */
  cream?: boolean;
}) {
  return (
    // Tilt lives on the wrapper so the Link's hover lift (a Tailwind transform)
    // isn't overridden by an inline transform.
    <div className={`absolute ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <Link
        href="/shop"
        className={`group block rounded-[28px] p-4 sm:p-5 shadow-[0_18px_40px_rgba(23,23,29,0.18)] transition-transform duration-200 ease-out hover:-translate-y-1 ${color}`}
      >
        <div className={`relative w-full aspect-square rounded-[18px] ${cutout ? "" : `overflow-hidden ${cream ? "bg-[#f3e8d9]" : "bg-white"}`}`}>
          <Image
            src={src}
            alt={alt}
            fill
            className={`${cutout ? "object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.25)]" : "object-cover"} ${cream ? "mix-blend-multiply" : ""} transition-transform duration-300 group-hover:scale-105`}
            sizes={sizes}
          />
        </div>
        <p className="mt-3 text-[11px] sm:text-xs font-black uppercase tracking-[0.12em] opacity-90">{label}</p>
      </Link>
    </div>
  );
}

export default function HeroSplit() {
  return (
    <section className="relative overflow-hidden bg-hackclub-cream flex flex-col min-h-[calc(100svh-64px)]">
      {/* A garland of small clotheslines along the very top, edge to edge.
          The art is rotated so both rope ends sit at the same height, so copies
          repeat seamlessly; extras are clipped. */}
      <div aria-hidden="true" className="w-full overflow-hidden pt-2">
        <div className="flex justify-center h-16 sm:h-24">
          {Array.from({ length: 12 }, (_, i) => (
            <Image
              key={i}
              src="/images/merch-clothesline.webp"
              alt=""
              width={1517}
              height={436}
              priority={i < 4}
              className="h-full w-auto max-w-none shrink-0 select-none pointer-events-none"
              sizes="300px"
            />
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center">
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 sm:pt-8 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-8 items-center">
          {/* LEFT: the words */}
          <div className="text-center lg:text-left">
            <h1
              className="font-display font-normal text-hackclub-dark leading-[1.02] mb-6 text-[clamp(44px,6.2vw,80px)]"
              style={{ letterSpacing: "-0.01em" }}
            >
              <span className="text-hackclub-red">Congratulations!</span><br />
              You raised a<br />
              Hack&nbsp;Clubber.
            </h1>
            <p className="text-lg sm:text-xl text-hackclub-slate max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              Every purchase is a donation that funds teenagers who build,
              ship, and dream at Hack Club. The merch is our thank-you.
            </p>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center font-bold text-base text-white bg-hackclub-red px-8 py-3.5 rounded-full shadow-[0_4px_0_#b8243a] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_0_#b8243a] active:translate-y-0.5 active:shadow-[0_2px_0_#b8243a]"
              >
                Shop merch
              </Link>
              <a
                href="https://hackclub.com/philanthropy/"
                className="inline-flex items-center justify-center font-bold text-base text-hackclub-dark bg-white/60 px-7 py-3.5 rounded-full border-2 border-hackclub-dark transition-colors duration-150 hover:bg-hackclub-dark hover:text-white"
              >
                Donate
              </a>
            </div>

          </div>

          {/* RIGHT: tilted product cards + enamel pins */}
          <div className="relative mx-auto w-full max-w-[520px] aspect-[1.15/1]">
            <ProductCard
              src="/gifts/parent-crewneck.webp"
              alt="Cream Hack Club Parent crewneck sweatshirt"
              label="Crewneck"
              cutout
              tilt={-4}
              sizes="(max-width: 1024px) 60vw, 320px"
              className="left-0 top-[4%] w-[64%] z-10"
              color="bg-[#c41e3a] text-white"
            />
            <ProductCard
              src="/gifts/parent-mug.webp"
              alt="White Hack Club Parent mug"
              label="Mug"
              cream
              tilt={5}
              sizes="(max-width: 1024px) 40vw, 200px"
              className="right-0 top-[22%] w-[40%] z-20"
              color="bg-[#9b1c31] text-white"
            />
            {/* Enamel pin designs scattered around the cards like stickers. */}
            {PINS.map((p) => (
              <div
                key={p.src}
                aria-hidden="true"
                className={`absolute z-30 pointer-events-none ${p.className}`}
                style={{ transform: `rotate(${p.tilt}deg)` }}
              >
                <Image
                  src={p.src}
                  alt=""
                  width={p.w}
                  height={p.h}
                  className="w-full h-auto drop-shadow-[0_6px_10px_rgba(23,23,29,0.22)]"
                  sizes="140px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
