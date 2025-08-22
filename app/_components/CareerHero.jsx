"use client";
import Image from "next/image";
import React from "react";
import Markdown from "react-markdown";
import { getImageUrl } from "../_lib/helpers";
import { useSplitTitleAnimation } from "../_gsap/useSplitTitleAnimation";
import { useSplitLinesAnimation } from "../_gsap/useSplitLineAnimation";
import { useRevealOnScroll } from "../_gsap/useRevealOnScroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function CareerHero({ data }) {
  const isImage = data?.image;
  const imageUrl = getImageUrl(isImage);
  useSplitTitleAnimation({
    trigger: "#career-hero",
    titleSelector: "#career-hero h1",
    start: "top 40%",
    direction: "left",
    duration: 4,
    stagger: 0.05,
  });
  useRevealOnScroll({
    selector: "#career-para",
    duration: 2,
    yPercent: 200,
  });
  useGSAP(() => {
    gsap.to("#career-img", {
      clipPath: "circle(100% at 50% 50%)",
      duration: 1.8,
      ease: "circ.inOut",
    });
  }, []);
  return (
    <div id="career-hero">
      <Image
        src={imageUrl}
        width={1000}
        height={1000}
        alt="news"
        id="career-img"
        style={{
          clipPath: "circle(0% at 50% 50%)",
        }}
        className="absolute -inset-y-[05%] -right-[50%] max-w-[120%] bg-contain sm:-inset-y-[15%] sm:-right-[20%] sm:max-w-[85%] md:-inset-y-[20%] lg:-inset-y-[35%] lg:max-w-[80%]"
      />
      <section className="relative z-20 mx-auto my-20 w-[85%] space-y-4">
        <h1 className="text-[24px] md:text-[52px]">{data?.title}</h1>
        <div className="xs:text-base text-sm" id="career-para">
          <Markdown>{data?.description}</Markdown>
        </div>
      </section>
    </div>
  );
}
