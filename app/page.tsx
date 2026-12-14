"use client";

import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Copy,
  MapPin,
  Menu,
  Video,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";

const memorial = {
  name: "Br. Stephen Igweuzor",
  firstName: "Stephen",
  years: "1942 — 2026",
  date: "Friday, 18 December 2026",
  time: "11:00 AM",
  venue: "Kingdom Hall of Jehovah’s Witnesses",
  speaker: "Emmanuel Nwanze",
  chairman: "Joseph Iwunze",
  closing_prayer: "Emmanuel Nwanze",
  address:
    "Plot 4 Watchtower Crescent, opposite Azkol Fuel Station, off Ado/Langbasa Road, Ajah, Lagos",
  meetingId: "967 844 1025",
  passcode: "STEPHEN",
  zoomLink: "https://zoom.us/j/9678441025",
  mapsLink:
    "https://www.google.com/maps/dir/Kingdom+Hall+of+Jehovah+Witness+Ado+Lagos,+GH2M%2B4P5,+Alhaja+Rahmot+Giwa+Cl,+Lambasa,+Lekki+106104,+Lagos/Kingdom+Hall+of+Jehovah+Witness+Ado+Lagos,+GH2M%2B4P5,+Alhaja+Rahmot+Giwa+Cl,+Lambasa,+Lekki+106104,+Lagos/@6.6671692,3.2653286,11.27z/data=!4m13!4m12!1m5!1m1!1s0x103bfa0b394cd669:0x604bc0ea251f3643!2m2!1d3.5843729!2d6.5002389!1m5!1m1!1s0x103bfa0b394cd669:0x604bc0ea251f3643!2m2!1d3.5843729!2d6.5002389?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
};

const navItems = [
  ["Programme", "#programme"],
  ["Gathering", "#gathering"],
  ["Join online", "#zoom"],
  ["His life", "#life"],
] as const;

const lifeMarks = [
  ["20 October 1942", "Born to Igwe Uzor and Mara Ugwu"],
  ["29 May 1965", "Symbolized his dedication by baptism"],
  ["Benue State", "Married Sister Chinyere Salome"],
  ["2015", "Sister Chinyere finished her earthly course"],
  ["8 December 2026", "Fell asleep in death, after 61 years of dedicated service"],
] as const;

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
        className="scale-125 object-cover object-center blur-3xl -translate-x-[7%]"
      />
      <div className="absolute inset-0 bg-[#1a2744]/80 backdrop-blur-2xl" />
      <Image
        src="/memorial-hero.png"
        alt="Portrait of Stephen"
        width={775}
        height={1024}
        priority
        sizes="100vw"
        className="absolute inset-x-0 top-0 z-1 mx-auto mt-6 max-h-[60svh] w-auto max-w-full -translate-x-[7%] scale-[1.08] object-contain md:inset-0 md:m-auto md:max-h-svh"
      />
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
        <div className="flex max-w-3xl flex-col items-center">
          <p className="mb-6 text-xs uppercase tracking-[.32em] text-white/80">
            In loving memory
          </p>
          <h1 className="font-serif text-4xl font-normal leading-[1.05] tracking-tight sm:text-7xl md:text-8xl whitespace-nowrap">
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
            View programme <ArrowRight size={15} />
          </button>
          <p className="mt-16 font-serif text-xl italic text-white/90">
            Jehovah Remembers
          </p>
        </div>
      </div>
    </main>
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
    <header className="border-b border-white/10 px-6 py-5 sm:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <a
          href="#programme"
          className="min-w-0 font-serif text-lg tracking-wide sm:text-xl"
        >
          Br. SNI
          <span className="ml-3 text-sm tracking-[.18em] text-white/55">
            {memorial.years}
          </span>
        </a>
        <nav className="hidden items-center gap-5 lg:gap-8 sm:flex">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[0.68rem] uppercase tracking-[.18em] text-white/70 transition hover:text-white"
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
        <nav className="flex flex-col gap-1 pb-1 pt-4 sm:hidden">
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

