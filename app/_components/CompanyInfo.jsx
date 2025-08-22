import Image from "next/image";
import Link from "next/link";
import React from "react";
import Markdown from "react-markdown";
import { getImageUrl } from "../_lib/helpers";

export default function CompanyInfo({ data }) {
  return (
    <div className="bg-primary space-y-4 px-3 py-8 text-white sm:px-8 sm:py-14 2xl:px-14 2xl:py-14">
      <h2 className="text-lg font-bold sm:text-2xl 2xl:text-3xl">
        {data?.companyInfo?.title}
      </h2>
      <div className="prose max-w-none text-xs text-inherit sm:text-base">
        <Markdown>{data?.companyInfo?.description}</Markdown>
      </div>
      <Link
        href={`/${data?.companyInfo?.cta?.url}`}
        className="flex cursor-pointer items-center justify-center gap-4 border border-white px-4 py-1.5 text-xs font-semibold text-white duration-300 outline-none hover:scale-90 sm:px-8 sm:py-3 sm:text-base"
      >
        <span>{data?.companyInfo?.cta?.text}</span>
        <Image
          src={getImageUrl(data?.companyInfo?.cta?.icon)}
          width={15}
          height={15}
          alt={data?.companyInfo?.cta?.text}
        />
      </Link>
    </div>
  );
}
