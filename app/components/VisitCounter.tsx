"use client";

import { usePathname } from "next/navigation";
import React from "react";

const COUNTER = "https://rabauer.goatcounter.com/count";

/**
 * Counts visits with GoatCounter's 1x1 picture instead of its script. The script
 * reads the screen width and a Local Storage entry on the visitor's device, which
 * § 25 TDDDG ties to consent; the picture reads nothing there. If this changes,
 * section 8 of the privacy page (app/datenschutz) has to change with it.
 */
const VisitCounter: React.FC = () => {
  const pathname = usePathname();
  if (process.env.NODE_ENV !== "production" || !pathname) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={pathname}
      src={`${COUNTER}?p=${encodeURIComponent(pathname)}`}
      alt=""
      aria-hidden="true"
      width={1}
      height={1}
      fetchPriority="low"
      referrerPolicy="no-referrer"
      className="pointer-events-none absolute opacity-0"
    />
  );
};

export default VisitCounter;