function Programme() {
  return (
    <section id="programme" className="px-6 py-14 sm:px-10 md:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <figure className="relative mx-auto aspect-3/4 w-full max-w-xs overflow-hidden border border-white/15 bg-[#1a2744] md:mx-0 md:max-w-none">
          <Image
            src="/memorial-hero.png"
            alt="Portrait of Stephen Nwabueze Igweuzor"
            fill
            sizes="(max-width: 1024px) 80vw, 22rem"
            className="scale-[1.12] object-contain -translate-x-[7%]"
          />
        </figure>
        <div className="lg:pb-4">
          <p className="text-[0.68rem] uppercase tracking-[.28em] text-white/65">
            Memorial programme
          </p>
          <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            {memorial.name}
          </h1>
          <p className="mt-5 text-sm tracking-[.22em] text-white/70">
            {memorial.years}
          </p>
          <p className="mt-8 max-w-xl text-base leading-7 text-white/75">
            Family and friends are invited to a memorial talk in honour of
            Br. Stephen N. Igweuzor. We will remember his life and find comfort in the hope of
            the resurrection promised in God’s Word. (John 5:29)
          </p>
          <dl className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[.18em] text-white/50">
                Arrangements
              </dt>
              <dd className="mt-2 font-serif text-xl">
                Memorial (Funeral) Talk
              </dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[.18em] text-white/50">
                Date
              </dt>
              <dd className="mt-2 font-serif text-xl">{memorial.date}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[.18em] text-white/50">
                Time
              </dt>
              <dd className="mt-2 font-serif text-xl">{memorial.time}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[.18em] text-white/50">
                Speaker
              </dt>
              <dd className="mt-2 font-serif text-xl">{memorial.speaker}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[.18em] text-white/50">
                Chairman
              </dt>
              <dd className="mt-2 font-serif text-xl">{memorial.chairman}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[.18em] text-white/50">
                Closing Prayer
              </dt>
              <dd className="mt-2 font-serif text-xl">{memorial.closing_prayer}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Gathering() {
  const facts: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: CalendarDays, label: "Date", value: memorial.date },
    { icon: Clock3, label: "Time", value: memorial.time },
    { icon: MapPin, label: "Venue", value: memorial.venue },
  ];

  return (
    <section id="gathering" className="px-6 py-6 sm:px-10 md:py-10">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <article className="border border-white/15 p-7 sm:p-10">
          <p className="text-[0.68rem] uppercase tracking-[.24em] text-white/55">
            Those gathering with us
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
            Kingdom Hall, Ajah
          </h2>
          <ul className="mt-8 space-y-5">
            {facts.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-4">
                <Icon size={16} className="mt-1 shrink-0 text-white/55" />
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[.16em] text-white/50">
                    {label}
                  </p>
                  <p className="mt-1 font-serif text-lg leading-6">{value}</p>
                </div>
              </li>
            ))}
            <li className="flex gap-4">
              <MapPin size={16} className="mt-1 shrink-0 text-white/55" />
              <div>
                <p className="text-[0.65rem] uppercase tracking-[.16em] text-white/50">
                  Address
                </p>
                <p className="mt-1 font-serif text-lg leading-7">
                  {memorial.address}
                </p>
              </div>
            </li>
          </ul>
          <a
            href={memorial.mapsLink}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-12 items-center gap-3 border-b border-white/50 pb-2 text-xs uppercase tracking-[.16em] transition hover:text-white/75"
          >
            Get directions <ArrowRight size={15} />
          </a>
        </article>
        <blockquote className="flex flex-col justify-between border border-white/15 p-7 sm:p-10">
          <p className="font-serif text-2xl leading-snug text-white/90 italic sm:text-3xl">
            Though we deeply miss Br. Stephen Nwabueze Igweuzor, we find comfort in Jehovah’s promise
            of a resurrection. (Isa 22:19)
          </p>
          <p className="mt-10 text-[0.68rem] uppercase tracking-[.22em] text-white/50">
            A hope that lives on
          </p>
        </blockquote>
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
    <section id="zoom" className="px-6 py-14 sm:px-10 md:pb-10 md:pt-10">
      <div className="mx-auto max-w-6xl border-t border-white/15 pt-12 md:pt-16">
        <div className="grid gap-10 md:grid-cols-[1fr_1.15fr] md:items-start">
          <div>
            <p className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[.24em] text-white/55">
              <Video size={14} /> Those joining from afar
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
              The same talk, wherever you are
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-white/70">
              If you cannot be with us in Lagos, you are welcome to join the
              memorial talk by Zoom at the same time.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["Meeting ID", memorial.meetingId],
                ["Passcode", memorial.passcode],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="border border-white/15 px-5 py-6">
                <p className="text-[0.65rem] uppercase tracking-[.18em] text-white/50">
                  {label}
                </p>
                <p className="mt-3 break-all font-mono text-lg tracking-[.1em]">
                  {value}
                </p>
                <button
                  onClick={() => copy(value, label)}
                  className="mt-5 inline-flex min-h-10 items-center gap-2 text-xs uppercase tracking-[.16em] text-white/80 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  aria-label={`Copy Zoom ${label.toLowerCase()}`}
                >
                  <Copy size={13} />
                  {copied === label ? "Copied" : "Copy"}
                </button>
              </div>
            ))}
            <a
              href={memorial.zoomLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 border border-white/40 px-6 text-xs uppercase tracking-[.18em] transition hover:bg-white/10 sm:col-span-2"
            >
              Open Zoom meeting <ArrowRight size={15} />
            </a>
            {copied === "Copy unavailable" && (
              <p role="status" className="text-sm text-white/70 sm:col-span-2">
                Clipboard access is unavailable in this browser.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Biography() {
  return (
    <section id="life" className="px-6 py-14 sm:px-10 md:pb-24 md:pt-6">
      <div className="mx-auto max-w-6xl border-t border-white/15 pt-12 md:pt-16">
        <p className="text-[0.68rem] uppercase tracking-[.28em] text-white/55">
          A life of service
        </p>
        <h2 className="mt-4 max-w-3xl font-serif text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl">
          The life and times of
          <span className="mt-2 block">Br. Stephen Nwabueze Igweuzor</span>
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-14">
          <aside>
            <p className="text-[0.65rem] uppercase tracking-[.2em] text-white/45">
              Along the way
            </p>
            <ol className="mt-6 space-y-6 border-l border-white/15 pl-5">
              {lifeMarks.map(([when, what]) => (
                <li key={when}>
                  <p className="font-serif text-lg leading-6">{when}</p>
                  <p className="mt-1 text-sm leading-6 text-white/60">{what}</p>
                </li>
              ))}
            </ol>
          </aside>

          <div className="max-w-3xl space-y-6 text-base leading-8 text-white/75">
            <p>
              Born on 20 October 1942 to Igwe Uzor and his wife Maraugwu Okoro.
            </p>
            <p>
              He later lived with his uncle Thompson Uzodinma, a well-known businessman
              and contractor with a flourishing building-materials business in
              Nsukka and parts of Benue State (Otukpo and Gboko). It was during
              this time that he came in contact with the truth. Brothers were
              studying the Bible with his uncle while he peeped when not busy in
              the shop. Trust our pioneers: they noted his interest and the
              critical questions he was asking, and immediately began a personal
              study with him. While his uncle’s interest in the study was
              waning, Daddy’s interest in the Bible grew even stronger. Before
              long he started attending meetings when and where possible, made
              progress as he settled in as a man of his own, and finally
              symbolized his dedication through baptism on 29 May 1965 — some
              61 years ago. Thus began a life of service to Jehovah spanning six
              decades, up until his death on Tuesday, 8 December 2026.
            </p>
            <p>
              Brother Uzor, as he was fondly called in Benue State where he
              served a better part of his life, got married to his dear wife
              Sister Chinyere Salome, who served Jehovah alongside him until her
              death in 2015. Jehovah blessed the union with four children: Linda
              Uzowei, Jahswill Stephen, Samuel Stephen and Eunice Stephen. They
              worked hard to bring them up in the way of Jehovah. They never
              missed an assembly, convention or Memorial for any reason. For
              him, spirituality came first before all else.
            </p>
            <p>
              During his time, Daddy enjoyed so many privileges in his local
              congregation, in the circuit and district. He at one time served
              as a regular pioneer; he served as a congregation elder, Presiding
              Overseer (as it was known then), city overseer, convention
              chairman, and drama overseer (director) for at least three decades
              when stage drama at conventions was in force. In view of his vast
              experience, a keen sense of justice, and his courage in the face
              of doubt, he served on very many committees even at the circuit
              level.
            </p>
            <p>
              He was widely known for being a stickler for principle. He was the
              man to go to when the truth was in doubt — and this reached even
              beyond the Christian congregation into his business environment.
              He was also very kind and known for showing fellow feeling. The
              concerns of publishers were his concerns; he would help convey as
              many publishers as he could to assemblies and conventions. He was
              very selfless and self-sacrificing. Brother Stephen Igweuzor was
              loved by all who knew him.
            </p>
            <blockquote className="border-l border-white/30 py-1 pl-5 font-serif text-2xl leading-snug text-white italic sm:text-[1.7rem]">
              “We have lost a library.”
              <cite className="mt-3 block text-sm not-italic tracking-[.12em] text-white/50 uppercase">
                A brother who knew him well, at his death
              </cite>
            </blockquote>
            <p>
              In the ministry, he toiled for Jehovah, and Jehovah used him to
              help many come to a knowledge of the truth. Among them was Brother
              Ndubuisi Eziagwu, who eventually became his in-law. He studied the
              Bible with Brother Sylvanus Ogezi in 1974/1975. Many of those he
              taught the truth and influenced positively eventually served on
              the same body of elders with him for years. Many have served, and
              are serving, as circuit overseers, special full-time servants, and
              in other privileges.
            </p>
            <p>
              On the platform, he was an energetic, bold and fearless speaker
              whose voice towered like Rutherford. No one found sleep when he
              mounts the platform. At various funerals, when fetish customs and
              cultures contradicted Bible teaching, Brother Uzor would speak and
              rattle the audience to submission and quiet. Yes, he was such a
              speaker.
            </p>
            <p>
              It is these many years of selfless service to Jehovah that will
              keep us going, having strong confidence that he served Jehovah
              well and left us a legacy. We trust that Jehovah will do what is
              good in connection with this servant of his.
            </p>
            <p className="font-serif text-xl leading-8 text-white/90 italic sm:text-2xl">
              We feel that he fits into the likes of Daniel of Bible times, who
              was told: “But as for you, go on to the end. You will rest, but
              you will stand up for your lot at the end of the days.”{" "}
              <span className="not-italic text-base tracking-wide text-white/55">
                (Daniel 12:13)
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  if (!entered) return <Entry onEnter={() => setEntered(true)} />;
  return (
    <div className="min-h-svh bg-[#1a2744] text-white">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Programme />
        <Gathering />
        <ZoomSection />
        {/* <Biography /> */}
      </main>
      <footer className="px-6 pb-10 pt-4 text-center sm:px-10">
        <p className="font-serif text-lg">
          Remembering {memorial.name}
          <span className="text-white/50"> · {memorial.years}</span>
        </p>
        <a
          href="#programme"
          className="mt-3 inline-block text-[0.65rem] uppercase tracking-[.18em] text-white/55"
        >
          Back to programme
        </a>
      </footer>
    </div>
  );
}
