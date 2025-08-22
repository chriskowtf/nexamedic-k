"use client";
import { useRevealOnScroll } from "../_gsap/useRevealOnScroll";
import { useSplitLinesAnimation } from "../_gsap/useSplitLineAnimation";
import { useSplitTitleAnimation } from "../_gsap/useSplitTitleAnimation";
import { useTitleCharsAnimation } from "../_gsap/useTitleCharsAnimation";

export default function ProductHeading({ product }) {
  useTitleCharsAnimation({
    trigger: "#product-detail",
    target: "#product-detail #cat-part h3",
    start: "top 60%",
    duration: 1.8,
    stagger: 0.02,
  });
  useSplitLinesAnimation({
    trigger: "#product-detail",
    descriptionSelector: "#product-detail #title",
    start: "top 40%",
    direction: "left",
    duration: 1.8,
    stagger: 0.05,
    delay: 0.8,
  });
  return (
    <div id="cat-part" className="space-y-10 sm:space-y-20">
      <div className="space-y-2">
        {product?.categories?.length > 0 && (
          <div className="flex items-center gap-2">
            {product?.categories?.map((cat) => {
              return (
                <h3
                  key={cat?.id}
                  className="text-primary text-3xl font-semibold"
                >
                  {cat?.name}
                </h3>
              );
            })}
          </div>
        )}
        {/* {product?.partners?.length > 0 && (
          <div className="flex items-center gap-2">
            {product?.partners?.map((partner) => {
              return (
                <h3
                  key={partner?.id}
                  className="text-primary text-3xl font-semibold capitalize"
                >
                  {partner?.name}
                </h3>
              );
            })}
          </div>
        )} */}
      </div>

      <h1
        id="title"
        className="text-4xl leading-[1.3] font-medium capitalize md:text-[50px]"
      >
        {product?.name}
      </h1>
    </div>
  );
}
