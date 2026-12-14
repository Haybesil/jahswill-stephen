"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Heart,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";

const memorial = {
  name: "Stephen Nwabueze Igweuzor",
  years: "1942 — 2026",
  date: "Friday, 18 December 2026",
  time: "11:00 AM",
  venue: "Kingdom Hall of Jehovah’s Witnesses",
  address:
    "Plot 4 Watchtower Crescent, opposite Azkol Fuel Station, off Ado/Langbasa Road, Ajah, Lagos",
  meetingId: "967 844 1025",
  passcode: "STEPHEN",
  zoomLink: "https://zoom.us/j/9678441025",
};

const navItems = [
  ["Memorial details", "#details"],
  ["Zoom", "#zoom"],
];

function Entry({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#1a2744] px-6 py-16 text-center text-white">
      <Image
        src="/memorial-hero.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="scale-125 object-cover object-center blur-3xl"
      />
      <div className="absolute inset-0 bg-[#1a2744]/80 backdrop-blur-2xl" />
      <Image
        src="/memorial-hero.png"
        alt="Portrait of Stephen"
        width={775}
        height={1024}
        priority
        sizes="100vw"
        className="absolute inset-0 z-[1] m-auto max-h-svh w-auto max-w-full object-contain"
      />
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
        <div className="flex max-w-3xl flex-col items-center">
          <p className="mb-6 text-xs uppercase tracking-[.32em] text-white/80">
            In loving memory
          </p>
          <h1 className="font-serif text-3xl font-normal leading-[1.05] tracking-tight sm:text-7xl md:text-8xl">
            {memorial.name}
          </h1>
          <p className="mt-6 text-sm tracking-[.25em] text-white/85">
            {memorial.years}
          </p>
          <span aria-hidden="true" className="my-9 h-px w-20 bg-white/70" />
          <p className="text-sm tracking-[.18em] text-white/85">
            Memorial (Funeral) Talk · Lagos, Nigeria
          </p>
          <button
            onClick={onEnter}
            className="mt-12 inline-flex items-center gap-3 border-b border-white/80 pb-3 text-xs uppercase tracking-[.2em] transition hover:text-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View invitation <ArrowRight size={15} />
          </button>
          <p className="mt-16 font-serif text-xl italic text-white/90">
            Remembered with love, cherished always
          </p>
        </div>
      </div>
    </main>
  );
}

function Invitation() {
  return (
    <section
      className="grid min-h-0 items-center gap-16 px-[8vw] py-[24vw] md:min-h-[85vh] md:grid-cols-2 md:gap-[8vw] md:px-[10vw] md:py-[12vw]"
      id="invitation"
    >
      <div>
        <p className="mb-6 text-[0.68rem] uppercase tracking-[0.28em] text-muted-foreground">
          A special invitation
        </p>
        <h2 className="font-serif text-[clamp(3.3rem,7vw,6.8rem)] leading-[0.86] font-normal tracking-[-0.04em]">
          <span className="whitespace-nowrap">DEAR FAMILY</span>
          <br />
          &
          <br />
          <i className="font-normal text-accent">FRIENDS.</i>
        </h2>
      </div>

      <div className="max-w-[470px]">
        <p className="font-serif text-[clamp(2rem,3vw,3.2rem)] leading-[1.05]">
          A life remembered, a hope that lives on.
        </p>

        <p className="text-[0.9rem] leading-[1.7] text-muted-foreground">
          We warmly invite you to join us for a special memorial talk in loving
          memory of our dear one. Together, we will reflect on their life and
          find comfort in the beautiful promises found in God's Word, the Bible.
        </p>

        <div className="my-10 flex items-center gap-4 text-accent">
          — <Heart size={16} /> —
        </div>

        <p className="font-serif text-2xl text-muted-foreground italic">
          Your presence will be deeply appreciated.
        </p>
      </div>
    </section>
  );
}

