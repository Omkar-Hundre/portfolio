"use client";
import React from "react";
import CLUBS from "../data/Clubs";
import BlurFade from "./magicui/blur-fade";
import { ExternalLink } from "lucide-react";

const ClubCard = ({ club }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 hover:border-gray-300 hover:shadow-md transition-all duration-200">
      {/* Header with prominent, uncropped logo */}
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border border-gray-200 bg-white p-2 flex items-center justify-center flex-shrink-0 shadow-xs overflow-hidden">
          <img
            src={club.logoUrl}
            alt={club.name}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
            <div>
              <h3 className="font-bold text-base sm:text-lg text-gray-900 leading-snug">
                {club.title}
              </h3>
              <p className="text-sm font-semibold text-gray-700 mt-0.5">
                {club.organization}
              </p>
            </div>
            <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full whitespace-nowrap w-fit self-start sm:self-auto">
              {club.start} - {club.end}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      {club.description && (
        <p className="text-sm text-gray-700 leading-relaxed mt-3.5 pt-3 border-t border-gray-100">
          {club.description}
        </p>
      )}

      {/* Key Contributions */}
      {club.achievements && club.achievements.length > 0 && (
        <div className="mt-3.5 space-y-2">
          <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
            Key Contributions
          </h4>
          <ul className="space-y-1.5">
            {club.achievements.map((achievement, idx) => (
              <li key={idx} className="text-xs sm:text-sm text-gray-700 flex items-start gap-2">
                <span className="text-blue-500 font-bold mt-0.5">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Technologies */}
      {club.technologies && club.technologies.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex flex-wrap gap-1.5">
            {club.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-md capitalize"
              >
                {tech}
              </span>
            ))}
          </div>

          {club.href && !club.href.includes("placeholder") && !club.href.includes("university.edu") && (
            <a
              href={club.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1"
            >
              <span>Website</span>
              <ExternalLink className="size-3" />
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export const Clubs = () => {
  return (
    <BlurFade>
      <div className="w-full my-10">
        <div className="font-calistoga text-gray-900 text-2xl mt-2 mb-4">
          Clubs & Roles
        </div>
        <div className="space-y-4">
          {CLUBS.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>
      </div>
    </BlurFade>
  );
};
