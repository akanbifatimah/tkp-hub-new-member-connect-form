import Image from "next/image";
import { Footer } from "@/components/Footer";
import { MembersConnectForm } from "@/components/form/MembersConnectForm";
import { CHURCH, LOGO } from "@/lib/form-config";
import { jsonLd } from "@/lib/site";

const PROMISES = [
  { title: "A cell group near you", text: "Your zip code helps us connect you with a house fellowship close to home." },
  { title: "Someone to pray with", text: "Share a prayer request and our prayer team will stand with you." },
  { title: "Take a break anytime", text: "Save your progress and come back within 30 days to finish." },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\u003c") }}
      />
      <a
        href="#connect"
        className="sr-only z-50 rounded-full bg-gold-400 px-4 py-2 font-bold text-maroon-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to the form
      </a>

      <main className="bg-sanctuary min-h-svh">
        <header className="mx-auto flex w-full max-w-3xl items-center px-4 pt-6 sm:px-6 sm:pt-8">
          <a href={CHURCH.website} aria-label={`${CHURCH.name} home`}>
            <Image src={LOGO.src} alt={`${CHURCH.parent}, ${CHURCH.name}`} width={LOGO.width} height={LOGO.height} priority className="h-11 w-auto sm:h-14" />
          </a>
        </header>

        <section id="connect" aria-labelledby="connect-title" className="pb-24">
          <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-10">
            <div className="mb-8 text-center text-cream-100">
              <p className="text-[12px] font-extrabold tracking-[0.28em] text-gold-400 uppercase">New Member Information</p>
              <h1 id="connect-title" className="mt-3 font-display text-[34px] leading-tight font-semibold sm:text-[46px]">
                Let&apos;s get to know you
              </h1>
              <p className="mx-auto mt-3 max-w-lg text-[16px] leading-relaxed text-cream-100/70">
                We are glad you joined us today. Fields marked * are required.
              </p>
            </div>

            <MembersConnectForm />

            <ul className="mt-12 grid gap-4 sm:grid-cols-3">
              {PROMISES.map((p, i) => (
                <li key={p.title} className="h-full rounded-3xl bg-white/4 p-5 ring-1 ring-white/10">
                  <span aria-hidden className="mb-3 grid size-9 place-items-center rounded-xl bg-gold-500/15 font-display text-gold-300">
                    {i + 1}
                  </span>
                  <h2 className="font-bold text-cream-100">{p.title}</h2>
                  <p className="mt-1 text-[14px] leading-relaxed text-cream-100/60">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
