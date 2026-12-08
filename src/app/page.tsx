import React from "react";
import Image from "next/image";
import HeroSplit from "./components/HeroSplit";
import HCFooter from "./components/HCFooter";
import WaveDivider from "./components/WaveDivider";
import VideoCollage from "./components/VideoCollage";

/** Parent-facing storefront homepage: hero → red band → FAQ. */

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Where does my money go?",
    a: (
      <>
        Straight to teenagers at Hack Club. That looks like a laptop for a
        kid who needs one, travel to a first hackathon, or a gap year spent
        building something real. At checkout you can tell us what
        matters most to you, and we&apos;ll put every dollar where it helps
        teens most. You&apos;re not buying a mug; you&apos;re backing a kid who
        makes.
      </>
    ),
  },
  {
    q: "Why does a mug cost $100?",
    a: (
      <>
        It doesn&apos;t. The mug is free. The $100 is a donation to Hack Club,
        and the mug is how we say thank you. That&apos;s why a donation here
        does something an $18 mug never could: it puts real money behind a
        teenager&apos;s next project.
      </>
    ),
  },
  {
    q: "What is Hack Club?",
    a: (
      <>
        Hack Club is a global nonprofit network of high schoolers who code,
        build, and ship real projects together at hackathons, in clubs, and
        online. It&apos;s where curious teenagers go to become makers.
      </>
    ),
  },
  {
    q: "Is my donation tax-deductible?",
    a: (
      <>
        Yes. Hack Club is a registered 501(c)(3) nonprofit (EIN 81-2908499),
        and the portion of your donation above the fair market value of your
        thank-you gift is tax-deductible. Your emailed receipt doubles as the
        IRS acknowledgment, with the exact numbers on it. Many employers also
        match charitable donations, so it&apos;s worth a quick search of your
        company&apos;s matching portal.
      </>
    ),
  },
  {
    q: "What will I receive?",
    a: (
      <>
        Real merch as our thanks: apparel and goods designed for the people who
        love a Hack Clubber, all the way up to the Hack Club vest. Everything
        ships to your door with a confirmation email and tracking when
        it&apos;s on the way.
      </>
    ),
  },
];

// Red-band causes, shown side by side. `photo: null` shows a placeholder.
const LIFE_CHANGES: { title: string; body: string; photo: string | null; photoAlt: string }[] = [
  {
    title: "Prizes and grants",
    body: "Rewards and small grants that help teens finish what they start and ship it.",
    photo: "/images/prizes.webp",
    photoAlt: "Four Hack Club teens holding up a circuit board they built at Fallout",
  },
  {
    title: "Travel stipends",
    body: "Help getting to hackathons and events, so distance isn't what keeps a teen from their community.",
    photo: "/images/hackathon.webp",
    photoAlt: "Large group of Hack Club teens posing outside at a hackathon",
  },
  {
    title: "Teen gap year engineers",
    body: "Backing teens who take a year to build full-time, so money isn't the reason they stop.",
    photo: "/images/gap-year.webp",
    photoAlt: "Group of Hack Club teens on a pier by a lake",
  },
];

const MainPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* ── HERO ── */}
      <HeroSplit />

      {/* ── VIDEO + EVENT PHOTOS ── */}
      <VideoCollage />

      {/* ── CHANGE THE LIFE OF A TEENAGER ── */}
      <section className="relative bg-[#c41e3a] text-white pt-20 sm:pt-28 pb-24 sm:pb-32 overflow-hidden">
        <WaveDivider color="#fbf7f0" position="top" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-center leading-[1.02] mb-14 sm:mb-20 text-[clamp(40px,5.5vw,72px)] lg:whitespace-nowrap">
            Change the life of a teenager
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 max-w-md md:max-w-none mx-auto">
            {LIFE_CHANGES.map((c) => (
              <div key={c.title}>
                <div
                  className={`relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-5 ${c.photo ? "shadow-[0_12px_28px_rgba(0,0,0,0.25)]" : "bg-white/10 border-2 border-dashed border-white/35 grid place-items-center"}`}
                >
                  {c.photo ? (
                    <Image src={c.photo} alt={c.photoAlt} fill className="object-cover" sizes="(max-width: 768px) 448px, 320px" />
                  ) : (
                    <span className="text-[11px] font-black uppercase tracking-[0.12em] text-white/70">Photo</span>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2">{c.title}</h3>
                <p className="text-white/85 text-base sm:text-lg leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
        <WaveDivider color="#f9fafc" />
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="bg-hackclub-smoke pt-16 sm:pt-20 pb-24 scroll-mt-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-sans font-black text-hackclub-dark text-center leading-[1.05]"
              style={{ fontSize: "clamp(32px, 5.5vw, 52px)", letterSpacing: "-0.02em" }}>
            Questions parents ask
          </h2>
          <p className="text-lg text-hackclub-slate text-center mt-4 mb-12 max-w-xl mx-auto">
            The honest answers, up front. Still unsure? We&apos;re a real team and
            we read every email.
          </p>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group bg-white rounded-2xl border border-black/[0.06] shadow-hc-card overflow-hidden transition-shadow duration-150 hover:shadow-hc-elevated"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 sm:px-7 py-5 font-bold text-lg text-hackclub-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hackclub-red/40 rounded-2xl">
                  <span className="transition-colors group-hover:text-hackclub-red">{item.q}</span>
                  <span aria-hidden="true" className="flex-none grid place-items-center w-7 h-7 rounded-full bg-hackclub-red/10 text-hackclub-red text-xl leading-none transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-6 sm:px-7 pb-6 -mt-1 text-hackclub-slate text-lg leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
          <p className="text-center text-hackclub-slate mt-10">
            Still have a question?{" "}
            <a href="mailto:shop@hackclub.com" className="font-bold text-hackclub-red hover:text-hackclub-orange underline decoration-2 underline-offset-2 transition-colors">
              shop@hackclub.com
            </a>
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <HCFooter />
    </div>
  );
};

export default MainPage;
