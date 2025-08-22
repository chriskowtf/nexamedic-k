import Image from "next/image";
import React from "react";

export default function AboutHero({ data }) {
  return (
    <div className="bg-gray-secondary relative flex h-[150vh] w-full items-center justify-center text-white">
      <h2 className="text-4xl">{data?.title}</h2>
      <Image
        src={"/Ellipse 1.png"}
        width={100}
        height={100}
        alt="design"
        className="absolute bottom-0 left-0 block h-[300px] w-full translate-y-[20%]"
      />

      <Image
        src={"/Ellipse 2.png"}
        width={100}
        height={100}
        className="absolute bottom-0 left-0 block h-[200px] w-full translate-y-[50%]"
        alt="design"
      />
    </div>
  );
}
