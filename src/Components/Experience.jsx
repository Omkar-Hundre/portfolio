"use client";
import React, { useState } from "react";
import EXPERIENCE from "../data/Experience";
import BlurFade from "./magicui/blur-fade";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

const ExperienceCard = ({ item, defaultExpanded = false }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const highlightDescription = (text) => {
    return text.replace(
      /(12 production software products|12 production products|7 corporate clients|COSEM|ThinkSoul LMS|8,000–9,000 users|DoorTaq Riders app|Admin CRM)/gi,
      '<span class="font-semibold text-blue-600">$1</span>'
    );
  };

  const highlightFacts = (text) => {
    return text.replace(
      /(12 production software products|7 corporate clients|COSEM|ThinkSoul LMS|7 days to under 5 minutes|7 days to 5 minutes|Next\.js|Supabase|PostgreSQL|AWS S3|Ubuntu VPS infrastructure|Ubuntu VPS|Nginx reverse proxy|Nginx|PM2|8,000–9,000 users|DoorTaq Riders app|Admin CRM|Node\.js and Express\.js|Node\.js|Express\.js|Kafka|Redis|WhatsApp workflows|WebSockets|REST APIs)/g,
      '<span class="font-semibold text-blue-600">$1</span>'
    );
  };

  return (
    <div
      className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 hover:border-gray-300 hover:shadow-xs transition-all duration-200 cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Header */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Logo directly - without any box around it */}
        {item.logoUrl ? (
          <img
            src={item.logoUrl}
            alt={item.company}
            className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
          />
        ) : (
          <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center font-bold text-gray-600 text-base flex-shrink-0">
            {item.company?.[0]}
          </div>
        )}

        {/* Header content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-x-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <h3 className="font-bold text-base text-gray-900">
                {item.title}
              </h3>
              <ChevronRight
                className={cn(
                  "size-4 text-gray-400 transition-transform duration-300 flex-shrink-0",
                  isExpanded ? "rotate-90 text-blue-600" : "rotate-0"
                )}
              />
            </div>
            <div className="text-right whitespace-nowrap flex-shrink-0">
              <div className="text-sm text-gray-600">
                {item.start} - {item.end}
              </div>
              {item.duration && (
                <div className="text-xs text-gray-500 font-medium">
                  {item.duration}
                </div>
              )}
            </div>
          </div>
          <div className="text-sm mt-0.5">
            <span className="font-semibold text-gray-900">{item.company}</span>
            {item.location && (
              <span className="text-gray-600"> • {item.location}</span>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Content Area */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4">
            {/* Description */}
            {item.description && (
              <p
                className="text-sm leading-relaxed text-gray-700"
                dangerouslySetInnerHTML={{
                  __html: highlightDescription(item.description),
                }}
              />
            )}

            {/* Achievements */}
            {item.achievements && item.achievements.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2.5">
                  Key Achievements
                </h4>
                <ul className="space-y-2.5">
                  {item.achievements.map((achievement, idx) => (
                    <li
                      key={idx}
                      className="text-sm leading-relaxed text-gray-700 flex items-start gap-2.5"
                    >
                      <span className="text-green-500 text-base font-bold leading-none mt-1 flex-shrink-0">
                        •
                      </span>
                      <span
                        className="leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html: highlightFacts(achievement),
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export const Experience = () => {
  return (
    <BlurFade>
      <div className="w-full my-10">
        <div className="font-calistoga text-gray-900 text-2xl mt-2 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <div>Experience</div>
          <div className="text-xs sm:text-sm font-sans font-medium text-gray-600">
            Total Experience: 2+ Years
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {EXPERIENCE.map((item, index) => (
            <ExperienceCard
              key={index}
              item={item}
              defaultExpanded={index === 0}
            />
          ))}
        </div>
      </div>
    </BlurFade>
  );
};
