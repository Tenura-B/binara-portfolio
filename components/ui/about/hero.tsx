"use client";
import React from "react";

export default function AboutHero() {
  return (
    <section className="w-full bg-red-500 py-8 px-4 md:px-6 text-black">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:gap-[20px]">
        {/* ------------------ LEFT IMAGE GRID ------------------ */}
        <div className="grid grid-cols-3 gap-1 md:gap-3 flex-shrink-0 lg:w-1/2 lg:-translate-x-16">
          {/* Large tall left image */}
          <div className="col-span-2 row-span-2 bg-black h-[390px]" />
          {/* Medium top-right */}
          <div className="bg-black h-[200px]" />
          {/* Small bottom-right */}
          <div className="bg-black h-[180px]" />
          {/* Wide bottom image */}
          <div className="col-span-3 bg-black h-[220px] mt-2" />
        </div>

        {/* ------------------ RIGHT TEXT / TITLE ------------------ */}
        <div className="flex flex-col justify-start lg:w-1/2 mt-6 lg:mt-0">
          {/* Horizontal Title block */}
          <div className="flex space-x-8 mb-6 items-center">
            <h2 className="text-6xl font-bold tracking-[0.3em]">ABOUT</h2>
            <h2 className="text-6xl font-bold tracking-[0.3em]">ME</h2>
          </div>

          {/* Text paragraphs */}
          <div className="space-y-4 text-sm leading-relaxed max-w-md">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              diam nonummy nibh euis mod tincidunt ut laoreet dolore magna
              aliquam erat fefeyg eygeyge ygeyfye gfyeegy geygye gyegfyef yegfyegy
              dehfgy egyfegy geyfeg yjfgjeyg yfjyeg eyajg jfejfe yejfe jfagey jfage yjfag
              agey fgeufe gyjfga jfygjf yegae yeygaj eyagyfag yjef gajef gajfgajf gyjgy jag
              aeyaega gjygjg jeygj eyfge jfyeg jgejgjyg ajgfj yege ygajye ajeya gega jeyfgaj fyg
              efae faehf kaeh feufheu akf aefgaejy fgaj fgay jfgajfga fjagaj
            </p>
            <p>
              Duis autem vel eum iriure dolor in hendrerit in vulputate velit
              esse molestie consequat…ehfbhj fajhag jagagya gjyfeyfv acjvjevejaf ajefvanaf
              feahfa yejga eyjfgaejy faefag fgeyfa gjgaeyf agefg ajfgayj vjafgyaj egaj ygu aib ukabk aefb
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
              diam nonummy…dejbfaba bfakef beaf baef bakfb
              ajekf beaf baef baekf
              aefe abfha bfhb aefk efkahf
              efefe afaehf beafkj
            </p>
          </div>
        </div>
      </div>

      {/* Bottom full-width paragraph */}
      <div className="max-w-6xl mx-auto mt-10 text-sm leading-relaxed">
        Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
        nonummy…
      </div>
    </section>
  );
}
