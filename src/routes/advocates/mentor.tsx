import { createFileRoute, notFound } from "@tanstack/react-router";
import { BadgeCheck, CalendarDays, Landmark, MapPin } from "lucide-react";
import { mentor, seo } from "@/lib/site";
import { CTASection, GoldButton } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/advocates/mentor")({
  loader: () => {
    if (!mentor) throw notFound();
    return mentor;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo(`Our Mentor — ${loaderData.name} — Justice Law Bridge`, loaderData.shortBio)
      : seo(
          "Our Mentor — Justice Law Bridge",
          "Meet the mentor of Justice Law Bridge Legal Services.",
        ),
  component: MentorPage,
});

const ENROLMENT_YEAR = 1999;

const experienceHighlights = [
  {
    icon: CalendarDays,
    title: "Practising Since 1999",
    text: "Enrolled as an advocate on 3 October 1999, with over 27 years of continuous legal practice.",
  },
  {
    icon: Landmark,
    title: "District & Sessions Court",
    text: "Represents clients before the District and Sessions Court and subordinate courts of Sawai Madhopur.",
  },
  {
    icon: BadgeCheck,
    title: "Revenue Courts",
    text: "Appears before the District Collector’s Court and other revenue courts in land and revenue matters.",
  },
  {
    icon: MapPin,
    title: "Sawai Madhopur, Rajasthan",
    text: "Office at the District Court Complex, Sawai Madhopur, Rajasthan.",
  },
];

function MentorPage() {
  const m = Route.useLoaderData();
  const years = new Date().getFullYear() - ENROLMENT_YEAR;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0 bg-hero" />
        <div className="container-x relative py-16 sm:py-24 md:py-28">
          <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
            <Reveal>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden border border-gold/40 bg-navy-2 md:max-w-none">
                {m.image ? (
                  <img
                    src={m.image}
                    alt={`${m.name}, ${m.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    <span className="font-serif text-6xl text-gold">{m.initials}</span>
                  </div>
                )}
              </div>
            </Reveal>
            <div>
              <p className="eyebrow animate-rise">Our Mentor</p>
              <h1
                className="animate-rise mt-5 text-[2.5rem] leading-[1.05] text-navy-foreground sm:text-5xl md:text-6xl"
                style={{ animationDelay: "120ms" }}
              >
                {m.name}
              </h1>
              <p
                className="animate-rise mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold"
                style={{ animationDelay: "180ms" }}
              >
                {m.role}
              </p>
              <span className="gold-rule animate-line mt-6 w-24 md:mt-8" />
              <p
                className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-navy-muted sm:text-lg md:mt-8"
                style={{ animationDelay: "240ms" }}
              >
                {m.shortBio}
              </p>
              <dl
                className="animate-rise mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-gold/20 pt-8"
                style={{ animationDelay: "300ms" }}
              >
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-navy-muted">
                    Years of Practice
                  </dt>
                  <dd className="mt-2 font-serif text-4xl text-gold">{years}+</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-navy-muted">Enrolled</dt>
                  <dd className="mt-2 font-serif text-4xl text-gold">{ENROLMENT_YEAR}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl">
            <p className="eyebrow">About</p>
            <h2 className="mt-4 text-4xl leading-[1.05] text-navy md:text-5xl">Biography</h2>
            <span className="gold-rule mt-6" />
            <p className="mt-8 text-base leading-relaxed text-muted-foreground md:text-lg">
              {m.biography}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Work experience */}
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Career</p>
            <h2 className="mt-4 text-4xl leading-[1.05] text-navy md:text-5xl">Work Experience</h2>
            <span className="gold-rule mx-auto mt-6" />
            {m.experience && (
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                {m.experience}
              </p>
            )}
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-6 md:mt-14">
            {experienceHighlights.map((h, i) => (
              <Reveal
                key={h.title}
                delay={i * 100}
                className="flex gap-5 border border-border bg-card p-6 shadow-elegant sm:p-8"
              >
                <h.icon className="h-7 w-7 shrink-0 text-gold" />
                <div>
                  <h3 className="text-xl leading-tight text-navy sm:text-2xl">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Practice areas & qualifications */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[3fr_2fr]">
            {m.practiceAreas && (
              <Reveal>
                <p className="eyebrow">Expertise</p>
                <h2 className="mt-4 text-3xl leading-tight text-navy md:text-4xl">
                  Areas of Practice
                </h2>
                <span className="gold-rule mt-5" />
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {m.practiceAreas.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-muted-foreground">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {m.qualifications && (
              <Reveal delay={120}>
                <p className="eyebrow">Education</p>
                <h2 className="mt-4 text-3xl leading-tight text-navy md:text-4xl">
                  Qualifications
                </h2>
                <span className="gold-rule mt-5" />
                <ul className="mt-8 space-y-3">
                  {m.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-3 text-muted-foreground">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-gold" />
                      {q}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
          <div className="mt-16 text-center">
            <GoldButton to="/advocates" variant="dark">
              Meet Our Advocates
            </GoldButton>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