function ZoomSection() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied("Copy unavailable");
    }
  };

  return (
    <section
      id="zoom"
      className="bg-[#1a2744] px-6 py-20 text-center text-white sm:px-10 md:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-5 text-xs uppercase tracking-[.28em] text-white/70">
          For those joining remotely
        </p>
        <h2 className="font-serif text-5xl font-normal leading-[.95] tracking-tight sm:text-6xl">
          Join us <i className="text-[#d7b2b3]">online</i>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/75">
          We warmly welcome you to join the memorial talk online and remember
          Stephen with us.
        </p>
        <div className="mx-auto mt-10 max-w-xl border border-white/20 bg-[#1a2744] px-5 py-8 sm:px-10 sm:py-10">
          <p className="text-sm text-white/75">Memorial (Funeral) Talk</p>
          <p className="mt-2 text-sm tracking-wide text-white/80">
            {memorial.date} · {memorial.time}
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[
              ["Meeting ID", memorial.meetingId],
              ["Passcode", memorial.passcode],
            ].map(([label, value]) => (
              <div key={label} className="border border-white/20 px-4 py-5">
                <p className="mb-3 text-[.68rem] uppercase tracking-[.2em] text-white/65">
                  {label}
                </p>
                <p className="mb-4 break-all font-mono text-lg tracking-[.12em] text-white">
                  {value}
                </p>
                <button
                  onClick={() => copy(value, label)}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/40 px-5 text-xs uppercase tracking-[.16em] text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-label={`Copy Zoom ${label.toLowerCase()}`}
                >
                  <Copy size={13} />
                  {copied === label ? "Copied" : "Copy"}
                </button>
              </div>
            ))}
          </div>
          <a
            href={memorial.zoomLink}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 border border-white/50 px-7 text-xs uppercase tracking-[.18em] text-white transition hover:bg-white/10"
          >
            Open Zoom meeting <ArrowRight size={15} />
          </a>
          {copied === "Copy unavailable" && (
            <p role="status" className="mt-4 text-sm text-white/70">
              Clipboard access is unavailable in this browser.
            </p>
          )}
        </div>
        <p className="mt-7 font-serif text-lg italic text-white/75">
          We are grateful to have you with us, wherever you may be.
        </p>
      </div>
    </section>
  );
}

function MemorialDetails() {
  return (
    <section
      id="details"
      className="bg-[#1a2744] px-6 py-20 text-white sm:px-10 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs uppercase tracking-[.28em] text-white/70">
            Memorial service
          </p>
          <h2 className="font-serif text-5xl font-normal leading-[.95] tracking-tight sm:text-6xl">
            A life remembered
            <br />
            <i className="text-[#d7b2b3]">with love.</i>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/75">
            Family and friends are warmly invited to gather for a memorial talk
            in honour of Stephen.
          </p>
        </div>
        <div className="mt-10 divide-y divide-white/20 border-y border-white/20">
          {[
            [CalendarDays, "Date", memorial.date],
            [Clock3, "Time", memorial.time],
            [Heart, "Service", "Memorial (Funeral) Talk"],
            [MapPin, "Venue", memorial.venue],
            [MapPin, "Address", memorial.address],
          ].map(([Icon, label, value]) => (
            <div
              key={label}
              className="grid gap-2 py-5 sm:grid-cols-[170px_1fr] sm:items-start sm:gap-6"
            >
              <span className="flex items-center gap-3 text-xs uppercase tracking-[.18em] text-white/70">
                <Icon size={15} />
                {label}
              </span>
              <strong className="font-serif text-xl font-normal leading-7 text-white">
                {value}
              </strong>
            </div>
          ))}
        </div>
        <a
          href="https://www.google.com/maps/dir/Kingdom+Hall+of+Jehovah+Witness+Ado+Lagos,+GH2M%2B4P5,+Alhaja+Rahmot+Giwa+Cl,+Lambasa,+Lekki+106104,+Lagos/Kingdom+Hall+of+Jehovah+Witness+Ado+Lagos,+GH2M%2B4P5,+Alhaja+Rahmot+Giwa+Cl,+Lambasa,+Lekki+106104,+Lagos/@6.6671692,3.2653286,11.27z/data=!4m13!4m12!1m5!1m1!1s0x103bfa0b394cd669:0x604bc0ea251f3643!2m2!1d3.5843729!2d6.5002389!1m5!1m1!1s0x103bfa0b394cd669:0x604bc0ea251f3643!2m2!1d3.5843729!2d6.5002389?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/50 px-6 text-xs uppercase tracking-[.16em] text-white transition hover:bg-white/10"
        >
          Get directions <ArrowRight size={15} />
        </a>
      </div>
    </section>
  );
}

