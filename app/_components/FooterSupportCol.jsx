"use client";

import Link from "next/link";
import { useNav } from "../_context/NavProvider";
import LineSkeleton from "./LineSkeleton";
import { motion } from "framer-motion";

export default function FooterSupportCol() {
  const { footerData } = useNav();
  const isSupport = footerData?.footer?.support;
  if (!isSupport) return <LineSkeleton length={3} width="80" />;
  return (
    <div className="">
      <h2 className="mb-2 font-light capitalize">
        {isSupport && isSupport?.title}
      </h2>
      <ul className="flex flex-col items-start capitalize">
        {isSupport &&
          isSupport?.link?.map((item) => {
            return (
              <li key={item?.id} className="relative">
                <Link className="underline-hover w-fit" href={item?.url}>
                  {item?.name}
                </Link>
              </li>
            );
          })}
      </ul>
    </div>
  );
}
