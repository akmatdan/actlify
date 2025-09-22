"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";
import {
  Target,
  Mail,
  MessageSquare,
  TrendingUp,
  Users,
  Calendar,
  BarChart3,
  Zap,
  Search,
  Phone,
  CheckCircle,
  Clock,
} from "lucide-react";

const tasks = [
  {
    title: "Lead Qualification",
    subtitle: "AI identifies high-value prospects",
    icon: <Target className="w-4 h-4" />,
  },
  {
    title: "Email Sequences",
    subtitle: "Automated follow-up campaigns",
    icon: <Mail className="w-4 h-4" />,
  },
  {
    title: "LinkedIn Outreach",
    subtitle: "Personalized connection requests",
    icon: <MessageSquare className="w-4 h-4" />,
  },
  {
    title: "Meeting Booking",
    subtitle: "AI schedules discovery calls",
    icon: <Calendar className="w-4 h-4" />,
  },
  {
    title: "CRM Integration",
    subtitle: "Sync leads across platforms",
    icon: <Users className="w-4 h-4" />,
  },
  {
    title: "Performance Tracking",
    subtitle: "Real-time conversion metrics",
    icon: <BarChart3 className="w-4 h-4" />,
  },
  {
    title: "Cold Calling",
    subtitle: "AI-powered phone outreach",
    icon: <Phone className="w-4 h-4" />,
  },
  {
    title: "Lead Scoring",
    subtitle: "Prioritize hottest prospects",
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    title: "Data Enrichment",
    subtitle: "Complete prospect profiles",
    icon: <Search className="w-4 h-4" />,
  },
  {
    title: "Pipeline Automation",
    subtitle: "Move leads through stages",
    icon: <Zap className="w-4 h-4" />,
  },
  {
    title: "Follow-up Reminders",
    subtitle: "Never miss a touchpoint",
    icon: <Clock className="w-4 h-4" />,
  },
  {
    title: "Conversion Tracking",
    subtitle: "Monitor deal progression",
    icon: <CheckCircle className="w-4 h-4" />,
  },
];

interface AnimatedTaskListProps {
  size?: "default" | "mobile";
}

export default function AnimatedTaskList({
  size = "default",
}: AnimatedTaskListProps) {
  const isMobile = size === "mobile";
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <div className={`relative w-full ${isMobile ? "max-w-xs" : "max-w-sm"}`}>
      <Card
        className={`overflow-hidden bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-xl ${isMobile ? "rounded-2xl" : "rounded-3xl"}`}
      >
        <CardContent
          className={`relative p-0 overflow-hidden ${isMobile ? "h-[280px]" : "h-[400px]"}`}
        >
          {/* Scrollable Container */}
          <div className="relative h-full overflow-hidden" ref={ref}>
            {/* Motion list - only animate when in view */}
            <motion.div
              className="flex flex-col gap-0 absolute w-full"
              animate={isInView ? { y: ["0%", "-50%"] } : { y: "0%" }}
              transition={{
                repeat: isInView ? Infinity : 0,
                repeatType: "loop",
                duration: 20, // Slower animation for better performance
                ease: "linear",
              }}
            >
              {[...tasks, ...tasks].map((task, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 border-b border-slate-200/50 relative hover:bg-slate-50/50 transition-colors ${isMobile ? "px-4 py-3" : "px-6 py-4"}`}
                >
                  {/* Icon + Content */}
                  <div className="flex items-center justify-between flex-1">
                    <div
                      className={`flex items-center ${isMobile ? "gap-2" : "gap-3"}`}
                    >
                      <div
                        className={`bg-gradient-to-br from-slate-700 to-slate-200 rounded-xl shadow-sm flex items-center justify-center ${isMobile ? "w-8 h-8" : "w-10 h-10"}`}
                      >
                        {React.cloneElement(task.icon, {
                          className: isMobile ? "w-3 h-3" : "w-4 h-4",
                        })}
                      </div>
                      <div>
                        <p
                          className={`font-medium text-slate-900 ${isMobile ? "text-xs" : "text-sm"}`}
                        >
                          {task.title}
                        </p>
                        <p
                          className={`text-slate-500 ${isMobile ? "text-[10px]" : "text-xs"}`}
                        >
                          {task.subtitle}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`bg-green-500 rounded-full ${isInView ? "animate-pulse" : ""} ${isMobile ? "w-1.5 h-1.5" : "w-2 h-2"}`}
                    ></div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Fade effect only inside card */}
            <div
              className={`absolute top-0 left-0 w-full bg-gradient-to-b from-white/80 via-white/40 to-transparent pointer-events-none ${isMobile ? "h-12" : "h-16"}`}
            />
            <div
              className={`absolute bottom-0 left-0 w-full bg-gradient-to-t from-white/80 via-white/40 to-transparent pointer-events-none ${isMobile ? "h-12" : "h-16"}`}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
