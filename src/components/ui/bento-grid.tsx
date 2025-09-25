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
  Brain,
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
    title: "RAG agent",
    meta: "Retrieval Augmented Generation AI agent",
    shortDescription:
      "We'll build a RAG agent that can answer questions about your business and products. It will use your existing data to answer questions and help you with your business insights for your business growth, weaknesses, and more.",
    icon: <Brain className="w-4 h-4 text-blue-600" />,
    status: "Advanced",
    tags: ["RAG", "AI", "Automation"],
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: "Sales Agent",
    meta: "Sales Automation",
    shortDescription:
      "We'll build a sales agent that can help you with your sales process. It will use your existing data to help you with your sales process and help you with your sales management, marketing, sales, and more.",
    icon: <CheckCircle className="w-4 h-4 text-emerald-600" />,
    status: "Practical",
    tags: ["Sales", "Automation", "Sales Management"],
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: "AI concierge",
    meta: "Support Agent for your business",
    shortDescription:
      "We'll build a AI concierge that can help you with onboarding, planing events, managing clients support, conversation hisory, and more. This agent uses other agents to help you with your tasks using MCP (Multi-Agent Chat Protocol) model. .",
    icon: <Video className="w-4 h-4 text-purple-600" />,
    status: "Simple Setup",
    tags: ["Onboarding", "Events", "Support", "Conversation History"],
    colSpan: 2,
  },
  {
    title: "Automating Repetitive Tasks",
    meta: "Time Saver",
    shortDescription:
      "Help you automate the boring, repetitive work that eats up your time.",
    icon: <Globe className="w-4 h-4 text-orange-600" />,
    status: "Beginner Level",
    tags: ["Automation", "Efficiency", "Time-saving"],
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
        "group relative rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer",
        "border border-gray-200 bg-white dark:bg-white shadow-lg",
        "hover:shadow-xl hover:shadow-gray-300/30 dark:hover:shadow-gray-300/30",
        "hover:-translate-y-0.5 sm:hover:-translate-y-1 hover:scale-[1.005] sm:hover:scale-[1.01] will-change-auto",
        "hover:border-gray-300 dark:hover:border-gray-300",
        // Responsive column spans
        item.colSpan === 2 ? "col-span-1 sm:col-span-2" : "col-span-1",
        {
          "shadow-xl shadow-gray-300/40 -translate-y-0.5 sm:-translate-y-1 scale-[1.005] sm:scale-[1.01] border-gray-300":
            item.hasPersistentHover,
          "dark:shadow-xl dark:shadow-gray-300/40 dark:border-gray-300":
            item.hasPersistentHover,
        }
      )}
      onClick={() => onCardClick(item)}
    >
      {/* Subtle hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/30 via-transparent to-gray-100/20 dark:from-gray-50/30 dark:via-transparent dark:to-gray-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Subtle animated background pattern - only for persistent hover items */}
      {item.hasPersistentHover && (
        <div className="absolute inset-0 opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[length:12px_12px]" />
        </div>
      )}

      <div className="relative p-4 sm:p-5 lg:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-50 dark:from-gray-50 dark:to-gray-50 group-hover:from-gray-100 group-hover:to-gray-200 dark:group-hover:from-gray-100 dark:group-hover:to-gray-100 transition-all duration-300 shadow-sm border border-gray-100 dark:border-gray-100">
            {item.icon}
          </div>
          <span
            className={cn(
              "text-xs font-medium px-2 sm:px-3 py-1 sm:py-1.5 rounded-full",
              "bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-100 dark:to-gray-200",
              "text-gray-700 dark:text-gray-700 shadow-sm border border-gray-300 dark:border-gray-300",
              "transition-all duration-300 group-hover:scale-105 group-hover:shadow-md group-hover:from-gray-200 group-hover:to-gray-300 dark:group-hover:from-gray-200 dark:group-hover:to-gray-300"
            )}
          >
            {item.status || "Available"}
          </span>
        </div>

        {/* Content */}
        <div className="space-y-3 sm:space-y-4">
          <div>
            <h3 className="font-bold text-gray-900 dark:text-gray-900 tracking-tight text-lg sm:text-xl mb-2 group-hover:text-gray-700 dark:group-hover:text-gray-700 transition-colors duration-300">
              {item.title}
            </h3>
            <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-600 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-50 dark:to-gray-100 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-gray-200 dark:border-gray-200 shadow-sm">
              {item.meta}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-600 leading-relaxed font-medium">
            {item.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-2 space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-1 sm:space-x-2 text-xs">
              {item.tags?.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-slate-100 to-gray-100 dark:from-slate-100 dark:to-gray-100 text-slate-700 dark:text-slate-700 font-medium transition-all duration-200 hover:from-slate-200 hover:to-gray-200 dark:hover:from-slate-200 dark:hover:to-gray-200 hover:scale-105 border border-slate-200 dark:border-slate-200 shadow-sm"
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
        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-200 dark:via-gray-300 dark:to-gray-200 ${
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
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 p-3 sm:p-4 lg:p-6 max-w-6xl mx-auto">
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
