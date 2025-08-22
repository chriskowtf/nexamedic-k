"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
// import Link from "next/link";
import { useRef } from "react";
import ReactMarkdown from "react-markdown";
import { inter } from "../_lib/font";
import { getImageUrl } from "../_lib/helpers";
import { useRevealOnScroll } from "../_gsap/useRevealOnScroll";
import { useSplitLinesAnimation } from "../_gsap/useSplitLineAnimation";
import { useSplitTitleAnimation } from "../_gsap/useSplitTitleAnimation";
import LinkButton from "./LinkButton";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger, useGSAP);
import { VideoSuper } from "./VideoSuper";

export default function CompanyIntro({ data }) {
  const iconUrl = getImageUrl(data?.cta?.icon);
  const companyIntroRef = useRef(null);
  useSplitTitleAnimation({
    trigger: "#gsap-title",
    titleSelector: "#gsap-title",
    start: "top 80%",
    end: "bottom 20%",
    direction: "left",
    duration: 1.8,
    stagger: 0.05,
  });
  useSplitLinesAnimation({
    trigger: ".company-intro",
    descriptionSelector: "#gsap-description p",
    start: "top 40%",
    duration: 1.8,
    delay: 0.5,
    stagger: 0.05,
  });
  useRevealOnScroll({
    selector: ".video-cta",
    delay: 0.5,
  });
  useGSAP(
    () => {
      if (!companyIntroRef.current) return;
      gsap.from("#line", {
        drawSVG: "0%",
        ease: "none",
        scrollTrigger: {
          trigger: companyIntroRef.current,
          start: "top 80%",
          end: "top 130px",
          scrub: 1,
        },
      });
    },
    { scope: companyIntroRef },
  );
  return (
    <section ref={companyIntroRef} className="company-intro relative">
      <svg
        className="absolute top-0 left-0 -z-1 w-full overflow-visible"
        viewBox="0 0 2770 539"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          id="line"
          d="M-17 106.002C14.5 272.502 2.99997 479.502 300.5 372.002C598 264.502 658 446.501 1185 456.502C1306.63 458.81 1404.87 360.612 1408 239.002C1411.22 114.216 1309.82 11.2487 1185 10.002C1058.95 8.74297 961.5 100.94 961.5 227C961.5 536.499 1455.93 543.595 1580.5 344.5C1809.5 -21.4998 2146.5 613 2342 372.002C2475.65 207.244 2775 529.001 2775 529.001"
          stroke="url(#paint0_linear_403_6)"
          strokeWidth="30"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_403_6"
            x1="928.304"
            y1="-500.498"
            x2="928.304"
            y2="1599.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#97C6AD" />
            <stop offset="1" stopColor="#E6D9A6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="videoScrub xs:space-y-12 mx-auto mt-10 w-[85%] space-y-6 py-20">
        <h2
          className={`${inter.className} xs:text-3xl xs:tracking-tighter text-xl leading-[1.2] font-normal md:text-4xl lg:text-6xl xl:w-[85%]`}
          id="gsap-title"
        >
          {data?.title}
        </h2>
        <div className="relative grid grid-cols-1 gap-10 xl:grid-cols-[1.5fr_1.3fr]">
          <div
            className="xs:text-lg prose w-full max-w-none space-y-4 text-sm leading-[1.5]"
            id="gsap-description"
          >
            <ReactMarkdown>{data?.description}</ReactMarkdown>
          </div>
          <VideoSuper className="videoScrubCanvas"></VideoSuper>
          <div
            id="contact-video"
            className="relative hidden items-end pb-4 xl:flex" style={{ zIndex: '999' }}
          >
            <LinkButton className={"flex items-center gap-2 text-xs"}>
              <span className="relative z-20">{data?.cta?.text}</span>
              <Image
                width={200}
                height={200}
                alt={data?.cta?.text}
                className="size-3 -rotate-45 transition-all duration-300 group-hover:rotate-0"
                src={iconUrl}
              />
            </LinkButton>
          </div>
        </div>
        <div className="rounded-2x h-[900px] w-full sm:h-[900px]"></div>
        <LinkButton className={"flex items-center gap-4 xl:hidden"}>
          <span className="relative z-20">{data?.cta?.text}</span>
          <Image
            width={200}
            height={200}
            alt={data?.cta?.text}
            className="size-4 -rotate-45 transition-all duration-300 group-hover:rotate-0"
            src={iconUrl}
          />
        </LinkButton>
      </div>
    </section>
  );
}
