"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

// Alt text for public/annual-report/slide-01.webp onwards, in order.
const SLIDES = [
  "Sri Sathya Sai Institute of Actuaries Annual Report, released 1 January 2027",
  "Who we are",
  "SSSIA in numbers",
  "18+ engagements in 9 months, April to December 2026",
  "Internships, courses and mentorship for our community",
  "SSSIA Summer Course in Actuarial Data Science 2026",
  "AI Actuarial Internship Program 2026",
  "Upskilling actuarial professionals with four bodies",
  "AI for Actuaries: From Foundations to AI Agents, IFoA workshop series",
  "IFoA workshop design: one hands-on day, then two weeks of mentored case study",
  "IAI 9th Capacity Building Seminar in Health and Care Insurance",
  "IAI 19th Current Issues Seminar in Health and Care Insurance",
  "IAI 21st Current Issues Seminar in Life Assurance",
  "Faculty Development Programme: Agentic AI Foundations for Educators",
  "Faculty Development Programme: 13 institutions and organisations took part",
  "IFoA India Conference agentic AI demonstration workshop: five real-world use cases",
  "SOA webcast: Agentic AI for Actuaries",
  "Feedback highlights: SOA webcast",
  "International presentations in Tokyo and Bangkok",
  "Academic partnership with IIRM, Hyderabad",
  "Awards: recognition from IFoA and CAS",
  "Books for the actuarial profession",
  "Agentic AI for Actuaries released at the IFoA India Conference",
  "Grants, papers, new tools and the Sutra blog",
  "The Actuaries Climate Index: India",
  "The Actuaries Climate Index: UK and Nepal",
  "Partnerships and online reach",
];

const ARROW =
  "static translate-y-0 size-12 rounded-none border-white/20 bg-transparent text-white hover:bg-[#F26A21] hover:text-white hover:border-[#F26A21]";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function ReportSlides() {
  const [api, setApi] = useState<CarouselApi>();
  const heldByFocus = useRef(false);
  const [plugins] = useState(() => [
    AutoScroll({
      speed: 1,
      startDelay: 0,
      stopOnInteraction: false,
      rootNode: (root) => root.parentElement,
      breakpoints: {
        // Not on touch: a tap starts a hover that never ends, so it stayed paused.
        "(hover: hover)": { stopOnMouseEnter: true },
        [REDUCED_MOTION]: { active: false },
      },
    }),
  ]);

  return (
    <section className="bg-[#0A192F] text-white overflow-hidden py-16">
      <Carousel
        aria-label="Annual report slides"
        opts={{ align: "center", loop: true }}
        plugins={plugins}
        setApi={setApi}
        // Keyboard focus holds the banner still as hover does, until both have ended.
        onFocus={(e) => {
          if (!e.target.matches(":focus-visible")) return;
          heldByFocus.current = true;
          api?.plugins().autoScroll?.stop();
        }}
        onBlur={(e) => {
          if (!heldByFocus.current) return;
          heldByFocus.current = false;
          // Still hovered: the plugin resumes on leave. Reduced motion: play() throws.
          if (e.currentTarget.matches(":hover") || matchMedia(REDUCED_MOTION).matches) return;
          api?.plugins().autoScroll?.play();
        }}
        // The plugin resumes on leave right after this runs, so stop it a frame later.
        onMouseLeave={() =>
          requestAnimationFrame(() => {
            if (heldByFocus.current) api?.plugins().autoScroll?.stop();
          })
        }
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 md:mb-12 flex items-end justify-between gap-6">
          <div>
            <span className="text-[#F26A21] text-xs font-bold tracking-widest mb-4 uppercase block">Annual Report</span>
            <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tight">2026 in Review</h2>
          </div>
          {/* The arrows do nothing while it is rolling; reset() resumes once they settle. */}
          <div className="flex gap-3" onClickCapture={() => api?.plugins().autoScroll?.reset()}>
            <CarouselPrevious className={ARROW} />
            <CarouselNext className={ARROW} />
          </div>
        </div>

        <CarouselContent>
          {SLIDES.map((alt, i) => (
            <CarouselItem key={alt} className="basis-[88%] md:basis-[80%] lg:basis-[65%]">
              <Image
                src={`/annual-report/slide-${String(i + 1).padStart(2, "0")}.webp`}
                alt={alt}
                width={2880}
                height={1620}
                quality={95}
                sizes="(min-width: 1024px) 65vw, (min-width: 768px) 80vw, 88vw"
                className="w-full h-auto"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
