"use client";

import { useState, useEffect } from "react";
import { X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CardDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  card: {
    title: string;
    meta?: string;
    shortDescription: string;
    problem?: string;
    solution?: string;
    benefit?: string;
    howWeDoIt?: string;
    icon: React.ReactNode;
    status?: string;
    tags?: string[];
    cta?: string;
  } | null;
}

export function CardDetailModal({
  isOpen,
  onClose,
  card,
}: CardDetailModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 200);
  };

  if (!isOpen || !card) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4",
        "bg-black/50 backdrop-blur-sm transition-all duration-300",
        isVisible ? "opacity-100" : "opacity-0"
      )}
      onClick={handleClose}
    >
      <div
        className={cn(
          "relative w-full max-w-2xl bg-black/80 dark:bg-black/80 backdrop-blur-md rounded-2xl shadow-2xl",
          "border border-white/20 dark:border-white/10 overflow-hidden",
          "transform transition-all duration-300",
          isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-6 border-b border-white/20 dark:border-white/10">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5 text-white/80" />
          </button>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-black/60 dark:bg-black/60 backdrop-blur-sm border border-white/20">
              {card.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-white dark:text-white">
                  {card.title}
                </h2>
                {card.status && (
                  <span className="px-3 py-1 text-sm font-medium rounded-full bg-black/60 dark:bg-black/60 text-white/90 dark:text-white/90 border border-white/20 backdrop-blur-sm">
                    {card.status}
                  </span>
                )}
              </div>
              {card.meta && (
                <p className="text-sm text-white/70 dark:text-white/70 mb-3">
                  {card.meta}
                </p>
              )}
              <p className="text-white/80 dark:text-white/80 leading-relaxed">
                {card.shortDescription}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {card.problem && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <h3 className="text-lg font-semibold text-white dark:text-white">
                  Problem
                </h3>
              </div>
              <p className="text-white/80 dark:text-white/80 leading-relaxed pl-4">
                {card.problem}
              </p>
            </div>
          )}

          {card.solution && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <h3 className="text-lg font-semibold text-white dark:text-white">
                  Solution
                </h3>
              </div>
              <p className="text-white/80 dark:text-white/80 leading-relaxed pl-4">
                {card.solution}
              </p>
            </div>
          )}

          {card.benefit && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <h3 className="text-lg font-semibold text-white dark:text-white">
                  Benefit
                </h3>
              </div>
              <p className="text-white/80 dark:text-white/80 leading-relaxed pl-4 font-medium">
                {card.benefit}
              </p>
            </div>
          )}

          {card.howWeDoIt && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <h3 className="text-lg font-semibold text-white dark:text-white">
                  How we do it
                </h3>
              </div>
              <p className="text-white/80 dark:text-white/80 leading-relaxed pl-4">
                {card.howWeDoIt}
              </p>
            </div>
          )}

          {card.tags && card.tags.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white dark:text-white">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {card.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-sm rounded-lg bg-black/60 dark:bg-black/60 text-white/90 dark:text-white/90 border border-white/20 backdrop-blur-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
