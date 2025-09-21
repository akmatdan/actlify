"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  CheckCircle,
  Clock,
  Star,
  TrendingUp,
  Video,
  Globe,
} from "lucide-react";
import { CardDetailModal } from "./card-detail-modal";

export interface BentoItem {
  title: string;
  shortDescription: string;
  fullDescription?: string;
  problem?: string;
  solution?: string;
  benefit?: string;
  howWeDoIt?: string;
  icon: React.ReactNode;
  status?: string;
  tags?: string[];
  meta?: string;
  cta?: string;
  colSpan?: number;
  hasPersistentHover?: boolean;
  isExpandable?: boolean;
}

interface BentoGridProps {
  items: BentoItem[];
}

const itemsSample: BentoItem[] = [
  {
    title: "Missed Leads & Slow Follow-Up",
    meta: "40%+ lost",
    shortDescription:
      "40%+ of SMB leads never get a response, or it takes days to follow up.",
    icon: <TrendingUp className="w-4 h-4 text-blue-600" />,
    status: "Critical",
    tags: ["Leads", "Follow-up", "Response"],
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: "Wasted Ad Spend",
    meta: "Low ROI",
    shortDescription:
      "You pay for ads, but most clicks don't convert into paying customers.",
    icon: <CheckCircle className="w-4 h-4 text-emerald-600" />,
    status: "High Impact",
    tags: ["Ads", "ROI", "Conversion"],
  },
  {
    title: "Talking to the Wrong Customers",
    meta: "Time waste",
    shortDescription:
      "Your sales team spends hours with people who have no budget or intent.",
    icon: <Video className="w-4 h-4 text-purple-600" />,
    status: "Efficiency",
    tags: ["Qualification", "Filtering", "Sales"],
    colSpan: 2,
  },
  {
    title: "Time Lost on Repetitive Tasks",
    meta: "20+ hrs/month",
    shortDescription:
      "Staff waste hours scheduling calls, sending reminders, and updating spreadsheets.",
    icon: <Globe className="w-4 h-4 text-orange-600" />,
    status: "Automation",
    tags: ["Automation", "Efficiency", "Time"],
  },
];

function BentoCard({
  item,
  index,
  onCardClick,
}: {
  item: BentoItem;
  index: number;
  onCardClick: (card: BentoItem) => void;
}) {
  return (
    <div
      key={index}
      className={cn(
        "group relative rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer",
        "border border-gray-200 bg-white dark:bg-white shadow-lg",
        "hover:shadow-2xl hover:shadow-gray-300/50 dark:hover:shadow-gray-300/50",
        "hover:-translate-y-2 hover:scale-[1.02] will-change-transform",
        "hover:border-gray-300 dark:hover:border-gray-300",
        item.colSpan || "col-span-1",
        item.colSpan === 2 ? "md:col-span-2" : "",
        {
          "shadow-xl shadow-gray-300/40 -translate-y-1 scale-[1.01] border-gray-300":
            item.hasPersistentHover,
          "dark:shadow-xl dark:shadow-gray-300/40 dark:border-gray-300":
            item.hasPersistentHover,
        }
      )}
      onClick={() => onCardClick(item)}
    >
      {/* Subtle hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-transparent to-gray-100/30 dark:from-gray-50/50 dark:via-transparent dark:to-gray-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Subtle animated background pattern */}
      <div
        className={`absolute inset-0 ${
          item.hasPersistentHover
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100"
        } transition-opacity duration-500`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[length:8px_8px] animate-pulse" />
      </div>

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-50 dark:to-indigo-50 group-hover:from-blue-100 group-hover:to-indigo-100 dark:group-hover:from-blue-100 dark:group-hover:to-indigo-100 transition-all duration-300 shadow-sm border border-blue-100 dark:border-blue-100">
            {item.icon}
          </div>
          <span
            className={cn(
              "text-xs font-medium px-3 py-1.5 rounded-full",
              "bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-500 dark:to-indigo-500",
              "text-white dark:text-white shadow-sm",
              "transition-all duration-300 group-hover:scale-105 group-hover:shadow-md group-hover:from-blue-600 group-hover:to-indigo-600 dark:group-hover:from-blue-600 dark:group-hover:to-indigo-600"
            )}
          >
            {item.status || "Active"}
          </span>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-gray-900 dark:text-gray-900 tracking-tight text-xl mb-2 group-hover:text-gray-700 dark:group-hover:text-gray-700 transition-colors duration-300">
              {item.title}
            </h3>
            <span className="text-sm font-medium text-gray-600 dark:text-gray-600 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-50 dark:to-gray-100 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-200 shadow-sm">
              {item.meta}
            </span>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-600 leading-relaxed font-medium">
            {item.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center space-x-2 text-xs">
              {item.tags?.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-slate-100 to-gray-100 dark:from-slate-100 dark:to-gray-100 text-slate-700 dark:text-slate-700 font-medium transition-all duration-200 hover:from-slate-200 hover:to-gray-200 dark:hover:from-slate-200 dark:hover:to-gray-200 hover:scale-105 border border-slate-200 dark:border-slate-200 shadow-sm"
                >
                  #{tag}
                </span>
              ))}
              {item.tags && item.tags.length > 2 && (
                <span className="text-xs text-gray-500 dark:text-gray-500 font-medium">
                  +{item.tags.length - 2} more
                </span>
              )}
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-all duration-300 font-semibold">
              {item.cta || "Click to learn more →"}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom accent border */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-indigo-300 to-blue-200 dark:from-blue-200 dark:via-indigo-300 dark:to-blue-200 ${
          item.hasPersistentHover
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100"
        } transition-opacity duration-500`}
      />
    </div>
  );
}

function BentoGrid({ items = itemsSample }: BentoGridProps) {
  const [selectedCard, setSelectedCard] = useState<BentoItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (card: BentoItem) => {
    setSelectedCard(card);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCard(null);
  };

  return (
    <>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 max-w-7xl mx-auto">
        {items.map((item, index) => (
          <BentoCard
            key={index}
            item={item}
            index={index}
            onCardClick={handleCardClick}
          />
        ))}
      </div>

      <CardDetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        card={selectedCard}
      />
    </>
  );
}

export { BentoGrid };
