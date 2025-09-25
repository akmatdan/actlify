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
        "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4",
        "bg-black/50 backdrop-blur-sm transition-all duration-300",
        isVisible ? "opacity-100" : "opacity-0"
      )}
      onClick={handleClose}
    >
      <div
        className={cn(
          "relative w-full max-w-2xl bg-white dark:bg-white rounded-xl sm:rounded-2xl shadow-2xl",
          "border border-gray-200 dark:border-gray-200 overflow-hidden",
          "transform transition-all duration-300 max-h-[85vh] sm:max-h-[80vh] overflow-y-auto",
          isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-3 sm:p-6 border-b border-gray-200 dark:border-gray-200">
          <button
            onClick={handleClose}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-100 transition-colors z-10"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-600" />
          </button>

          <div className="flex items-start gap-2 sm:gap-4 pr-10 sm:pr-8">
            <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center bg-gray-100 dark:bg-gray-100 border border-gray-200 dark:border-gray-200 flex-shrink-0">
              {card.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col gap-1 sm:gap-2 mb-2">
                <h2 className="text-base sm:text-2xl font-bold text-gray-900 dark:text-gray-900 leading-tight">
                  {card.title}
                </h2>
              </div>
              {card.meta && (
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-600 mb-2 sm:mb-3 bg-gray-50 dark:bg-gray-50 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full inline-block border border-gray-200 dark:border-gray-200">
                  {card.meta}
                </p>
              )}
              <p className="text-xs sm:text-base text-gray-600 dark:text-gray-600 leading-relaxed">
                {card.shortDescription}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-6 space-y-3 sm:space-y-6">
          {card.problem && (
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></div>
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 dark:text-gray-900">
                  Problem we can help with
                </h3>
              </div>
              <p className="text-xs sm:text-base text-gray-600 dark:text-gray-600 leading-relaxed pl-4">
                {card.problem}
              </p>
            </div>
          )}

          {card.solution && (
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></div>
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 dark:text-gray-900">
                  Our approach
                </h3>
              </div>
              <p className="text-xs sm:text-base text-gray-600 dark:text-gray-600 leading-relaxed pl-4">
                {card.solution}
              </p>
            </div>
          )}

          {card.benefit && (
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></div>
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 dark:text-gray-900">
                  What you'll get
                </h3>
              </div>
              <p className="text-xs sm:text-base text-gray-600 dark:text-gray-600 leading-relaxed pl-4 font-medium">
                {card.benefit}
              </p>
            </div>
          )}

          {card.howWeDoIt && (
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></div>
                <h3 className="text-sm sm:text-lg font-semibold text-gray-900 dark:text-gray-900">
                  How we can help
                </h3>
              </div>
              <p className="text-xs sm:text-base text-gray-600 dark:text-gray-600 leading-relaxed pl-4">
                {card.howWeDoIt}
              </p>
            </div>
          )}

          {card.tags && card.tags.length > 0 && (
            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-sm sm:text-lg font-semibold text-gray-900 dark:text-gray-900">
                Tags
              </h3>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {card.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-medium rounded-full bg-gray-50 dark:bg-gray-50 text-gray-700 dark:text-gray-700 border border-gray-200 dark:border-gray-200"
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
