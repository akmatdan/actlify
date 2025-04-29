"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HeroSection = () => {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["productive", "actionable", "focused", "clear", "valuable"],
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
    <div className="w-full bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="flex gap-6 py-20 lg:py-28 items-center justify-center flex-col min-h-screen">
          <div className="flex gap-5 flex-col items-center">
            <h1 className="text-5xl md:text-7xl max-w-3xl tracking-tighter text-center font-bold">
              Extract Actionable Insights from Meetings.
            </h1>
            <h2 className="text-3xl md:text-5xl max-w-3xl tracking-tighter text-center font-semibold text-neutral-300">
              Make meetings
              <span className="relative inline-block ml-3 h-10 md:h-14 align-bottom w-48 md:w-64">
                <span className="absolute inset-0 flex justify-center overflow-hidden top-2">
                  {titles.map((title, index) => (
                    <motion.span
                      key={index}
                      className="absolute font-bold text-white"
                      initial={{ opacity: 0, y: "-100" }}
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

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-neutral-400 max-w-2xl text-center mt-4">
              Tired of action items vanishing after meetings? Actlify's AI
              automatically captures tasks from your calls and turns them into
              trackable actions. Ensure follow-through and never lose a great
              idea again.
            </p>
          </div>
          <div className="flex flex-row gap-4 mt-6 justify-center">
            <Link href="/auth/sign-up">
              <Button
                size={"lg"}
                className="p-6 md:p-8 text-lg md:text-xl w-full sm:w-fit border-t-2 rounded-full border-[#4D4D4D] bg-[#1F1F1F] hover:bg-white group transition-all flex items-center justify-center gap-4 hover:shadow-xl hover:shadow-neutral-500 duration-500"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-400 to-neutral-600 md:text-center font-sans group-hover:bg-gradient-to-r group-hover:from-black group-hover:to-black">
                  Rescue Your Meetings - Start Free
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