function Header({
  menuOpen,
  setMenuOpen,
}: {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/15 bg-[#1a2744] px-6 py-4 text-white sm:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <a
          href="#top"
          className="font-serif text-2xl tracking-wide"
          aria-label="Stephen memorial invitation"
        >
          S<span className="mx-1 text-[#d7b2b3]">&</span>M
        </a>
        <nav className="hidden items-center gap-8 sm:flex">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-xs uppercase tracking-[.14em] text-white/75 transition hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className="inline-flex min-h-11 min-w-11 items-center justify-center sm:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="flex flex-col gap-4 pb-2 pt-5 sm:hidden">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-sm uppercase tracking-[.14em]"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default function Page() {
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  if (!entered) return <Entry onEnter={() => setEntered(true)} />;
  return (
    <div id="top" className="min-h-svh bg-[#1a2744] text-white">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        {/* <section
          id="top"
          className="relative flex min-h-[72svh] items-center justify-center overflow-hidden bg-[#302326] px-6 py-24 text-center text-[#fbf8f3] sm:min-h-[82svh]"
        >
          <Image
            src="/memorial-hero.png"
            alt="White flowers and a candle for Stephen’s memorial"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#241b1d]/40 via-[#241b1d]/55 to-[#241b1d]/80" />
          <div className="relative z-10 max-w-3xl">
            <p className="mb-6 text-xs uppercase tracking-[.32em] text-[#f0ddd3]">
              In loving memory
            </p>
            <h1 className="font-serif text-7xl font-normal leading-[1.05] tracking-tight sm:text-8xl md:text-9xl">
              Stephen
            </h1>
            <p className="mt-7 text-sm tracking-[.24em] text-[#f0ddd3]">
              1986 — 2026
            </p>
            <span className="mx-auto my-8 block h-px w-20 bg-[#c09b91]" />
            <p className="text-xs uppercase tracking-[.2em] text-white/90">
              Memorial (Funeral) Talk
            </p>
            <p className="mt-3 text-sm tracking-[.12em] text-white/85">
              Friday, 18 December · 11:00 AM · Lagos, Nigeria
            </p>
            <a
              href="#details"
              className="mt-9 inline-flex items-center gap-3 border-b border-white/70 pb-2 text-xs uppercase tracking-[.18em]"
            >
              View memorial details <ArrowDown size={14} />
            </a>
          </div>
        </section> */}
        <Invitation />
        <section className="bg-[#1a2744] px-6 py-16 text-center sm:px-10 md:py-20">
          <p className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed text-white/80 sm:text-3xl">
            Though we deeply miss Stephen, we find comfort in the hope found in
            God's Word. We warmly invite you to join us as we remember his life
            and reflect on Jehovah's promise of a resurrection.
          </p>
          <p className="mt-5 text-xs uppercase tracking-[.22em] text-white/70">
            Forever in our hearts
          </p>
        </section>
        {/* <Invitation /> */}
        <MemorialDetails />
        <ZoomSection />
      </main>
      <footer className="flex flex-col items-center gap-3 bg-[#1a2744] px-6 py-10 text-center text-white">
        <Heart size={17} className="text-[#d7b2b3]" />
        <p className="mb-0 font-serif text-xl">Remembering {memorial.name}</p>
        <a
          href="#top"
          className="mt-2 text-xs uppercase tracking-[.16em] text-white/75"
        >
          Back to top
        </a>
      </footer>
    </div>
  );
}
