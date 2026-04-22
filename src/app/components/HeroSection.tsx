"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Slide {
  id: number;
  headline1: string;
  headline2: string;
  subtext: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 0,
    headline1: "Lessons and insights",
    headline2: "from 8 years",
    subtext:
      "Where to grow your business as a photographer: site or social media?",
    image: "/Illustration.png",
  },
  {
    id: 1,
    headline1: "Grow your business",
    headline2: "with confidence",
    subtext:
      "The right tools to scale your community and automate your workflow.",
    image: "/hero-illustration-2.png",
  },
  {
    id: 2,
    headline1: "Connect with your",
    headline2: "audience everywhere",
    subtext: "Manage memberships, events, and payments in one place.",
    image: "/hero-illustration-3.png",
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const current = slides[active];
  return (
    <section className="w-full bg-silver pt-[72px]">
      <div className="container  px-4 py-10 md:px-6">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12 py-10 md:py-16 min-h-[480px] ">
          {/* LEFT CONTENT — stacks below image on mobile */}
          <div className="flex flex-col  items-center text-center md:items-start md:text-left gap-5 w-full">
            <h1 className="text-[36px] sm:text-[44px] md:text-[55px] leading-[1.1] font-semibold tracking-tight text-black">
              {current.headline1}{" "}
              <span className="text-primary block sm:inline">
                {current.headline2}
              </span>
            </h1>

            <p className="text-grey text-sm sm:text-base leading-6">
              {current.subtext}
            </p>

            <Link href="/register" className="btn-primary mt-1">
              Register
            </Link>
          </div>

          {/* RIGHT IMAGE — shown on top on mobile */}
          <div className="relative w-full max-w-[280px] sm:max-w-[360px] md:max-w-[420px] h-[200px] sm:h-[260px] md:h-[300px] mx-auto md:mx-0">
            <Image
              src={current.image}
              alt="Hero Illustration"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* DOTS */}
      <div className="flex justify-center items-center gap-3 pb-6">
        {slides.map((slide) => (
          <button
            key={slide.id}
            onClick={() => setActive(slide.id)}
            className={`transition-all duration-300 ${
              active === slide.id
                ? "w-8 h-2 rounded-full bg-primary"
                : "w-2 h-2 rounded-full bg-grey-blue"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
