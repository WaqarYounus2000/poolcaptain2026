"use client";

import { useState } from "react";

import {
  FaArrowRight,
  FaArrowUp,
} from "react-icons/fa";

import "@/styles/readmore.css";

export default function ReadMore({
  text,
  maxLength = 320,
}) {
  const [expanded, setExpanded] = useState(false);

  if (!text) return null;

  const shouldTrim = text.length > maxLength;

  const displayText =
    expanded || !shouldTrim
      ? text
      : `${text.slice(0, maxLength).trimEnd()}...`;

  return (
    <span className="serviceContentText">

      {displayText}

      {shouldTrim && (
        <button
          type="button"
          className="readMoreBtn"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          <span>
            {expanded ? "Read Less" : "Read More"}
          </span>

          {expanded ? (
            <FaArrowUp aria-hidden="true" />
          ) : (
            <FaArrowRight aria-hidden="true" />
          )}
        </button>
      )}

    </span>
  );
}