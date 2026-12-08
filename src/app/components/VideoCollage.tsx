"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

/** Video with photo clusters + stickers that slide in from the page edges on scroll (xl screens only). */

type Piece = {
  src: string;
  tilt: number;
  className: string;
  from: "left" | "right";
  /** Extra distance so pieces arrive staggered. */
  lag: number;
  sticker?: { w: number; h: number; width: string };
};

// Later items sit on top; overlaps only cover sky/ceilings/edges, not people.
const PIECES: Piece[] = [
  { src: "/images/juice-group.webp", tilt: 5, from: "left", lag: 260, className: "z-0 left-[45px] top-[308px] w-[200px] aspect-[3/2]" },
  { src: "/images/parthenon.webp", tilt: 4, from: "left", lag: 180, className: "z-0 left-[200px] top-[18px] w-[205px] aspect-[3/2]" },
  { src: "/images/laptops-hackathon.webp", tilt: -4, from: "left", lag: 100, className: "z-0 left-[62px] top-[120px] w-[160px] aspect-[3/4]" },
  { src: "/images/shipwrecked.webp", tilt: -6, from: "left", lag: 0, className: "z-0 left-[0px] top-[0px] w-[215px] aspect-[3/2]" },
  { src: "/images/fallout-group.webp", tilt: -6, from: "right", lag: 0, className: "z-0 right-[0px] bottom-[0px] w-[215px] aspect-[3/2]" },
  { src: "/images/app-challenge.webp", tilt: 4, from: "right", lag: 180, className: "z-0 right-[212px] bottom-[18px] w-[205px] aspect-[3/2]" },
  { src: "/images/flame-project.webp", tilt: -4, from: "right", lag: 100, className: "z-0 right-[20px] bottom-[128px] w-[200px] aspect-[3/2]" },
  { src: "/images/beest-hackathon.webp", tilt: 5, from: "right", lag: 260, className: "z-0 right-[45px] bottom-[250px] w-[200px] aspect-[3/2]" },
  { src: "/images/bmo-sticker.webp", tilt: -6, from: "left", lag: 320, className: "z-20 left-[95px] bottom-[20px]", sticker: { w: 645, h: 700, width: "w-[220px]" } },
  { src: "/images/raccoon-gift.webp", tilt: 6, from: "right", lag: 320, className: "z-20 right-[85px] top-[45px]", sticker: { w: 700, h: 673, width: "w-[210px]" } },
];

const DOODLE_SIZES: Record<string, [number, number]> = {
  sweater: [337, 294],
  cap: [164, 144],
  hoodie: [349, 359],
  tote: [329, 289],
  "star-yellow": [89, 92],
  "star-blue": [81, 84],
};

// Scattered background doodles; small ones hide on phones to keep it calm.
const DOODLES = [
  { name: "hoodie", tilt: -12, className: "w-[90px] sm:w-[130px] left-[3%] top-[6%]" },
  { name: "star-yellow", tilt: 10, className: "w-[34px] left-[24%] top-[4%] hidden sm:block" },
  { name: "cap", tilt: 14, className: "w-[70px] sm:w-[90px] left-[46%] top-[3%]" },
  { name: "tote", tilt: -8, className: "w-[110px] right-[30%] top-[7%] hidden sm:block" },
  { name: "star-blue", tilt: -14, className: "w-[30px] right-[8%] top-[3%]" },
  { name: "sweater", tilt: 9, className: "w-[90px] sm:w-[120px] right-[3%] top-[34%]" },
  { name: "star-yellow", tilt: -6, className: "w-[30px] left-[2%] top-[48%] hidden sm:block" },
  { name: "tote", tilt: 10, className: "w-[90px] sm:w-[110px] left-[2%] bottom-[8%]" },
  { name: "cap", tilt: -10, className: "w-[80px] left-[33%] bottom-[3%] hidden sm:block" },
  { name: "star-blue", tilt: 12, className: "w-[32px] left-[52%] bottom-[6%]" },
  { name: "hoodie", tilt: 8, className: "w-[110px] right-[4%] bottom-[4%] hidden sm:block" },
];

function SlidingPiece({ p, progress, still }: { p: Piece; progress: MotionValue<number>; still: boolean }) {
  const dir = p.from === "left" ? -1 : 1;
  const x = useTransform(progress, [0, 1], [still ? 0 : dir * (520 + p.lag), 0]);
  const rotate = useTransform(progress, [0, 1], [still ? p.tilt : p.tilt + dir * 14, p.tilt]);

  if (p.sticker) {
    return (
      <motion.div aria-hidden="true" style={{ x, rotate }} className={`hidden xl:block absolute pointer-events-none ${p.sticker.width} ${p.className}`}>
        <Image
          src={p.src}
          alt=""
          width={p.sticker.w}
          height={p.sticker.h}
          className="w-full h-auto drop-shadow-[0_10px_18px_rgba(23,23,29,0.2)]"
          sizes="220px"
        />
      </motion.div>
    );
  }
  return (
    <motion.div
      aria-hidden="true"
      style={{ x, rotate }}
      className={`hidden xl:block absolute rounded-2xl overflow-hidden shadow-[0_12px_28px_rgba(23,23,29,0.2)] ${p.className}`}
    >
      <Image src={p.src} alt="" fill className="object-cover" sizes="240px" />
    </motion.div>
  );
}

export default function VideoCollage() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion() ?? false;
  // 0 when the section's top enters the viewport, 1 when it's 60% down the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 60%"] });

  return (
    <section className="relative bg-hackclub-cream pb-20 sm:pb-28 lg:pt-8 overflow-hidden">
      {/* Faint merch doodles from the clothesline art, scattered behind everything. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {DOODLES.map((d, i) => (
          <Image
            key={i}
            src={`/images/merch-doodles/${d.name}.webp`}
            alt=""
            width={DOODLE_SIZES[d.name][0]}
            height={DOODLE_SIZES[d.name][1]}
            className={`absolute h-auto opacity-[0.22] ${d.className}`}
            style={{ transform: `rotate(${d.tilt}deg)` }}
            sizes="160px"
          />
        ))}
      </div>
      <div ref={ref} className="relative max-w-6xl mx-auto px-4 sm:px-6 xl:py-40">
        {PIECES.map((p) => (
          <SlidingPiece key={p.src} p={p} progress={scrollYProgress} still={still} />
        ))}
        <div className="relative z-10 max-w-3xl xl:max-w-2xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(23,23,29,0.22)] bg-black">
          <iframe
            src="https://www.youtube.com/embed/YQOjl_NyeZc?start=16&rel=0"
            title="Hack Club: 150k teens changing the world!"
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
