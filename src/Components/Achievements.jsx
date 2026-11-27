"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import ACHIEVEMENTS from "../data/Achievements";
import BlurFade from "./magicui/blur-fade";
import { Trophy, Award, Mic, ShieldCheck, ExternalLink, X, ZoomIn, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { cn } from "../lib/utils";

const AchievementModal = ({ achievement, onClose }) => {
  const images = (achievement?.images && achievement.images.length > 0)
    ? achievement.images
    : (achievement?.logoUrl ? [achievement.logoUrl] : []);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [achievement]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight" && images.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, onClose]);

  if (!achievement || images.length === 0) return null;

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-gray-100 bg-white">
          <div className="min-w-0 pr-4">
            <h4 className="text-base sm:text-lg font-bold text-gray-900 truncate">
              {achievement.title}
            </h4>
            <p className="text-xs text-gray-500 font-medium truncate">
              {achievement.organization} • {achievement.position}
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {images.length > 1 && (
              <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full">
                {currentIndex + 1} / {images.length}
              </span>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Main Image Stage */}
        <div className="relative flex-1 min-h-[260px] sm:min-h-[380px] max-h-[64vh] bg-slate-950/5 flex items-center justify-center p-2 sm:p-4 overflow-hidden select-none">
          <img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${achievement.title} - photo ${currentIndex + 1}`}
            className="max-h-[58vh] sm:max-h-[62vh] w-auto max-w-full object-contain rounded-lg shadow-sm"
          />

          {/* Previous / Next Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all backdrop-blur-xs cursor-pointer shadow-md hover:scale-105"
                aria-label="Previous photo"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all backdrop-blur-xs cursor-pointer shadow-md hover:scale-105"
                aria-label="Next photo"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Thumbnails Strip (if multiple images) */}
        {images.length > 1 && (
          <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 overflow-x-auto flex items-center justify-center gap-2 scrollbar-thin">
            {images.map((src, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={cn(
                    "relative flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border-2 transition-all cursor-pointer focus:outline-none",
                    isSelected
                      ? "border-blue-600 ring-2 ring-blue-600/30 scale-105 shadow-sm"
                      : "border-gray-200 opacity-60 hover:opacity-100 hover:border-gray-300"
                  )}
                >
                  <img
                    src={src}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

const AchievementCard = ({ achievement, onImageClick }) => {
  const [imageError, setImageError] = useState(false);

  const images = (achievement.images && achievement.images.length > 0)
    ? achievement.images
    : (achievement.logoUrl ? [achievement.logoUrl] : []);

  const getPositionBadge = (position) => {
    if (!position) return null;
    if (position.includes("1st") || position.includes("Winner")) {
      return "bg-amber-100 text-amber-800 border-amber-200";
    }
    if (position.includes("4th") || position.includes("Finalist")) {
      return "bg-orange-100 text-orange-800 border-orange-200";
    }
    if (position.includes("Rank") || position.includes("Top")) {
      return "bg-blue-100 text-blue-800 border-blue-200";
    }
    if (position.includes("Minister") || position.includes("Government") || position.includes("State")) {
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
    if (position.includes("Speaker") || position.includes("Trainer")) {
      return "bg-purple-100 text-purple-800 border-purple-200";
    }
    return "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getFallbackIcon = (item) => {
    const text = `${item.title} ${item.category || ""} ${item.position || ""}`.toLowerCase();
    if (text.includes("speaker") || text.includes("ieee")) {
      return <Mic className="w-10 h-10 text-purple-600" />;
    }
    if (text.includes("trainer") || text.includes("security")) {
      return <ShieldCheck className="w-10 h-10 text-indigo-600" />;
    }
    if (text.includes("winner") || text.includes("1st") || text.includes("challenge") || text.includes("finalist")) {
      return <Trophy className="w-10 h-10 text-amber-500" />;
    }
    return <Award className="w-10 h-10 text-blue-600" />;
  };

  const hasImage = Boolean(images.length > 0 && !imageError);
  const coverImage = images[0];

  return (
    <div className="group flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 ease-out hover:border-gray-300 h-full">
      {/* Top Media Showcase */}
      <div
        className={cn(
          "relative w-full h-44 sm:h-48 bg-slate-100 overflow-hidden border-b border-gray-100 flex items-center justify-center",
          hasImage && "cursor-pointer"
        )}
        onClick={hasImage ? () => onImageClick?.(achievement) : undefined}
      >
        {hasImage ? (
          <>
            <img
              src={coverImage}
              alt={achievement.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
            />
            {/* Hover overlay hint */}
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 text-white text-xs font-medium backdrop-blur-xs">
                <ZoomIn className="size-3.5" />
                {images.length > 1 ? `View ${images.length} Photos` : "View Photo"}
              </span>
            </div>

            {/* Multiple Photos Badge Indicator */}
            {images.length > 1 && (
              <div className="absolute bottom-2.5 right-2.5 pointer-events-none">
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-black/60 text-white backdrop-blur-xs flex items-center gap-1 shadow-xs">
                  <Images className="size-3" />
                  {images.length} photos
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 p-4">
            {getFallbackIcon(achievement)}
            <span className="text-xs font-semibold text-gray-600 mt-2 text-center">
              {achievement.category || achievement.organization}
            </span>
          </div>
        )}

        {/* Floating Position & Date Badges on top */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
          {achievement.position ? (
            <span
              className={cn(
                "px-2.5 py-1 rounded-full text-xs font-semibold shadow-xs border backdrop-blur-md",
                getPositionBadge(achievement.position)
              )}
            >
              {achievement.position}
            </span>
          ) : <span />}

          {achievement.date ? (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-black/60 text-white backdrop-blur-md shadow-xs">
              {achievement.date}
            </span>
          ) : null}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 text-base leading-snug">
          {achievement.title}
        </h3>
        <p className="text-xs font-semibold text-gray-600 mt-1">
          {achievement.organization}
        </p>

        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mt-2.5 flex-1">
          {achievement.description}
        </p>

        {/* Footer / Highlight */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          {achievement.highlight && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
              {achievement.highlight}
            </span>
          )}

          {achievement.additionalLinks && achievement.additionalLinks.length > 0 ? (
            <div className="flex items-center gap-2 ml-auto">
              {achievement.additionalLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-0.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>{link.name}</span>
                  <ExternalLink className="size-3" />
                </a>
              ))}
            </div>
          ) : achievement.href && achievement.href !== "#" ? (
            <a
              href={achievement.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1 ml-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <span>View</span>
              <ExternalLink className="size-3" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export const Achievements = () => {
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  return (
    <BlurFade>
      <div className="w-full my-10">
        <div className="font-calistoga text-gray-900 text-2xl mt-2 mb-4">
          Competitions & Achievements
        </div>

        {/* Grid Layout matching Projects & Creative */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              onImageClick={(item) => setSelectedAchievement(item)}
            />
          ))}
        </div>

        {/* Center-screen Modal with Multi-Image Carousel */}
        {selectedAchievement && (
          <AchievementModal
            achievement={selectedAchievement}
            onClose={() => setSelectedAchievement(null)}
          />
        )}
      </div>
    </BlurFade>
  );
};
