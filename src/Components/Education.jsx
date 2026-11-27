"use client";

import React from "react";
import EDUCATION from "../data/Education";
import BlurFade from "./magicui/blur-fade";
import { GraduationCap } from "lucide-react";

export const Education = () => {
  return (
    <BlurFade>
      <div className="w-full my-10">
        <div className="font-calistoga text-gray-900 text-2xl mt-2 mb-4">
          Education
        </div>

        <div className="space-y-4">
          {EDUCATION.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 hover:border-gray-300 hover:shadow-xs transition-all duration-200"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                {/* Degree icon */}
                <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600">
                  <GraduationCap className="size-6" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      {item.institution}
                    </h3>
                    <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-0.5 rounded-full w-fit">
                      {item.period}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-gray-800 mt-1 flex flex-wrap items-center gap-2">
                    <span>{item.degree}</span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      CGPA: {item.cgpa}
                    </span>
                    <span className="text-xs text-gray-500 font-normal">
                      • {item.location}
                    </span>
                  </div>

                  {item.coursework && item.coursework.length > 0 && (
                    <div className="mt-3.5 pt-3 border-t border-gray-100">
                      <div className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                        Relevant Coursework:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.coursework.map((course, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BlurFade>
  );
};

export default Education;
