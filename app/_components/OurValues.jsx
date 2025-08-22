"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import {
  useSplitTextAnimation,
  useSplitTitleAnimation,
} from "../_gsap/useSplitTitleAnimation";
import VideoScrub from "./VideoScrub";

export default function OurValues({ data }) {
  useSplitTitleAnimation({
    trigger: "#our-value",
    titleSelector: "#our-value #gsap-title",
    start: "top 40%",
    direction: "left",
    duration: 1.8,
    stagger: 0.05,
  });

  return (
    <section className="relative space-y-8 py-20" id="our-value">
      <div className="mx-auto w-[85%]">
        <h2 className="xs:text-6xl text-3xl" id="gsap-title">
          {data?.title}
        </h2>
      </div>

      <VideoScrub />
    </section>
  );
}
