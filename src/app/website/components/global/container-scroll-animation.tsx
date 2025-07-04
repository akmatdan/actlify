"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ReactPlayer from "react-player/lazy";

export const ContainerScroll = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleDimensions = () => {
    return isMobile ? [0.7, 0.9] : [1.05, 1];
  };

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div
      className="flex items-center justify-center relative p-2 md:p-20 overflow-x-hidden"
      ref={containerRef}
    >
      <div
        className="py-10 md:py-30 w-full relative"
        style={{
          perspective: "600px",
        }}
      >
        <Header translate={translate} />
        <Card rotate={rotate} translate={translate} scale={scale} />
      </div>
    </div>
  );
};

export const Header = ({ translate }: { translate: MotionValue<number> }) => {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => [
      "sales calls",
      "webinars",
      "demos",
      "meetings",
      "talks",
      "discussions",
      "courses",
      "podcasts",
    ],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="div max-w-5xl mx-auto text-center"
    >
      <div className="flex gap-3 flex-col items-center">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-2 mt-20">
          Turn every <span className="text-purple-400">leak</span>{" "}
          <br className="hidden md:block" /> into a{" "}
          <span className="text-purple-400">lead</span>
        </h1>
        <h2 className="text-xl md:text-2xl font-semibold text-green-400 mb-2">
          Instantly.{" "}
          <span className="text-white font-normal">
            No more giving away your secrets for free.
          </span>
        </h2>
        <h2 className="text-3xl md:text-5xl max-w-3xl tracking-tighter text-center font-semibold text-purple-400 flex flex-row flex-wrap justify-center items-baseline gap-x-2 gap-y-1">
          Upload any
          <span className="relative inline-block ml-3 h-10 md:h-14 align-bottom w-48 md:w-64">
            <span className="absolute inset-0 flex justify-center overflow-hidden h-20 top-2.5">
              {titles.map((title, index) => (
                <motion.span
                  key={index}
                  className="absolute font-bold text-purple-400"
                  initial={{ opacity: 0, y: 0 }}
                  transition={{ type: "spring", stiffness: 50 }}
                  animate={
                    titleNumber === index
                      ? {
                          y: 0,
                          opacity: 1,
                        }
                      : {
                          y: titleNumber > index ? -150 : 150,
                          opacity: 0,
                        }
                  }
                >
                  {title}
                </motion.span>
              ))}
            </span>
          </span>
        </h2>
        <p className="text-neutral-300 max-w-2xl mx-auto mb-4">
          <span className="font-bold text-white">Stop bleeding money</span> from
          your valuable content. Our AI finds, redacts, and monetizes your most
          valuable secrets in sales calls, webinars, and demos—so you can share
          more, protect your IP, and{" "}
          <span className="text-green-400 font-bold">
            explode your pipeline
          </span>
          .
        </p>
      </div>
      <div className="flex flex-row gap-4 mt-6  justify-center ">
        <Link href="/website/request">
          <Button
            size={"lg"}
            className="p-6 md:p-7 text-lg md:text-xl w-full sm:w-fit border-t-2 rounded-full bg-[#7c3aed] hover:bg-purple-300 group transition-all flex items-center justify-center gap-4 hover:shadow-xl hover:shadow-purple-500 duration-500"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-400 md:text-center font-sans group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white font-bold">
              Unlock AI Protection Now
            </span>
          </Button>
        </Link>
      </div>
      <div className="mt-4"></div>
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  translate,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      className="
        mx-auto
        w-full
        max-w-[95vw]
        aspect-[4/3]
        sm:max-w-screen-sm
        sm:aspect-[17.5/12]
        md:max-w-screen-md
        md:aspect-[17.5/12]
        lg:max-w-screen-xl
        lg:aspect-[22/15]
        bg-[#222222]
        rounded-[30px]
        shadow-2xl
        overflow-hidden
        border-2
        border-neutral-900
        shadow-neutral-900
      "
    >
      <div className="relative h-full w-full rounded-2xl bg-gray-100 dark:bg-black md:rounded-2xl overflow-hidden flex items-center justify-center">
        <Image
          src="/temp-banner.png"
          alt="Demo Banner"
          fill
          className="object-cover w-full h-full rounded-2xl"
          priority
        />
      </div>
    </motion.div>
  );
};
